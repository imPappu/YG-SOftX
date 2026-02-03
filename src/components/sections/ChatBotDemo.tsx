"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { Button } from "../ui/Button";

interface Message {
  id: string;
  role: "user" | "bot";
  content: string;
}

export const ChatBotDemo = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "bot", content: "Hello! I'm SoftX AI. How can I assist you with your digital transformation today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: input }),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: data.reply || "I'm processing that. One moment..."
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [...prev, { id: "error", role: "bot", content: "Connection lost. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <section className="py-24 bg-background/50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-space-grotesk flex items-center justify-center gap-3">
            <Sparkles className="text-accent" />
            AI Experience Lab
          </h2>
          <p className="text-foreground/60 mt-2">Test drive our custom LLM integration</p>
        </div>

        <div className="glass-morphic rounded-2xl flex flex-col h-[500px] overflow-hidden border-primary/20">
          {/* Chat Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <Bot className="text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-sm">SoftX Assistant</h3>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[10px] text-green-500 uppercase tracking-wider font-bold">Online</span>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: msg.role === "user" ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex items-start gap-2 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === "user" ? "bg-accent/20" : "bg-primary/20"}`}>
                    {msg.role === "user" ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm ${msg.role === "user" ? "bg-accent/10 rounded-tr-none" : "bg-white/5 rounded-tl-none border border-white/5"}`}>
                    {msg.content}
                  </div>
                </div>
              </motion.div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-4 rounded-2xl rounded-tl-none border border-white/5 flex gap-1">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-200" />
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white/5 border-t border-white/10">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about our services..."
                className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 outline-none focus:border-accent transition-colors text-sm"
              />
              <Button size="sm" variant="primary" onClick={handleSend} disabled={isTyping}>
                <Send size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
