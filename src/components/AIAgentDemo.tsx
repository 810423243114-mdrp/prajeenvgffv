import { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Bot, User, CornerDownLeft, Terminal, ShieldAlert, Cpu, Heart } from "lucide-react";
import { ChatMessage } from "../types";

export default function AIAgentDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Hello! I am Prajeen's AI representative and career oracle. I am trained on his education at Dhanalakshmi Srinivasan Engineering College, his certified credentials from Google and NPTEL, and technical developments like Hestia. Ask me about his tech stacks, certifications, availability, or speed-cubing, and I will share all the details!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Suggested prompt chips to encourage action
  const quickPrompts = [
    { label: "Summarize B.Tech credentials", text: "Please summarize Prajeen's B.Tech education, CGPA, and college details." },
    { label: "Explain Hestia ML project", text: "Can you explain his Hestia House Price Prediction model details and accomplishments?" },
    { label: "List AI/ML & Cloud Certifications", text: "What official certifications and virtual internship milestones does he have?" },
    { label: "Reveal non-technical hobbies", text: "What does Prajeen enjoy in his free time? Explain his interest in Rubik's cube." }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      // Map previous chat logs for the context parameter
      const contextArray = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/agent/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: contextArray }),
      });

      const data = await res.json();
      
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.response || "I apologize, our connection is resetting. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("AI Communication error:", err);
      // Construct fallback offline message
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "assistant",
        content: "I am responding in localized preview mode since the live port could not connect. Prajeen achieved a CGPA of 7.0 in college, is NPTEL Cloud Computing certified, earned Google AI/ML credits, and has a 95% accuracy predict model utilizing XGBoost.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <section className="bg-slate-950 py-16 sm:py-24 border-b border-slate-900 relative">
      {/* Background ambient lighting */}
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="mb-12 text-center md:text-left">
          <div className="text-xs font-mono tracking-widest text-sky-400 uppercase">
            03 / Direct Interactive Lab
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
            Prajeen's Conversational Oracle
          </h2>
          <p className="text-slate-400 max-w-xl text-xs sm:text-sm mt-3 mx-auto md:mx-0">
            Audit his credentials instantly in natural language. Type a query below or select a targeted topic cluster to initiate research.
          </p>
        </div>

        {/* Chat Playground Layout */}
        <div className="mx-auto max-w-4xl border border-slate-800 bg-slate-900/10 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[520px]">
          
          {/* Terminal Console Header */}
          <div className="bg-slate-950 border-b border-slate-850 px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-sky-500/10 border border-sky-500/20 text-sky-400">
                <Terminal className="h-3.5 w-3.5" />
              </div>
              <div>
                <span className="text-xs font-bold text-white font-mono">prajeen-agent-service v1.4</span>
                <span className="ml-2 text-[10px] text-emerald-400 font-mono py-0.5 px-2 bg-emerald-950/40 rounded border border-emerald-900/30">ONLINE</span>
              </div>
            </div>
            <div className="flex gap-1.5">
              <div className="h-2 w-2 rounded-full bg-slate-800" />
              <div className="h-2 w-2 rounded-full bg-slate-800" />
              <div className="h-2 w-2 rounded-full bg-slate-800" />
            </div>
          </div>

          {/* Quick Suggestions Shelf */}
          <div className="bg-slate-900/40 border-b border-slate-850 p-3 flex flex-wrap gap-2 items-center">
            <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500 mr-1 hidden sm:inline">Suggested Inquiries:</span>
            {quickPrompts.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip.text)}
                className="text-[10px] font-mono bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-300 hover:text-white px-2.5 py-1 rounded-full transition-all cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Message Sandbox */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-950/50">
            {messages.map((message) => {
              const isAssistant = message.role === "assistant";
              return (
                <div
                  key={message.id}
                  className={`flex gap-3.5 text-xs sm:text-sm ${
                    isAssistant ? "justify-start" : "justify-end"
                  }`}
                >
                  {/* Icon Block for Assistant */}
                  {isAssistant && (
                    <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400">
                      <Bot className="h-4 w-4" />
                    </div>
                  )}

                  <div className="max-w-[85%] sm:max-w-[70%] space-y-1">
                    {/* Chat Bubble Canvas */}
                    <div
                      className={`px-4 py-3 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                        isAssistant
                          ? "bg-slate-900/50 text-slate-100 border border-slate-850 rounded-tl-sm text-left"
                          : "bg-sky-500 text-slate-950 font-medium rounded-tr-sm text-left"
                      }`}
                    >
                      {message.content}
                    </div>
                    {/* Time footer */}
                    <div className={`text-[9px] font-mono text-slate-500 px-1 ${
                      isAssistant ? "text-left" : "text-right"
                    }`}>
                      {message.timestamp}
                    </div>
                  </div>

                  {/* Icon Block for User */}
                  {!isAssistant && (
                    <div className="flex h-8 w-8 shrink-0 select-none items-center justify-center rounded-xl bg-sky-400 text-slate-950 font-bold">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Glowing Typing/Computation Indicator */}
            {isTyping && (
              <div className="flex gap-3.5 justify-start text-xs">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-slate-900/50 text-slate-400 border border-slate-850 rounded-tl-sm flex items-center gap-1.5 shadow">
                  <span className="text-[11px] font-mono tracking-wider">Oracle computing query residuals</span>
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 bg-sky-400 rounded-full animate-bounce delay-100" />
                    <span className="h-1.5 w-1.5 bg-sky-400 rounded-full animate-bounce delay-200" />
                    <span className="h-1.5 w-1.5 bg-sky-400 rounded-full animate-bounce delay-300" />
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Interactive Form Trigger */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(input);
            }}
            className="bg-slate-950 border-t border-slate-850 p-3 sm:p-4 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me something about Prajeen's academic B.Tech, Google Internship, or skills..."
              className="flex-1 bg-slate-900 text-slate-200 placeholder-slate-550 text-xs sm:text-sm rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-sky-500 border border-slate-800"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="flex items-center justify-center h-10 w-10 sm:w-auto sm:px-4 rounded-xl bg-sky-500 text-slate-950 font-bold hover:bg-sky-400 transition-colors disabled:opacity-40 disabled:hover:bg-sky-500 cursor-pointer"
            >
              <Send className="h-4 w-4 sm:hidden" />
              <span className="hidden sm:inline-flex items-center gap-1 px-1 font-mono text-xs uppercase tracking-wide">
                Execute
                <CornerDownLeft className="h-3.5 w-3.5 text-slate-800 ml-0.5" />
              </span>
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
