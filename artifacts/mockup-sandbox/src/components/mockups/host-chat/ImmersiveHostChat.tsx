import "./_group.css";
import { useEffect, useRef, useState, type ReactNode } from "react";

type ChatMessage = {
  id: number;
  sender: "host" | "mara";
  text: string;
};

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    sender: "host",
    text: "There you are, Mara. I saw that little smile when he tried to bluff his way through the last round.",
  },
  {
    id: 2,
    sender: "mara",
    text: "He was far too pleased with himself. Give me something playful to bring him back down to earth.",
  },
  {
    id: 3,
    sender: "host",
    text: "Gladly. A little composure, a little charm, and absolutely no rushing the verdict.",
  },
];

const hostReplies = [
  "That has the makings of a very good round. Shall I turn it into a proposal for you?",
  "I like your instincts. You set the pace; I will keep the scoreboard honest.",
  "Noted, Mara. I will keep that between us until you decide what happens next.",
  "A deliciously specific request. Let me shape it into something he can actually play.",
];

function MonogramMark() {
  return (
    <span className="hc-mark" aria-hidden="true">
      H
    </span>
  );
}

function Icon({
  name,
  className = "h-4 w-4",
}: {
  name: "send" | "spark" | "close" | "chevron" | "check" | "clock" | "image" | "back";
  className?: string;
}) {
  const paths: Record<typeof name, ReactNode> = {
    send: <path d="m4 4 16 8-16 8 3-8-3-8Zm3 8h13" />,
    spark: <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Zm6 12 .8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    check: <path d="m5 12 4 4L19 6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    image: <><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="8.5" cy="9" r="1.5" /><path d="m21 15-5-5L5 20" /></>,
    back: <path d="m15 18-6-6 6-6" />,
  };
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function HostPortrait({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`hc-portrait ${compact ? "hc-portrait-compact" : ""}`}>
      <img
        src="/__mockup/images/host/host-avatar.png"
        alt="The Host, smiling in a dark open-collar shirt"
      />
      <div className="hc-portrait-shade" />
      <div className="hc-portrait-caption">
        <span className="hc-live-dot" />
        <span>THE HOST · IN YOUR CORNER</span>
      </div>
    </div>
  );
}

export function ImmersiveHostChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [proposalStatus, setProposalStatus] = useState<"pending" | "approved" | "dismissed">("pending");
  const [reviewOpen, setReviewOpen] = useState(false);
  const [imageStudioOpen, setImageStudioOpen] = useState(false);
  const [imageStyle, setImageStyle] = useState("Velvet lounge");
  const [imageGenerated, setImageGenerated] = useState(false);
  const [gems, setGems] = useState(136);
  const [toast, setToast] = useState("");
  const [selectedQuickReply, setSelectedQuickReply] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [messages, isTyping]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(id);
  }, [toast]);

  const sendMessage = (text = draft) => {
    const clean = text.trim();
    if (!clean || isTyping) return;
    setMessages((current) => [...current, { id: Date.now(), sender: "mara", text: clean }]);
    setDraft("");
    setSelectedQuickReply("");
    setIsTyping(true);
    window.setTimeout(() => {
      const reply = hostReplies[Math.floor(Math.random() * hostReplies.length)];
      setMessages((current) => [...current, { id: Date.now() + 1, sender: "host", text: reply }]);
      setIsTyping(false);
    }, 900);
  };

  const approveProposal = () => {
    setProposalStatus("approved");
    setToast("Added to your normal task pool. You can change this later.");
    setReviewOpen(false);
  };

  const requestImage = () => {
    if (gems < 24) return;
    setGems((current) => current - 24);
    setImageGenerated(true);
  };

  const quickReplies = ["Give me a softer version", "Make him earn it", "I have a rule in mind"];

  return (
    <main className="hc-shell">
      <style>{`
        .hc-shell {
          --hc-ink: #211923;
          --hc-muted: #a99ba5;
          --hc-rose: #db9c9b;
          --hc-gold: #ddb77a;
          min-height: 100dvh;
          padding: clamp(10px, 2vw, 24px);
          color: #f6edf0;
          background:
            radial-gradient(ellipse at 12% 12%, rgba(119, 75, 83, .22), transparent 35%),
            radial-gradient(ellipse at 90% 92%, rgba(138, 94, 67, .12), transparent 32%),
            #171319;
          font-family: "Avenir Next", Avenir, "Segoe UI", sans-serif;
        }
        .hc-frame {
          width: min(1160px, 100%);
          height: min(850px, calc(100dvh - 48px));
          min-height: 610px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(265px, 32%) minmax(0, 1fr);
          overflow: hidden;
          border: 1px solid rgba(230, 206, 188, .19);
          border-radius: 22px;
          background: #211b22;
          box-shadow: 0 28px 90px rgba(4, 2, 6, .48), 0 1px 0 rgba(255,255,255,.05) inset;
          position: relative;
        }
        .hc-aside {
          min-width: 0;
          display: flex;
          flex-direction: column;
          padding: 22px 18px 18px;
          position: relative;
          background: linear-gradient(160deg, #30242d 0%, #241e27 56%, #201b23 100%);
          border-right: 1px solid rgba(239, 222, 209, .09);
        }
        .hc-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #e9c792;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .22em;
          text-transform: uppercase;
        }
        .hc-mark {
          width: 25px; height: 25px; border: 1px solid rgba(221,183,122,.6);
          border-radius: 50%; display: grid; place-items: center; color: #e9c792;
          font-family: Georgia, serif; font-size: 15px; font-style: italic; letter-spacing: 0;
        }
        .hc-portrait {
          position: relative; height: min(370px, 43vh); min-height: 270px;
          margin: 23px 0 18px; overflow: hidden; border-radius: 13px;
          background: #c3b9b5;
        }
        .hc-portrait img { width: 100%; height: 100%; object-fit: cover; object-position: center 29%; display: block; filter: saturate(.77) contrast(1.03); }
        .hc-portrait-shade { position: absolute; inset: 35% 0 0; background: linear-gradient(transparent, rgba(27,18,25,.73)); pointer-events: none; }
        .hc-portrait-caption { position: absolute; bottom: 13px; left: 13px; right: 13px; display: flex; align-items: center; gap: 7px; color: #fff1e2; font-size: 8px; font-weight: 700; letter-spacing: .16em; }
        .hc-live-dot { width: 6px; height: 6px; border-radius: 50%; background: #c9a975; box-shadow: 0 0 0 3px rgba(201,169,117,.18); }
        .hc-side-title { margin: 0; font-family: Georgia, "Times New Roman", serif; font-size: clamp(25px, 2.8vw, 34px); font-weight: 400; letter-spacing: -.035em; line-height: 1.05; color: #f7e9e4; }
        .hc-side-copy { margin: 9px 0 0; color: #b7a9b2; font-size: 11px; line-height: 1.65; max-width: 240px; }
        .hc-side-rule { height: 1px; margin: 19px 0 14px; background: rgba(239,222,209,.12); }
        .hc-safety { display: flex; gap: 9px; align-items: flex-start; color: #b9aeb6; font-size: 10px; line-height: 1.5; }
        .hc-safety strong { display: block; color: #e7d5cf; font-size: 10px; font-weight: 600; }
        .hc-side-bottom { margin-top: auto; padding-top: 18px; display: grid; gap: 10px; }
        .hc-outline-btn {
          min-height: 42px; display: flex; align-items: center; justify-content: space-between; gap: 8px;
          padding: 0 12px; border: 1px solid rgba(230,206,188,.18); border-radius: 9px;
          background: rgba(255,255,255,.025); color: #e9d8d3; font-size: 11px; cursor: pointer;
          transition: background .18s ease, border-color .18s ease, transform .18s ease;
        }
        .hc-outline-btn:hover { background: rgba(255,255,255,.07); border-color: rgba(230,206,188,.38); transform: translateY(-1px); }
        .hc-gem-pill { display: flex; justify-content: space-between; color: #bbaeb7; font-size: 9px; letter-spacing: .03em; }
        .hc-gem-pill strong { color: #e1bd83; font-weight: 600; }
        .hc-main { min-width: 0; min-height: 0; display: flex; flex-direction: column; background: #211b22; }
        .hc-header { flex: 0 0 auto; min-height: 76px; padding: 17px 25px; border-bottom: 1px solid rgba(239,222,209,.1); display: flex; align-items: center; justify-content: space-between; gap: 16px; }
        .hc-header-title { color: #f2e5e3; font-family: Georgia, "Times New Roman", serif; font-size: 20px; line-height: 1.1; }
        .hc-header-sub { margin-top: 5px; color: #a99ca6; font-size: 9px; letter-spacing: .11em; text-transform: uppercase; }
        .hc-review-link { border: 0; background: transparent; color: #dcb987; display: inline-flex; align-items: center; gap: 7px; font-size: 10px; white-space: nowrap; cursor: pointer; padding: 8px 0 8px 8px; }
        .hc-review-link:hover { color: #f0d3a3; }
        .hc-conversation { flex: 1; min-height: 0; overflow: auto; padding: 20px clamp(15px, 3.2vw, 34px); scroll-behavior: smooth; }
        .hc-time { margin: 0 auto 19px; display: flex; align-items: center; justify-content: center; gap: 9px; color: #827780; font-size: 8px; letter-spacing: .16em; text-transform: uppercase; }
        .hc-time:before, .hc-time:after { content: ""; width: 25px; height: 1px; background: rgba(230,206,188,.16); }
        .hc-message-row { display: flex; align-items: flex-end; gap: 9px; margin: 0 0 14px; animation: hc-arrive .35s ease both; }
        .hc-message-row.mara { justify-content: flex-end; }
        .hc-avatar { flex: 0 0 27px; width: 27px; height: 27px; border-radius: 50%; display: grid; place-items: center; background: #493541; color: #e3c4ba; border: 1px solid rgba(230,206,188,.15); font-family: Georgia, serif; font-size: 12px; }
        .hc-bubble { max-width: min(83%, 500px); padding: 11px 14px 12px; border-radius: 12px 12px 12px 3px; background: #302731; border: 1px solid rgba(230,206,188,.08); color: #eadddf; font-size: 12px; line-height: 1.65; white-space: pre-wrap; overflow-wrap: anywhere; }
        .hc-message-row.mara .hc-bubble { border-radius: 12px 12px 3px 12px; background: #4b3440; border-color: rgba(219,156,155,.22); color: #f6e8e6; }
        .hc-sender { margin-bottom: 4px; color: #c9a37f; font-size: 8px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
        .hc-message-row.mara .hc-sender { color: #e1a8a4; text-align: right; }
        .hc-proposal { max-width: 485px; margin: -3px 0 18px 36px; padding: 15px; border-radius: 12px; border: 1px solid rgba(219,179,124,.35); background: linear-gradient(135deg, rgba(77,55,58,.78), rgba(47,37,46,.95)); box-shadow: 0 10px 28px rgba(0,0,0,.14); }
        .hc-proposal-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .hc-kicker { color: #dfbd87; font-size: 8px; font-weight: 700; letter-spacing: .17em; text-transform: uppercase; }
        .hc-tag { border: 1px solid rgba(230,206,188,.17); color: #c2afb2; border-radius: 999px; padding: 4px 7px; font-size: 8px; white-space: nowrap; }
        .hc-proposal h3 { margin: 8px 0 4px; color: #fae9df; font-family: Georgia, "Times New Roman", serif; font-size: 19px; font-weight: 400; }
        .hc-proposal p { margin: 0; color: #c9bbc1; font-size: 10px; line-height: 1.6; }
        .hc-rule { margin-top: 12px; padding-top: 10px; border-top: 1px solid rgba(230,206,188,.12); color: #d7c8ce; font-size: 9px; line-height: 1.55; }
        .hc-rule b { color: #dfbd87; font-size: 8px; letter-spacing: .13em; text-transform: uppercase; margin-right: 5px; }
        .hc-approval-note { margin-top: 10px !important; color: #e4bd86 !important; }
        .hc-proposal-actions { display: flex; gap: 8px; margin-top: 12px; }
        .hc-primary-btn { min-height: 34px; border: 0; border-radius: 7px; padding: 0 12px; display: inline-flex; align-items: center; justify-content: center; gap: 7px; background: #d5ad79; color: #2c2026; font-size: 10px; font-weight: 700; cursor: pointer; transition: background .18s ease, transform .18s ease; }
        .hc-primary-btn:hover { background: #edc88d; transform: translateY(-1px); }
        .hc-secondary-btn { min-height: 34px; border: 1px solid rgba(230,206,188,.18); border-radius: 7px; padding: 0 11px; background: transparent; color: #c9bac1; font-size: 10px; cursor: pointer; }
        .hc-secondary-btn:hover { background: rgba(255,255,255,.05); color: #f2e5e3; }
        .hc-added { display: flex; align-items: center; gap: 7px; margin-top: 12px; color: #d4c38f; font-size: 10px; }
        .hc-dismissed { margin-top: 12px; color: #a99ca6; font-size: 10px; font-style: italic; }
        .hc-typing { display: flex; align-items: center; gap: 5px; padding: 3px 10px 11px 36px; color: #9f929c; font-size: 9px; }
        .hc-typing i { width: 3px; height: 3px; display: inline-block; border-radius: 50%; background: #c99c85; animation: hc-dot 1s ease-in-out infinite; }
        .hc-typing i:nth-child(2) { animation-delay: .12s; } .hc-typing i:nth-child(3) { animation-delay: .24s; }
        .hc-composer { padding: 10px clamp(15px, 3.2vw, 34px) 16px; border-top: 1px solid rgba(239,222,209,.1); background: #211b22; }
        .hc-quick { display: flex; gap: 7px; overflow: auto; padding-bottom: 10px; scrollbar-width: none; }
        .hc-quick button { flex: 0 0 auto; border: 1px solid rgba(230,206,188,.15); border-radius: 999px; padding: 6px 9px; background: rgba(255,255,255,.025); color: #bcaeb6; font-size: 8px; cursor: pointer; }
        .hc-quick button:hover, .hc-quick button.selected { border-color: rgba(219,156,155,.5); color: #f0d6d3; background: rgba(219,156,155,.08); }
        .hc-input-wrap { display: flex; align-items: flex-end; gap: 10px; padding: 8px 8px 8px 13px; border: 1px solid rgba(230,206,188,.17); border-radius: 11px; background: #2a232b; }
        .hc-input-wrap:focus-within { border-color: rgba(219,156,155,.55); box-shadow: 0 0 0 2px rgba(219,156,155,.08); }
        .hc-input { flex: 1; resize: none; border: 0; outline: 0; min-height: 24px; max-height: 90px; background: transparent; color: #f2e5e3; font: inherit; font-size: 11px; line-height: 1.5; }
        .hc-input::placeholder { color: #91838d; }
        .hc-send { width: 34px; height: 34px; border: 0; border-radius: 8px; display: grid; place-items: center; background: #d5ad79; color: #302129; cursor: pointer; }
        .hc-send:disabled { opacity: .42; cursor: not-allowed; }
        .hc-send:hover:not(:disabled) { background: #edc88d; }
        .hc-input-hint { display: flex; justify-content: space-between; margin-top: 7px; color: #897d87; font-size: 8px; }
        .hc-overlay { position: absolute; z-index: 5; inset: 0; display: flex; justify-content: flex-end; background: rgba(9,7,10,.62); animation: hc-fade .2s ease both; }
        .hc-drawer { width: min(490px, 100%); height: 100%; display: flex; flex-direction: column; background: #28212a; border-left: 1px solid rgba(230,206,188,.2); box-shadow: -20px 0 60px rgba(0,0,0,.3); animation: hc-slide .28s ease both; }
        .hc-drawer-head { padding: 22px 24px 17px; border-bottom: 1px solid rgba(239,222,209,.1); }
        .hc-drawer-headline { display: flex; justify-content: space-between; align-items: flex-start; gap: 15px; }
        .hc-drawer h2 { margin: 5px 0 0; font: 400 27px/1.1 Georgia, serif; color: #f5e8e4; }
        .hc-drawer-sub { margin: 9px 0 0; color: #b1a3ad; font-size: 10px; line-height: 1.6; }
        .hc-icon-btn { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 50%; border: 1px solid rgba(230,206,188,.16); background: transparent; color: #d9c8ca; cursor: pointer; }
        .hc-drawer-body { overflow: auto; padding: 19px 24px; }
        .hc-review-banner { padding: 12px 13px; border-left: 2px solid #d5ad79; background: rgba(213,173,121,.07); color: #d0c1c4; font-size: 10px; line-height: 1.6; }
        .hc-review-banner strong { color: #e7c18d; font-weight: 600; }
        .hc-review-item { margin-top: 17px; padding: 15px; border: 1px solid rgba(219,179,124,.3); border-radius: 11px; background: linear-gradient(135deg, rgba(77,55,58,.56), rgba(47,37,46,.65)); }
        .hc-empty-review { margin-top: 18px; padding: 21px 17px; border: 1px dashed rgba(230,206,188,.2); border-radius: 11px; text-align: center; color: #b5a7b0; }
        .hc-empty-review strong { display: block; color: #e9d9d6; font: 400 19px Georgia, serif; margin-bottom: 7px; }
        .hc-empty-review p { margin: 0; font-size: 10px; line-height: 1.6; }
        .hc-drawer-footer { margin-top: auto; padding: 14px 24px 20px; border-top: 1px solid rgba(239,222,209,.1); color: #928590; font-size: 9px; line-height: 1.6; }
        .hc-image-modal { position: absolute; z-index: 7; inset: 0; display: grid; place-items: center; padding: 18px; background: rgba(8,6,9,.78); animation: hc-fade .2s ease both; }
        .hc-image-card { width: min(670px, 100%); max-height: 100%; overflow: auto; border: 1px solid rgba(230,206,188,.2); border-radius: 17px; background: #28212a; box-shadow: 0 26px 90px rgba(0,0,0,.5); }
        .hc-image-head { display: flex; align-items: flex-start; justify-content: space-between; padding: 20px 22px 14px; border-bottom: 1px solid rgba(239,222,209,.1); }
        .hc-image-head h2 { margin: 5px 0 0; font: 400 25px Georgia, serif; color: #f5e8e4; }
        .hc-image-content { display: grid; grid-template-columns: 205px minmax(0,1fr); gap: 20px; padding: 20px 22px; }
        .hc-image-preview { height: 228px; position: relative; overflow: hidden; border-radius: 10px; background: #57434c; }
        .hc-image-preview img { width: 100%; height: 100%; object-fit: cover; object-position: center 25%; display: block; filter: saturate(.65) sepia(.12); }
        .hc-image-preview:after { content: ""; position: absolute; inset: 0; background: linear-gradient(155deg, rgba(162,104,106,.1), rgba(42,28,42,.42)); pointer-events: none; }
        .hc-preview-label { position: absolute; z-index: 1; bottom: 9px; left: 9px; right: 9px; padding: 7px; border-radius: 6px; background: rgba(25,18,25,.7); color: #f3ded1; font-size: 8px; letter-spacing: .09em; text-transform: uppercase; }
        .hc-field-label { display: block; margin: 0 0 7px; color: #d7c5c8; font-size: 9px; font-weight: 700; letter-spacing: .13em; text-transform: uppercase; }
        .hc-choice-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .hc-choice { min-height: 29px; border: 1px solid rgba(230,206,188,.16); border-radius: 999px; padding: 0 10px; background: transparent; color: #baacb3; font-size: 9px; cursor: pointer; }
        .hc-choice.active { border-color: #cba471; background: rgba(203,164,113,.13); color: #eed1a3; }
        .hc-image-note { margin: 13px 0 0; color: #a99ca6; font-size: 9px; line-height: 1.65; }
        .hc-image-note strong { color: #e3c28e; font-weight: 600; }
        .hc-gem-cost { margin-top: 14px; display: flex; align-items: center; justify-content: space-between; gap: 8px; color: #d4c4cb; font-size: 9px; }
        .hc-image-result { margin-top: 12px; padding: 10px 11px; border: 1px solid rgba(202,173,119,.28); border-radius: 8px; background: rgba(202,173,119,.07); color: #d8c8bb; font-size: 9px; line-height: 1.55; }
        .hc-image-result strong { color: #e7c18d; display: block; margin-bottom: 3px; }
        .hc-image-actions { display: flex; justify-content: flex-end; gap: 8px; padding: 0 22px 20px; }
        .hc-toast { position: absolute; z-index: 9; right: 20px; bottom: 20px; max-width: calc(100% - 40px); padding: 11px 14px; border: 1px solid rgba(219,179,124,.32); border-radius: 9px; background: #3b2d36; box-shadow: 0 12px 28px rgba(0,0,0,.32); color: #f1ddc3; font-size: 10px; animation: hc-fade .18s ease both; }
        @keyframes hc-arrive { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes hc-dot { 0%, 60%, 100% { opacity: .35; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-3px); } }
        @keyframes hc-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes hc-slide { from { opacity: .7; transform: translateX(12px); } to { opacity: 1; transform: translateX(0); } }
        @media (prefers-reduced-motion: reduce) {
          .hc-shell *, .hc-shell *::before, .hc-shell *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
        }
        @media (max-width: 680px) {
          .hc-shell { padding: 0; }
          .hc-frame { width: 100%; height: 100dvh; min-height: 0; border-radius: 0; border: 0; display: flex; flex-direction: column; }
          .hc-aside { flex: 0 0 auto; display: grid; grid-template-columns: 70px minmax(0,1fr); align-items: center; gap: 0 12px; padding: 11px 14px; border-right: 0; border-bottom: 1px solid rgba(239,222,209,.1); }
          .hc-brand { grid-column: 1 / -1; margin-bottom: 9px; font-size: 8px; }
          .hc-portrait { grid-column: 1; grid-row: 2 / span 2; width: 70px; height: 70px; min-height: 0; margin: 0; border-radius: 9px; }
          .hc-portrait img { object-position: center 25%; }
          .hc-portrait-caption, .hc-portrait-shade { display: none; }
          .hc-side-title { grid-column: 2; grid-row: 2; font-size: 23px; }
          .hc-side-copy { grid-column: 2; grid-row: 3; margin-top: 4px; font-size: 9px; line-height: 1.4; }
          .hc-side-rule, .hc-safety { display: none; }
          .hc-side-bottom { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; padding-top: 10px; }
          .hc-side-bottom .hc-outline-btn { flex: 1; min-height: 35px; }
          .hc-gem-pill { flex: 0 0 auto; gap: 5px; }
          .hc-main { flex: 1; min-height: 0; }
          .hc-header { min-height: 61px; padding: 11px 15px; }
          .hc-header-title { font-size: 18px; }
          .hc-header-sub { font-size: 8px; }
          .hc-review-link { font-size: 9px; }
          .hc-conversation { padding: 15px 13px; }
          .hc-bubble { max-width: 88%; font-size: 11px; }
          .hc-proposal { margin-left: 35px; padding: 12px; }
          .hc-proposal h3 { font-size: 18px; }
          .hc-composer { padding: 8px 13px max(12px, env(safe-area-inset-bottom)); }
          .hc-image-content { grid-template-columns: 105px minmax(0,1fr); gap: 13px; padding: 15px; }
          .hc-image-preview { height: 155px; }
          .hc-image-head { padding: 16px 15px 12px; }
          .hc-image-actions { padding: 0 15px 15px; }
          .hc-drawer-head { padding: 18px 16px 14px; }
          .hc-drawer-body { padding: 15px 16px; }
          .hc-drawer-footer { padding: 12px 16px max(16px, env(safe-area-inset-bottom)); }
        }
        @media (max-width: 370px) {
          .hc-side-copy { display: none; }
          .hc-side-title { grid-row: 2 / span 2; align-self: center; }
          .hc-portrait { grid-row: 2 / span 2; }
          .hc-image-content { grid-template-columns: 1fr; }
          .hc-image-preview { height: 125px; }
          .hc-image-preview img { object-position: center 20%; }
        }
      `}</style>

      <div className="hc-frame">
        <aside className="hc-aside" aria-label="The Host">
          <div className="hc-brand"><MonogramMark /> COUPLES GAME <span style={{ opacity: 0.45 }}>/</span> PRIVATE ROOM</div>
          <HostPortrait />
          <h1 className="hc-side-title">A word, just<br />between us.</h1>
          <p className="hc-side-copy">The Host is here to keep the game lively, and your choices yours.</p>
          <div className="hc-side-rule" />
          <div className="hc-safety">
            <Icon name="clock" className="h-4 w-4 shrink-0" />
            <span><strong>Your room. Your call.</strong> Anyone at this screen can read the conversation.</span>
          </div>
          <div className="hc-side-bottom">
            <button className="hc-outline-btn" type="button" onClick={() => { setImageStudioOpen(true); setImageGenerated(false); }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}><Icon name="image" /> Request a new Host image</span>
              <Icon name="chevron" className="h-3.5 w-3.5" />
            </button>
            <div className="hc-gem-pill"><span>Promptchan Gems</span><strong>{gems}</strong></div>
          </div>
        </aside>

        <section className="hc-main" aria-label="Private conversation with The Host">
          <header className="hc-header">
            <div>
              <div className="hc-header-title">The Host <span style={{ color: "#c9a37f", fontSize: 13 }}>·</span> for Mara</div>
              <div className="hc-header-sub">Private game-night conversation</div>
            </div>
            <button type="button" className="hc-review-link" onClick={() => setReviewOpen(true)} aria-label="Review proposed tasks and rules">
              Review ideas <Icon name="chevron" className="h-3.5 w-3.5" />
            </button>
          </header>

          <div ref={scrollRef} className="hc-conversation" aria-label="Conversation with The Host" aria-live="polite">
            <div className="hc-time">Tonight · Round 04</div>
            {messages.map((message) => (
              <div key={message.id} className={`hc-message-row ${message.sender}`}>
                {message.sender === "host" && <div className="hc-avatar" aria-hidden="true">H</div>}
                <div>
                  <div className="hc-sender">{message.sender === "host" ? "The Host" : "Mara"}</div>
                  <div className="hc-bubble">{message.text}</div>
                </div>
              </div>
            ))}

            {proposalStatus !== "dismissed" && (
              <article className="hc-proposal" aria-label="Task and rule proposal requiring approval">
                <div className="hc-proposal-top">
                  <span className="hc-kicker">A proposal for your approval</span>
                  <span className="hc-tag">Playful · Easy</span>
                </div>
                <h3>The Compliment Intermission</h3>
                <p>Before the next draw, have him give you three sincere compliments. He has to make you laugh at least once.</p>
                <div className="hc-rule"><b>House rule</b> You choose when each compliment counts. No rushing the round.</div>
                {proposalStatus === "approved" ? (
                  <div className="hc-added"><Icon name="check" className="h-4 w-4" /> Added to the normal task pool by you.</div>
                ) : (
                  <>
                    <p className="hc-approval-note">Nothing is added unless you choose to approve it.</p>
                    <div className="hc-proposal-actions">
                      <button type="button" className="hc-primary-btn" onClick={approveProposal}><Icon name="check" className="h-3.5 w-3.5" /> Approve &amp; add to pool</button>
                      <button type="button" className="hc-secondary-btn" onClick={() => setProposalStatus("dismissed")}>Keep it out</button>
                    </div>
                  </>
                )}
              </article>
            )}

            {proposalStatus === "dismissed" && (
              <div className="hc-message-row">
                <div className="hc-avatar" aria-hidden="true">H</div>
                <div><div className="hc-sender">The Host</div><div className="hc-bubble">Out of the pool, just as you asked. We can dream up another one whenever you like.</div></div>
              </div>
            )}
            {isTyping && <div className="hc-typing" role="status"><span>The Host is considering that</span><i /><i /><i /></div>}
          </div>

          <form className="hc-composer" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}>
            <div className="hc-quick" aria-label="Suggested replies">
              {quickReplies.map((reply) => (
                <button key={reply} type="button" className={selectedQuickReply === reply ? "selected" : ""} onClick={() => { setSelectedQuickReply(reply); setDraft(reply); inputRef.current?.focus(); }}>
                  {reply}
                </button>
              ))}
            </div>
            <div className="hc-input-wrap">
              <textarea ref={inputRef} className="hc-input" rows={1} aria-label="Message The Host" placeholder="Say what you have in mind…" value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(); } }} />
              <button className="hc-send" type="submit" aria-label="Send message" disabled={!draft.trim() || isTyping}><Icon name="send" className="h-4 w-4" /></button>
            </div>
            <div className="hc-input-hint"><span>For the wife's use</span><span>Enter to send · Shift + Enter for a line break</span></div>
          </form>
        </section>

        {reviewOpen && (
          <div className="hc-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setReviewOpen(false); }}>
            <section className="hc-drawer" role="dialog" aria-modal="true" aria-labelledby="hc-review-title">
              <div className="hc-drawer-head">
                <div className="hc-drawer-headline">
                  <div><div className="hc-kicker">Your call, always</div><h2 id="hc-review-title">A look back at the ideas</h2></div>
                  <button className="hc-icon-btn" type="button" aria-label="Close review" onClick={() => setReviewOpen(false)}><Icon name="close" /></button>
                </div>
                <p className="hc-drawer-sub">The Host can suggest tasks and house rules. Nothing enters your game without your explicit approval.</p>
              </div>
              <div className="hc-drawer-body">
                <div className="hc-review-banner"><strong>Not added yet.</strong> You are reviewing this privately. Your normal task pool stays unchanged until you press approve.</div>
                {proposalStatus === "pending" ? (
                  <article className="hc-review-item">
                    <div className="hc-proposal-top"><span className="hc-kicker">Waiting for Mara</span><span className="hc-tag">Playful · Easy</span></div>
                    <h3 style={{ margin: "9px 0 5px", color: "#fae9df", font: "400 20px Georgia, serif" }}>The Compliment Intermission</h3>
                    <p style={{ margin: 0, color: "#c9bbc1", fontSize: 10, lineHeight: 1.6 }}>Three sincere compliments before the next draw, with one laugh required. You decide when each one counts.</p>
                    <div className="hc-rule"><b>House rule</b> No rushing the round. Your verdict closes it.</div>
                    <div className="hc-proposal-actions">
                      <button type="button" className="hc-primary-btn" onClick={approveProposal}><Icon name="check" className="h-3.5 w-3.5" /> Approve &amp; add</button>
                      <button type="button" className="hc-secondary-btn" onClick={() => { setProposalStatus("dismissed"); setToast("Kept out of the pool. Nothing was added."); setReviewOpen(false); }}>Keep out</button>
                    </div>
                  </article>
                ) : (
                  <div className="hc-empty-review">
                    <strong>{proposalStatus === "approved" ? "Approved by you." : "No pending ideas."}</strong>
                    <p>{proposalStatus === "approved" ? "The Compliment Intermission is now in your normal task pool." : "Nothing was added to the task pool. Ask The Host for a fresh idea whenever you are ready."}</p>
                  </div>
                )}
              </div>
              <div className="hc-drawer-footer">Only Mara can approve a proposal from this private room. You can review the game rules before play continues.</div>
            </section>
          </div>
        )}

        {imageStudioOpen && (
          <div className="hc-image-modal" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setImageStudioOpen(false); }}>
            <section className="hc-image-card" role="dialog" aria-modal="true" aria-labelledby="hc-image-title">
              <div className="hc-image-head">
                <div><div className="hc-kicker">A new entrance for The Host</div><h2 id="hc-image-title">Set the scene</h2></div>
                <button className="hc-icon-btn" type="button" aria-label="Close image request" onClick={() => setImageStudioOpen(false)}><Icon name="close" /></button>
              </div>
              <div className="hc-image-content">
                <div className="hc-image-preview">
                  <img src="/__mockup/images/host/host-avatar.png" alt="Current local Host portrait, shown as a visual reference" />
                  <span className="hc-preview-label">{imageGenerated ? "Promptchan reference · preview" : "Current local portrait"}</span>
                </div>
                <div>
                  <label className="hc-field-label">Mood for his next entrance</label>
                  <div className="hc-choice-list" role="group" aria-label="Choose a visual mood">
                    {["Velvet lounge", "After-hours host", "Golden hour"].map((style) => (
                      <button key={style} type="button" className={`hc-choice ${imageStyle === style ? "active" : ""}`} onClick={() => { setImageStyle(style); setImageGenerated(false); }}>{style}</button>
                    ))}
                  </div>
                  <p className="hc-image-note">A new image request can spend <strong>24 Promptchan Gems</strong>. Your balance is {gems} Gems.</p>
                  <p className="hc-image-note"><strong>First generation creates a Promptchan-based character reference.</strong> It does not edit or replace this local source portrait.</p>
                  {imageGenerated && <div className="hc-image-result" role="status"><strong>Your reference is ready to review.</strong> This preview uses the local portrait as a stand-in; the mockup does not generate or save an image.</div>}
                </div>
              </div>
              <div className="hc-image-actions">
                <button type="button" className="hc-secondary-btn" onClick={() => setImageStudioOpen(false)}>Not now</button>
                <button type="button" className="hc-primary-btn" onClick={requestImage} disabled={gems < 24}>
                  <Icon name="spark" className="h-3.5 w-3.5" /> {imageGenerated ? "Generate another · 24 Gems" : "Request image · 24 Gems"}
                </button>
              </div>
            </section>
          </div>
        )}

        {toast && <div className="hc-toast" role="status">{toast}</div>}
      </div>
    </main>
  );
}
