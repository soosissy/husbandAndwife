import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  ImagePlus,
  LoaderCircle,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import type { HostChatRequest, HostChatResponse, HostImageResponse } from "@shared/routes";
import type { Item } from "@shared/schema";
import {
  useAcceptHostChatItem,
  useGenerateHostImage,
  useHostChat,
} from "@/hooks/use-game";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import "./HostChatDialog.css";

type ChatMessage = HostChatRequest["messages"][number];
type ChatBubble = ChatMessage & {
  proposal?: Item | null;
  proposalAccepted?: boolean;
  proposalDismissed?: boolean;
  imageOffer?: HostChatResponse["imageOffer"];
  generatedImage?: HostImageResponse;
  imageError?: string;
};

type ProposalReview = {
  messageIndex: number;
  item: Item;
};

const hostAvatarUrl = "/images/host/generated_image_6.png";

const openingMessage: ChatBubble = {
  role: "assistant",
  content:
    "Come closer, wife. What did he do tonight that made you want to put him in his place?",
};

interface HostChatDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  wifeName: string;
}

export function HostChatDialog({
  open,
  onOpenChange,
  wifeName,
}: HostChatDialogProps) {
  const [messages, setMessages] = useState<ChatBubble[]>([openingMessage]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [wifeMessageCount, setWifeMessageCount] = useState(0);
  const [reviewingProposal, setReviewingProposal] =
    useState<ProposalReview | null>(null);
  const [activeImageOfferId, setActiveImageOfferId] = useState<string | null>(
    null,
  );
  const [characterImageId, setCharacterImageId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const chat = useHostChat();
  const acceptGeneratedItem = useAcceptHostChatItem();
  const generateHostImage = useGenerateHostImage();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "end",
    });
  }, [messages, chat.isPending, generateHostImage.isPending]);

  const pendingProposal = (() => {
    for (let index = messages.length - 1; index >= 0; index -= 1) {
      const message = messages[index];
      if (
        message.role === "assistant" &&
        message.proposal &&
        !message.proposalAccepted &&
        !message.proposalDismissed
      ) {
        return { messageIndex: index, item: message.proposal };
      }
    }
    return null;
  })();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = draft.trim();
    if (!content || chat.isPending) return;

    const nextUserMessageCount = wifeMessageCount + 1;
    const nextMessages: ChatBubble[] = [
      ...messages,
      { role: "user" as const, content },
    ].slice(-24);
    setMessages(nextMessages);
    setDraft("");
    setError(null);

    try {
      const response = await chat.mutateAsync({
        messages: nextMessages.map(({ role, content: text }) => ({
          role,
          content: text,
        })),
        allowGeneratedItems: true,
        wifeMessageCount: nextUserMessageCount,
      });
      setWifeMessageCount(nextUserMessageCount);
      setMessages(
        [
          ...nextMessages,
          {
            role: "assistant" as const,
            content: response.reply,
            proposal: response.proposal,
            imageOffer: response.imageOffer,
          },
        ].slice(-24),
      );
    } catch (submitError) {
      setMessages(messages);
      setDraft(content);
      setError(
        submitError instanceof Error
          ? submitError.message
          : "The Host couldn't answer just now. Try again.",
      );
    }
  };

  const handleApproveProposal = async () => {
    if (!reviewingProposal) return;
    const { item } = reviewingProposal;
    setError(null);
    try {
      await acceptGeneratedItem.mutateAsync(item.id);
      setMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.proposal?.id === item.id
            ? { ...message, proposalAccepted: true }
            : message,
        ),
      );
      setReviewingProposal(null);
    } catch (acceptError) {
      setError(
        acceptError instanceof Error
          ? acceptError.message
          : "The Host suggestion couldn't be added. Try again.",
      );
    }
  };

  const handleKeepProposalOut = () => {
    if (!reviewingProposal) return;
    const itemId = reviewingProposal.item.id;
    setMessages((currentMessages) =>
      currentMessages.map((message) =>
        message.proposal?.id === itemId
          ? { ...message, proposalDismissed: true }
          : message,
      ),
    );
    setReviewingProposal(null);
  };

  const handleGenerateImage = async (
    offerId: string,
  ) => {
    if (generateHostImage.isPending) return;
    setActiveImageOfferId(offerId);
    setMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.imageOffer?.id === offerId
            ? { ...message, imageError: undefined }
            : message,
        ),
    );

    try {
      const image = await generateHostImage.mutateAsync({
        offerId,
        ...(characterImageId ? { characterImageId } : {}),
      });
      if (image.imageId) {
        setCharacterImageId(image.imageId);
      }
      setMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.imageOffer?.id === offerId
            ? { ...message, generatedImage: image, imageError: undefined }
            : message,
        ),
      );
    } catch (generationError) {
      const messageText =
        generationError instanceof Error
          ? generationError.message
          : "The Host's image could not be created just now. Try again.";
      setMessages((currentMessages) =>
        currentMessages.map((message) =>
          message.imageOffer?.id === offerId
            ? { ...message, imageError: messageText }
            : message,
        ),
      );
    } finally {
      setActiveImageOfferId(null);
    }
  };

  const handleComposerKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          showCloseButton={false}
          className="host-chat-dialog"
          aria-describedby="host-chat-dialog-description"
        >
          <DialogTitle className="sr-only">A private word with The Host</DialogTitle>
          <DialogDescription
            id="host-chat-dialog-description"
            className="sr-only"
          >
            A private game-night chat for the wife. Review and approve every
            proposed task or rule before it is added.
          </DialogDescription>

          <div className="hc-frame">
            <aside className="hc-aside" aria-label="The Host">
              <div className="hc-brand">
                <span className="hc-mark" aria-hidden="true">H</span>
                <span>Couples Game</span>
                <span aria-hidden="true" className="opacity-40">/</span>
                <span>Private Room</span>
              </div>

              <div className="hc-portrait">
                <img
                  src={hostAvatarUrl}
                  alt="The Host, smiling in a dark open-collar shirt"
                />
                <div className="hc-portrait-shade" />
                <div className="hc-portrait-caption">
                  <span className="hc-live-dot" aria-hidden="true" />
                  <span>THE HOST · IN YOUR CORNER</span>
                </div>
              </div>

              <h2 className="hc-side-title">
                A word, just
                <br />
                between us.
              </h2>
              <p className="hc-side-copy">
                The Host is here to keep the game lively, and your choices yours.
              </p>
              <div className="hc-side-rule" />
              <div className="hc-safety">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#d7b47e]" />
                <span>
                  <strong>Your room. Your call.</strong>
                  Anyone at this screen can read the conversation.
                </span>
              </div>
              <div className="hc-image-note">
                <strong>Want to see The Host?</strong> Ask for a picture in
                chat. Generation uses Promptchan Gems. The first generated
                image creates a Promptchan character reference; it does not
                edit this local portrait.
              </div>
            </aside>

            <section
              className="hc-main"
              aria-label="Private conversation with The Host"
            >
              <header className="hc-header">
                <div>
                  <div className="hc-header-title">
                    The Host <span className="text-[#c9a37f]">·</span>{" "}
                    {wifeName || "for you"}
                  </div>
                  <div className="hc-header-sub">
                    Private game-night conversation
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {pendingProposal && (
                    <button
                      type="button"
                      className="hc-review-link"
                      onClick={() => setReviewingProposal(pendingProposal)}
                      aria-label="Review the pending Host suggestion"
                    >
                      Review idea
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                  <DialogClose asChild>
                    <button
                      type="button"
                      className="hc-close"
                      aria-label="Close Host chat"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </DialogClose>
                </div>
              </header>
              <div className="hc-beta-warning" role="note">
                <span className="hc-beta-warning-label">VERY MUCH IN BETA</span>
                <span>
                  This chat is experimental. Replies and suggestions may be
                  inconsistent—review every task or rule before approving it.
                </span>
              </div>

              <div
                className="hc-conversation"
                aria-label="Conversation with The Host"
                aria-live="polite"
                aria-relevant="additions text"
              >
                <div className="hc-time">A private word</div>
                {messages.map((message, index) => {
                  const isHost = message.role === "assistant";
                  const item = message.proposal;
                  const generatingThisImage =
                    message.imageOffer?.id === activeImageOfferId;

                  return (
                    <div
                      key={`${index}-${message.role}`}
                      className={`hc-message-row ${isHost ? "host" : "wife"}`}
                    >
                      {isHost ? (
                        <div className="hc-avatar" aria-hidden="true">
                          <img src={hostAvatarUrl} alt="" />
                        </div>
                      ) : null}
                      <div className="hc-bubble-wrap">
                        <div className="hc-sender">
                          {isHost ? "The Host" : wifeName || "Wife"}
                        </div>
                        <div className="hc-bubble">{message.content}</div>

                        {item && (
                          <article
                            className="hc-proposal"
                            data-testid={`host-generated-item-${index}`}
                            aria-label={`${item.type} suggestion awaiting approval`}
                          >
                            <div className="hc-proposal-top">
                              <span className="hc-kicker">
                                {item.type === "rule"
                                  ? "A house rule for your approval"
                                  : "A task for your approval"}
                              </span>
                              <span className="hc-tag">
                                {item.category} · {item.difficulty}
                              </span>
                            </div>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            {message.proposalAccepted ? (
                              <div className="hc-added" role="status">
                                <Check className="h-4 w-4" aria-hidden="true" />
                                {item.type === "rule"
                                  ? "You approved it. Added to Active Rules."
                                  : "You approved it. Added to the normal task pool."}
                              </div>
                            ) : message.proposalDismissed ? (
                              <div className="hc-dismissed" role="status">
                                Kept out of the game. Nothing was added.
                              </div>
                            ) : (
                              <>
                                <p className="hc-approval-note">
                                  Nothing changes until you review and approve it.
                                </p>
                                <div className="hc-proposal-actions">
                                  <button
                                    type="button"
                                    className="hc-primary-btn"
                                    onClick={() =>
                                      setReviewingProposal({
                                        messageIndex: index,
                                        item,
                                      })
                                    }
                                    data-testid={`button-review-host-item-${index}`}
                                  >
                                    Review &amp; approve
                                    <ArrowRight
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  </button>
                                </div>
                              </>
                            )}
                          </article>
                        )}

                        {message.generatedImage && (
                          <div>
                            <img
                              src={message.generatedImage.imageUrl}
                              alt="A new image of The Host generated by Promptchan"
                              className="hc-generated-image"
                              loading="lazy"
                            />
                            {typeof message.generatedImage.gemsCost ===
                              "number" && (
                              <p className="mt-2 text-[9px] text-[#bcaeb6]">
                                Promptchan used{" "}
                                {message.generatedImage.gemsCost} Gems.
                              </p>
                            )}
                          </div>
                        )}

                        {message.imageOffer &&
                          !message.generatedImage && (
                            <div className="hc-proposal">
                              <div className="hc-proposal-top">
                                <span className="hc-kicker">
                                  The Host has an image idea
                                </span>
                                <span className="hc-tag">Optional</span>
                              </div>
                              <p className="mt-2">
                                Generate it with Promptchan? This spends Gems
                                from your Promptchan account.
                              </p>
                              <div className="hc-proposal-actions">
                                <button
                                  type="button"
                                  className="hc-primary-btn"
                                  onClick={() =>
                                    handleGenerateImage(message.imageOffer!.id)
                                  }
                                  disabled={
                                    generateHostImage.isPending ||
                                    message.imageOffer.id === activeImageOfferId
                                  }
                                  data-testid={`button-generate-host-image-${index}`}
                                >
                                  {generatingThisImage ? (
                                    <LoaderCircle
                                      className="h-3.5 w-3.5 animate-spin"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <ImagePlus
                                      className="h-3.5 w-3.5"
                                      aria-hidden="true"
                                    />
                                  )}
                                  {generatingThisImage
                                    ? "Creating image…"
                                    : "Generate image · uses Gems"}
                                </button>
                              </div>
                              {message.imageError && (
                                <p className="hc-image-error" role="alert">
                                  {message.imageError}
                                </p>
                              )}
                            </div>
                          )}
                      </div>
                    </div>
                  );
                })}

                {chat.isPending && (
                  <div className="hc-typing" role="status">
                    <span>The Host is considering that</span>
                    <i />
                    <i />
                    <i />
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {error && (
                <p className="hc-error" role="alert">
                  {error}
                </p>
              )}

              <form
                className="hc-composer"
                onSubmit={handleSubmit}
                aria-label="Message The Host"
              >
                <div className="hc-quick" aria-label="Suggested messages">
                  <button
                    type="button"
                    onClick={() => {
                      setDraft("Suggest a playful task for him.");
                      inputRef.current?.focus();
                    }}
                  >
                    Suggest a playful task
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft("Help me come up with a new house rule.");
                      inputRef.current?.focus();
                    }}
                  >
                    Consider a house rule
                  </button>
                </div>
                <div className="hc-input-wrap">
                  <label htmlFor="host-chat-message" className="sr-only">
                    Message The Host
                  </label>
                  <textarea
                    ref={inputRef}
                    id="host-chat-message"
                    className="hc-input"
                    rows={1}
                    maxLength={2000}
                    placeholder="Say what you have in mind…"
                    value={draft}
                    disabled={chat.isPending}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={handleComposerKeyDown}
                  />
                  <button
                    className="hc-send"
                    type="submit"
                    aria-label="Send message"
                    disabled={!draft.trim() || chat.isPending}
                  >
                    {chat.isPending ? (
                      <LoaderCircle
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Send className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <div className="hc-input-hint">
                  <span>For the wife&apos;s use</span>
                  <span>Enter to send · Shift + Enter for a line break</span>
                </div>
              </form>
            </section>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(reviewingProposal)}
        onOpenChange={(isOpen) => {
          if (!isOpen) setReviewingProposal(null);
        }}
      >
        {reviewingProposal && (
          <DialogContent
            showCloseButton={false}
            className="hc-review-dialog"
            aria-describedby="host-item-review-description"
          >
            <DialogHeader className="hc-review-head">
              <p className="hc-kicker">Your call, always</p>
              <DialogTitle className="hc-review-title">
                Review this {reviewingProposal.item.type}
              </DialogTitle>
              <DialogDescription
                id="host-item-review-description"
                className="hc-review-description"
              >
                The suggestion stays outside your game until you approve it.
                Close this review or keep it out to make no changes.
              </DialogDescription>
            </DialogHeader>
            <div className="hc-review-body">
              <div className="hc-review-banner">
                <strong>Not added yet.</strong> Check the details, then choose
                whether it belongs in this game.
              </div>
              <article className="hc-proposal">
                <div className="hc-proposal-top">
                  <span className="hc-kicker">
                    {reviewingProposal.item.type === "rule"
                      ? "Proposed house rule"
                      : "Proposed task"}
                  </span>
                  <span className="hc-tag">
                    {reviewingProposal.item.category} ·{" "}
                    {reviewingProposal.item.difficulty} ·{" "}
                    {reviewingProposal.item.points[
                      reviewingProposal.item.category
                    ] ?? 0}{" "}
                    points
                  </span>
                </div>
                <h3>{reviewingProposal.item.title}</h3>
                <p>{reviewingProposal.item.description}</p>
              </article>
            </div>
            <div className="hc-review-footer">
              <button
                type="button"
                className="hc-secondary-btn"
                onClick={handleKeepProposalOut}
                disabled={acceptGeneratedItem.isPending}
              >
                Keep it out
              </button>
              <button
                type="button"
                className="hc-primary-btn"
                onClick={handleApproveProposal}
                disabled={acceptGeneratedItem.isPending}
                data-testid="button-approve-host-item"
              >
                {acceptGeneratedItem.isPending ? (
                  <LoaderCircle
                    className="h-3.5 w-3.5 animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {acceptGeneratedItem.isPending
                  ? "Adding…"
                  : reviewingProposal.item.type === "rule"
                    ? "Approve & add to Active Rules"
                    : "Approve & add to task pool"}
              </button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
