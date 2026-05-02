import React, { useEffect, useRef, useState } from "react";
import { createSocket } from "../services/socket";

function Tick({ status }) {
  if (status === "sent")
    return (
      <svg className="inline w-3 h-3 text-slate-400 ml-1" viewBox="0 0 16 16" fill="none">
        <path d="M3 8l4 4 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  if (status === "delivered")
    return (
      <svg className="inline w-4 h-3 text-slate-400 ml-1" viewBox="0 0 20 16" fill="none">
        <path d="M1 8l4 4 6-6M7 8l4 4 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  if (status === "read")
    return (
      <svg className="inline w-4 h-3 text-blue-400 ml-1" viewBox="0 0 20 16" fill="none">
        <path d="M1 8l4 4 6-6M7 8l4 4 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  return null;
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-2 py-2 px-3 animate-fade-up">
      <div className="flex items-center gap-1 bg-slate-800/70 backdrop-blur px-4 py-2.5 rounded-2xl rounded-bl-sm border border-white/5">
        <div className="typing-dot"></div>
        <div className="typing-dot"></div>
        <div className="typing-dot"></div>
      </div>
    </div>
  );
}

function SenderMessage({ msg }) {
  return (
    <div className="flex justify-end animate-slide-in-right">
      <div className="max-w-[78%] sm:max-w-sm group">
        <div className="bubble-sender rounded-2xl rounded-tr-sm px-4 py-3 relative">
          <p className="text-sm leading-relaxed text-white/95 font-body">{msg.original}</p>
          <div className="flex items-center justify-end gap-1 mt-1.5">
            <span className="text-[10px] text-white/50">
              {new Date(msg.time).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true })}
            </span>
            <Tick status={msg.status} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ReceiverMessage({ msg }) {
  return (
    <div className="flex justify-start animate-slide-in-left">
      <div className="max-w-[78%] sm:max-w-sm">
        <div className="bubble-receiver rounded-2xl rounded-tl-sm px-4 py-3">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-[10px] font-medium text-indigo-400/80 uppercase tracking-wider">EN</span>
            <span className="text-xs text-slate-500 italic">{msg.original}</span>
          </div>
          <div className="divider-glow mb-2 opacity-60"></div>
          <div className="flex items-start gap-2">
            <span className="text-[10px] font-medium text-emerald-400/80 uppercase tracking-wider mt-0.5">TE</span>
            <p className="text-sm leading-relaxed text-emerald-50 font-telugu">{msg.translated}</p>
          </div>
          <div className="flex items-center justify-end mt-2">
            <span className="text-[10px] text-slate-600">
              {new Date(msg.time).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ✅ Added onTypingChange prop
function MessageInput({ sendMessage, getKiranSocket, onTypingChange }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);
  const typingTimer = useRef(null);

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage(text.trim());
    setText("");
    inputRef.current?.focus();
    getKiranSocket()?.emit("stopTyping");
    onTypingChange(false); // ✅ hide dots on send
  };

  const handleChange = (e) => {
    setText(e.target.value);
    getKiranSocket()?.emit("typing");
    onTypingChange(true); // ✅ show dots while typing
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => {
      getKiranSocket()?.emit("stopTyping");
      onTypingChange(false); // ✅ hide dots after 1.5s idle
    }, 1500);
  };

  return (
    <div className="px-4 py-3 border-t border-white/[0.04]" style={{ background: "rgba(10,12,20,0.8)", backdropFilter: "blur(12px)" }}>
      <div className="flex items-center gap-3">
        <button className="text-slate-500 hover:text-slate-300 transition-colors text-lg flex-shrink-0">
          <span>☺</span>
        </button>
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            value={text}
            onChange={handleChange}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="Type a message in English..."
            className="input-glow w-full bg-slate-800/70 text-white placeholder-slate-500 px-4 py-3 rounded-2xl border border-white/[0.06] outline-none text-sm transition-all duration-200"
          />
        </div>
        <button
          onClick={handleSend}
          disabled={!text.trim()}
          className="send-btn w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
        >
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none">
            <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

function PanelHeader({ name, lang, color, initial, subtitle, isReceiver, connected }) {
  return (
    <div className="px-4 py-3.5 border-b border-white/[0.04] flex items-center justify-between" style={{ background: "rgba(13,17,23,0.9)", backdropFilter: "blur(12px)" }}>
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center font-bold text-white text-base font-display ${isReceiver ? "avatar-ring-green" : "avatar-ring"}`}>
            {initial}
          </div>
          <span className={`status-dot absolute -bottom-0.5 -right-0.5 ${!connected ? "!bg-red-400" : ""}`}></span>
        </div>
        <div>
          <p className="font-semibold text-sm text-white font-display">{name}</p>
          <p className={`text-xs ${isReceiver ? "text-emerald-400" : "text-indigo-400"}`}>{subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium font-display tracking-wider ${isReceiver ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20" : "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20"}`}>
          {lang}
        </span>
        <button className="text-slate-600 hover:text-slate-400 transition-colors">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function ChatWindow() {
  const KiranSocket = useRef(null);
  const [KiranMessages, setKiranMessages] = useState([]);
  const [KiranConnected, setKiranConnected] = useState(false);
  const [kiranTyping, setKiranTyping] = useState(false); // ✅ new state

  const yashSocket = useRef(null);
  const [yashMessages, setyashMessages] = useState([]);
  const [yashConnected, setyashConnected] = useState(false);

  const [onlineCount, setOnlineCount] = useState(0);
  const senderEnd = useRef(null);
  const receiverEnd = useRef(null);

  useEffect(() => {
    const Kiran = createSocket();
    KiranSocket.current = Kiran;

    Kiran.on("connect", () => setKiranConnected(true));
    Kiran.on("disconnect", () => setKiranConnected(false));
    Kiran.on("onlineCount", (n) => setOnlineCount(n));

    Kiran.on("receiveMessage", (data) => {
      setKiranMessages((prev) => [...prev, { ...data, status: "sent" }]);
    });
    Kiran.on("updateMessageStatus", ({ id, status }) => {
      setKiranMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status } : m))
      );
    });

    const yash = createSocket();
    yashSocket.current = yash;

    yash.on("connect", () => setyashConnected(true));
    yash.on("disconnect", () => setyashConnected(false));

    yash.on("receiveMessage", (data) => {
      setyashMessages((prev) => [...prev, data]);
    });

    return () => {
      Kiran.disconnect();
      yash.disconnect();
    };
  }, []);

  useEffect(() => {
    senderEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [KiranMessages, kiranTyping]); // ✅ also scroll when typing indicator appears

  useEffect(() => {
    receiverEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [yashMessages]);

  const sendMessage = (text) => {
    KiranSocket.current?.emit("sendMessage", { message: text });
    KiranSocket.current?.emit("stopTyping");
  };

  const getKiranSocket = () => KiranSocket.current;

  return (
    <div className="h-screen flex flex-col" style={{ background: "var(--bg-deep)" }}>

      <div className="flex-shrink-0 px-5 py-3 flex items-center justify-between border-b border-white/[0.04]"
        style={{ background: "rgba(9,11,18,0.95)", backdropFilter: "blur(16px)" }}>
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 opacity-90"></div>
            <svg className="absolute inset-0 w-8 h-8 text-white p-1.5" viewBox="0 0 24 24" fill="none">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold font-display gradient-text tracking-wide">TranslateLive</h1>
            <p className="text-[10px] text-slate-600 font-body">Real-time Chat Translation</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {KiranMessages.length > 0 && (
            <span className="text-[11px] text-slate-500">
              {KiranMessages.length} message{KiranMessages.length !== 1 ? "s" : ""}
            </span>
          )}
          <div className="flex items-center gap-1.5" title="Kiran's connection">
            <div className={`w-2 h-2 rounded-full transition-colors ${KiranConnected ? "bg-indigo-400" : "bg-red-400"}`}
              style={KiranConnected ? { boxShadow: "0 0 6px rgba(99,102,241,0.6)" } : {}}/>
            <span className="text-[11px] text-slate-500">Kiran</span>
          </div>
          <div className="flex items-center gap-1.5" title="yash's connection">
            <div className={`w-2 h-2 rounded-full transition-colors ${yashConnected ? "bg-emerald-400" : "bg-red-400"}`}
              style={yashConnected ? { boxShadow: "0 0 6px rgba(52,211,153,0.6)" } : {}}/>
            <span className="text-[11px] text-slate-500">yash</span>
          </div>
          <span className="text-[11px] text-slate-500">{onlineCount} online</span>
          <div className="hidden sm:flex items-center gap-1.5 translation-badge px-2.5 py-1 rounded-full">
            <svg className="w-3 h-3 text-emerald-400" viewBox="0 0 24 24" fill="none">
              <path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span className="text-[10px] text-emerald-400 font-medium font-display tracking-wider">EN → తె</span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex chat-layout overflow-hidden">

        {/* ─ LEFT: Kiran (Sender) ─ */}
        <div className="w-1/2 chat-panel flex flex-col border-r border-white/[0.04]">
          <PanelHeader
            name="Kiran"
            initial="A"
            color="bg-gradient-to-br from-indigo-500 to-violet-600"
            lang="ENGLISH"
            subtitle="Sender • Composing"
            isReceiver={false}
            connected={KiranConnected}
          />

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
            style={{ background: "radial-gradient(ellipse at top left, rgba(79,70,229,0.04) 0%, transparent 60%)" }}>
            {KiranMessages.length === 0 && !kiranTyping && (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-center px-8 animate-fade-up">
                <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                  <svg className="w-7 h-7 text-indigo-400/60" viewBox="0 0 24 24" fill="none">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="text-slate-500 text-sm">Type a message below to begin</p>
                {/* <p className="text-slate-600 text-xs">Messages are translated to Telugu in real-time</p> */}
              </div>
            )}
            {KiranMessages.map((msg) => (
              <SenderMessage key={msg.id} msg={msg} />
            ))}
            {kiranTyping && <TypingIndicator />} {/* ✅ only here, driven by local state */}
            <div ref={senderEnd} />
          </div>

          <MessageInput
            sendMessage={sendMessage}
            getKiranSocket={getKiranSocket}
            onTypingChange={setKiranTyping} // ✅ passed in
          />
        </div>

        <div className="panel-divider flex-shrink-0 hidden sm:block" />

        {/* ─ RIGHT: yash (Receiver) ─ */}
        <div className="w-1/2 chat-panel flex flex-col">
          <PanelHeader
            name="yash"
            initial="R"
            color="bg-gradient-to-br from-emerald-500 to-teal-600"
            lang="TELUGU"
            subtitle="Receiver • Reading"
            isReceiver={true}
            connected={yashConnected}
          />

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
            style={{ background: "radial-gradient(ellipse at top right, rgba(16,185,129,0.04) 0%, transparent 60%)" }}>
            {yashMessages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-center px-8">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <svg className="w-7 h-7 text-emerald-400/60" viewBox="0 0 24 24" fill="none">
                    <path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                 <p className="text-slate-500 text-sm">Translated messages appear here</p>
                {/* <p className="text-slate-600 text-xs font-telugu">తెలుగులో సందేశాలు ఇక్కడ కనిపిస్తాయి</p> */}
              </div>
            )}
            {yashMessages.map((msg) => (
              <ReceiverMessage key={msg.id} msg={msg} />
            ))}
            {/* ✅ No TypingIndicator here */}
            <div ref={receiverEnd} />
          </div>

          <div className="px-4 py-3 border-t border-white/[0.04] flex items-center justify-between"
            style={{ background: "rgba(10,12,20,0.8)" }}>
            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-emerald-500/60" viewBox="0 0 24 24" fill="none">
                <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2"/>
              </svg>
              <span className="text-[11px] text-slate-600">Auto-translation via MyMemory API</span>
            </div>
            <span className="text-[11px] text-slate-600 font-telugu">🌐 తెలుగు</span>
          </div>
        </div>

      </div>
    </div>
  );
}