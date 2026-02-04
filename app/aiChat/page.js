'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, User, Loader2, Zap, RotateCcw, 
  Sparkles, ChefHat, Info, Camera, 
  Activity, Thermometer, Droplets, Cpu
} from 'lucide-react';
import { GoogleGenerativeAI } from "@google/generative-ai";

const FullPageChat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  const API_KEY = "AIzaSyBT_tk8ojC9lOql4EU8SUcg5E89NI5eWd8"; 
  const genAI = new GoogleGenerativeAI(API_KEY);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, loading]);

  const handleSend = async (overrideInput) => {
    const textToSend = overrideInput || input;
    if (!textToSend.trim() || loading) return;

    const userMessage = { role: 'user', content: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash",
        systemInstruction: `You are Fork, the conversational heart of the Fork_IIIT Smart Fridge. 
        Context: You use RecipeDB, FlavorDB, and Vision Modules. 
        Personality: Human, warm, culinary-expert. 
        Goal: Zero waste through intelligent cooking suggestions.`
      });

      const chat = model.startChat({
        history: messages.map(m => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.content }],
        })),
      });

      const result = await chat.sendMessageStream(textToSend);
      let assistantMessage = { role: 'assistant', content: '' };
      setMessages((prev) => [...prev, assistantMessage]);

      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        assistantMessage.content += chunkText;
        setMessages((prev) => [...prev.slice(0, -1), { ...assistantMessage }]);
      }
    } catch (error) {
      setMessages((prev) => [...prev, { role: 'assistant', content: "My sensors are a bit foggy! Could you try that again?" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-paper bg-square-grid flex flex-col border-t-4 border-black font-sans">
      


      {/* CHAT CONTAINER: Centered and Spacious */}
      <section className="flex-1 flex flex-col max-w-5xl mx-auto w-full relative">
        
        {/* HEADER */}
        <header className="px-8 py-8 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 bg-[#2f5d4a] border-2 border-black rounded-2xl flex items-center justify-center shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <ChefHat className="text-white" size={30} />
            </div>
            <div>
              <h1 className="font-display text-4xl uppercase tracking-tighter text-black leading-none">Fork <span className="italic text-[#2f5d4a]">Assistant</span></h1>
              <p className="text-sm font-medium text-gray-500 mt-1">Ready to transform your inventory into flavor.</p>
            </div>
          </div>
          <button onClick={() => setMessages([])} className="p-3 border-2 border-black bg-white hover:bg-red-50 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none translate-y-[-2px] transition-all">
             <RotateCcw size={22} />
          </button>
        </header>

        {/* MESSAGES FLOW */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-8 py-4 space-y-10 custom-scrollbar">
          <AnimatePresence>
            {messages.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full flex flex-col items-center justify-center space-y-8 py-20">
                 <div className="bg-white border-4 border-black p-10 shadow-[14px_14px_0px_0px_rgba(47,93,74,1)] text-center max-w-xl">
                    <Sparkles size={48} className="mx-auto mb-6 text-yellow-400" />
                    <h2 className="text-3xl font-display uppercase mb-4 tracking-tighter">Kitchen Comms Established</h2>
                    <p className="text-base font-medium text-gray-700 mb-8 font-mono leading-relaxed italic">"I've analyzed the visual freshness of your greens. Most of them have about 3 days left. Should we cook something tonight?"</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {["Find recipes for Spinach", "Freshness Analysis", "Pair with Mushrooms", "Zero-Waste Dinner"].map(s => (
                        <button key={s} onClick={() => handleSend(s)} className="text-[11px] font-black uppercase p-4 border-2 border-black bg-paper hover:bg-[#ead9ad] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
                          {s}
                        </button>
                      ))}
                    </div>
                 </div>
              </motion.div>
            ) : (
              messages.map((msg, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`flex gap-6 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                      <div className={`w-12 h-12 border-2 border-black rounded-full flex items-center justify-center shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${msg.role === 'user' ? 'bg-[#ead9ad]' : 'bg-[#2f5d4a]'}`}>
                        {msg.role === 'user' ? <User size={22} /> : <Zap size={22} className="text-white" />}
                      </div>
                      <div className={`p-8 border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] ${msg.role === 'user' ? 'bg-white' : 'bg-[#cfdedd]'}`}>
                        <p className="text-base md:text-lg font-medium leading-relaxed tracking-tight">{msg.content}</p>
                      </div>
                   </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>

          {loading && (
            <div className="flex justify-start px-18">
              <div className="bg-black text-white px-6 py-3 border-2 border-black text-xs font-black uppercase flex items-center gap-3">
                <Loader2 size={16} className="animate-spin" /> Cross-referencing RecipeDB...
              </div>
            </div>
          )}
        </div>

        {/* FULL WIDTH COMMAND INPUT */}
        <div className="p-10 sticky bottom-0 bg-paper/80 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto flex items-center gap-4 bg-white border-4 border-black p-4 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] focus-within:shadow-[14px_14px_0px_0px_rgba(47,93,74,1)] transition-all">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="SAY SOMETHING DELICIOUS..."
              className="flex-1 bg-transparent border-none px-4 py-4 text-lg font-black uppercase tracking-tighter focus:ring-0 outline-none text-black placeholder:text-gray-300"
            />
            <button onClick={() => handleSend()} disabled={loading} className="px-10 py-5 bg-[#2f5d4a] text-white border-2 border-black font-black uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
               {loading ? "..." : "Send"}
            </button>
          </div>
          <p className="text-center mt-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">
             Fork_IIIT Operational Mode: Full Command
          </p>
        </div>
      </section>
    </main>
  );
};

export default FullPageChat;