import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Music2 } from "lucide-react";
import { resolveNames } from "@/lib/utils";
import { EmbeddedTaskImage } from "@/components/TaskImages";
import type { ReactNode } from "react";

type Transition = "manual" | number | null;

interface Segment {
  text: string;
  transition: Transition;
  metronomeButton?: boolean;
  choiceEnd?: boolean;
  choices?: Choice[];
  skipTo?: number;
}

interface Choice {
  id: string;
  label: string;
  targetPage: number;
}

interface PageNavigation {
  page: number;
  history: number[];
}

function renderTextWithImages(
  text: string,
  images: string[] | undefined,
  imageTitle: string,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  const markerPattern = /\{image_(\d+)\}/gi;
  let cursor = 0;

  for (const match of Array.from(text.matchAll(markerPattern))) {
    const markerIndex = match.index ?? 0;
    const imageNumber = Number(match[1]);
    const source = images?.[imageNumber - 1];

    if (markerIndex > cursor) {
      nodes.push(text.slice(cursor, markerIndex));
    }

    if (source) {
      nodes.push(
        <EmbeddedTaskImage
          key={`task-image-${markerIndex}`}
          source={source}
          alt={`${imageTitle} — image ${imageNumber}`}
        />,
      );
    } else {
      nodes.push(
        <span
          key={`missing-task-image-${markerIndex}`}
          className="text-destructive/80"
          role="status"
        >
          [Task image {imageNumber} unavailable]
        </span>,
      );
    }

    cursor = markerIndex + match[0].length;
  }

  if (cursor < text.length) {
    nodes.push(text.slice(cursor));
  }

  return nodes;
}

export function parsePaginatedTextSegments(raw: string): Segment[] {
  const TOKEN_RE =
    /(\{next_page\}|\{choice_end\}|\{timer_until_next:\d+(?:\.\d+)?\}|\{metronome_button\})/gi;
  const parts = raw.split(TOKEN_RE);
  const segments: Segment[] = [];

  for (let i = 0; i < parts.length; i += 2) {
    const text = parts[i];
    const token = parts[i + 1];

    let transition: Transition = null;
    const metronomeButton = Boolean(token && /\{metronome_button\}/i.test(token));
    const choiceEnd = Boolean(token && /\{choice_end\}/i.test(token));
    if (token) {
      if (/\{next_page\}|\{choice_end\}|\{metronome_button\}/i.test(token)) {
        transition = "manual";
      } else {
        const m = token.match(/\{timer_until_next:([\d.]+)\}/i);
        if (m) transition = parseFloat(m[1]);
      }
    }

    segments.push({ text: text.trim(), transition, metronomeButton, choiceEnd });
  }

  // Optional {choice_N} markers on branch headings let choices target a branch
  // even when it spans several pages or contains timed transitions.
  const choicePageTargets = new Map<string, number>();
  segments.forEach((segment, segmentIndex) => {
    for (const match of Array.from(
      segment.text.matchAll(/\{choice_(\d+)\}/gi),
    )) {
      choicePageTargets.set(match[1], segmentIndex);
    }
  });

  // A button token owns the rest of its line as the button label.
  segments.forEach((segment, segmentIndex) => {
    const choices: Choice[] = [];
    const buttonLinePattern = /(?:^|\n)\s*\{button_(\d+)\}\s*([^\n]*)/gi;
    const text = segment.text.replace(
      buttonLinePattern,
      (_match, id: string, label: string) => {
        choices.push({
          id,
          label: label.trim() || `Choice ${id}`,
          targetPage:
            choicePageTargets.get(id) ?? segmentIndex + choices.length + 1,
        });
        return "";
      },
    );

    segment.text = text.replace(/\{choice_\d+\}/gi, "").trim();
    if (choices.length > 0) {
      segment.choices = choices;
      if (choicePageTargets.size === 0) {
        const continuationPage = segmentIndex + choices.length + 1;
        choices.forEach((choice) => {
          const choicePage = segments[choice.targetPage];
          if (choicePage) choicePage.skipTo = continuationPage;
        });
      }
    }
  });

  if (choicePageTargets.size > 0) {
    const branchStarts = Array.from(choicePageTargets.values());
    const lastChoiceEnd = segments.reduce(
      (lastIndex, segment, segmentIndex) =>
        segment.choiceEnd ? segmentIndex : lastIndex,
      -1,
    );
    const continuationPage = lastChoiceEnd + 1;

    if (lastChoiceEnd >= 0) {
      segments.forEach((segment, segmentIndex) => {
        if (
          segment.choiceEnd &&
          branchStarts.some((branchStart) => branchStart <= segmentIndex)
        ) {
          segment.skipTo = continuationPage;
        }
      });
    }
  }

  const meaningfulSegments = segments.filter(
    (s) =>
      s.text.length > 0 ||
      s.transition !== null ||
      s.metronomeButton ||
      s.choiceEnd,
  );
  const terminalSegment = segments[segments.length - 1];
  const previousSegment = segments[segments.length - 2];

  // Keep an empty terminal page when a transition token ends the text. This
  // makes a trailing {next_page} or {timer_until_next:...} an actual required
  // transition instead of silently treating the content as complete.
  if (
    terminalSegment &&
    terminalSegment.text.length === 0 &&
    terminalSegment.transition === null &&
    previousSegment?.transition !== null
  ) {
    meaningfulSegments.push(terminalSegment);
  }

  return meaningfulSegments;
}

interface PaginatedTextProps {
  text: string;
  className?: string;
  wifeName?: string;
  husbandName?: string;
  nextLabel?: string;
  onCompleteChange?: (isComplete: boolean) => void;
  onMetronomeOpen?: () => void;
  images?: string[];
  imageTitle?: string;
}

export function PaginatedText({
  text,
  className = "",
  wifeName,
  husbandName,
  nextLabel = "Continue reading",
  onCompleteChange,
  onMetronomeOpen,
  images,
  imageTitle = "Task",
}: PaginatedTextProps) {
  const [navigation, setNavigation] = useState<PageNavigation>({
    page: 0,
    history: [],
  });
  const { page } = navigation;

  const segments = parsePaginatedTextSegments(text).map((seg) => ({
    ...seg,
    text: resolveNames(seg.text, wifeName, husbandName),
  }));

  const navigateToPage = useCallback(
    (requestedPage: number) => {
      setNavigation((currentNavigation) => {
        const nextPage = Math.min(
          Math.max(requestedPage, 0),
          segments.length - 1,
        );
        if (nextPage === currentNavigation.page) return currentNavigation;

        return {
          page: nextPage,
          history: [...currentNavigation.history, currentNavigation.page],
        };
      });
    },
    [segments.length],
  );

  const advance = useCallback(() => {
    setNavigation((currentNavigation) => {
      const nextPage =
        segments[currentNavigation.page]?.skipTo ??
        currentNavigation.page + 1;
      const boundedNextPage = Math.min(nextPage, segments.length - 1);
      if (boundedNextPage === currentNavigation.page) {
        return currentNavigation;
      }

      return {
        page: boundedNextPage,
        history: [...currentNavigation.history, currentNavigation.page],
      };
    });
  }, [segments]);

  const goBack = useCallback(() => {
    setNavigation((currentNavigation) => {
      if (currentNavigation.history.length === 0) return currentNavigation;

      const previousPage =
        currentNavigation.history[currentNavigation.history.length - 1];
      return {
        page: previousPage,
        history: currentNavigation.history.slice(0, -1),
      };
    });
  }, []);

  useEffect(() => {
    setNavigation({ page: 0, history: [] });
  }, [text]);

  const current = segments[page] ?? segments[segments.length - 1];
  const isLast = page >= segments.length - 1;
  const hasBackNavigation = /\{next_page\}|\{button_\d+\}/i.test(text);
  const canGoBack = hasBackNavigation && navigation.history.length > 0;
  const isManual =
    !isLast && current.transition === "manual" && !current.choices?.length;
  const isTimer = !isLast && typeof current.transition === "number";

  useEffect(() => {
    onCompleteChange?.(isLast);
  }, [isLast, onCompleteChange]);

  useEffect(() => {
    if (!isTimer) return;
    const ms = (current.transition as number) * 1000;
    const id = setTimeout(() => {
      setNavigation((currentNavigation) => {
        const nextPage =
          segments[currentNavigation.page]?.skipTo ??
          currentNavigation.page + 1;
        const boundedNextPage = Math.min(nextPage, segments.length - 1);
        if (boundedNextPage === currentNavigation.page) {
          return currentNavigation;
        }

        return {
          page: boundedNextPage,
          history: [...currentNavigation.history, currentNavigation.page],
        };
      });
    }, ms);
    return () => clearTimeout(id);
  }, [page, isTimer, current.transition, segments.length]);

  const metronomeButton = current?.metronomeButton && onMetronomeOpen ? (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={onMetronomeOpen}
      className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary transition-colors hover:border-primary/70 hover:bg-primary/20"
      data-testid="button-open-metronome"
    >
      <Music2 className="h-4 w-4" />
      Open metronome
    </motion.button>
  ) : null;

  if (segments.length <= 1) {
    return (
      <div className="space-y-3">
        <div className={`whitespace-pre-wrap break-words ${className}`}>
          {renderTextWithImages(current?.text ?? "", images, imageTitle)}
        </div>
        {metronomeButton}
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-3">
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className={`whitespace-pre-wrap break-words ${className}`}
        >
          {renderTextWithImages(current.text, images, imageTitle)}
        </motion.div>
      </AnimatePresence>

      {metronomeButton}

      {current.choices && current.choices.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid gap-2 sm:grid-cols-2"
        >
          {current.choices.map((choice) => (
            <motion.button
              key={choice.id}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => navigateToPage(choice.targetPage)}
              className="rounded-xl border border-primary/40 bg-primary/10 px-4 py-3 text-left text-base font-semibold text-primary transition-colors hover:border-primary/70 hover:bg-primary/20"
              data-testid={`task-choice-${choice.id}`}
            >
              {choice.label}
            </motion.button>
          ))}
        </motion.div>
      )}

      {(canGoBack || isManual) && (
        <div className="flex items-center justify-between gap-3">
          {canGoBack ? (
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={goBack}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-white/60 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white"
              aria-label="Go back to the previous page"
              data-testid="button-page-back"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Back
            </motion.button>
          ) : (
            <span />
          )}

          {isManual && (
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              onClick={advance}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-sm font-bold uppercase tracking-widest text-white/60 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white"
              data-testid="button-page-continue"
            >
              {nextLabel}
              <ChevronRight className="h-3.5 w-3.5" />
              {segments.length > 2 && (
                <span className="text-white/30 font-normal normal-case tracking-normal">
                  {page + 1}/{segments.length}
                </span>
              )}
            </motion.button>
          )}
        </div>
      )}
    </div>
  );
}
