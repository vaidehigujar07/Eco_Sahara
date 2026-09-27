import React, { useState } from 'react';
import { useEco } from '../../context/EcoContext';
import { generateEcoGeniusResponse, ChatMessage } from '../../services/ecoGeniusAiService';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Sparkles, X, Send, Bot, User, ShieldCheck } from 'lucide-react';

export interface EcoGeniusChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EcoGeniusChatbot: React.FC<EcoGeniusChatbotProps> = ({ isOpen, onClose }) => {
  const { user, summary } = useEco();

  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg_welcome',
      sender: 'ecogenius',
      text: `Hello ${user.name}! I am EcoGenius FAQ's, your personal climate & environmental assistant. Ask me anything about your carbon footprint, Pune Metro routes, AC thermostat savings, or climate science!`,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      citedFacts: [
        { label: 'Your Daily Footprint', value: `${summary.todayKg} kg CO₂e` },
        { label: 'Active Streak', value: `${user.consistencyStreakDays} Days` },
      ],
    },
  ]);

  if (!isOpen) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputQuery.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text: inputQuery.trim(),
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    };

    const aiMsg = generateEcoGeniusResponse(inputQuery.trim(), user, summary);

    setMessages(prev => [...prev, userMsg, aiMsg]);
    setInputQuery('');
  };

  const samplePrompts = [
    'Why is Pune Metro greener than driving?',
    'How is my carbon receipt calculated?',
    'What should I improve first?',
    'How does AC thermostat at 24°C save CO₂e?',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="fixed inset-0 bg-charcoal-900/60 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-lg bg-sand-50 border-l border-sand-300 shadow-floating flex flex-col justify-between">
          {/* Header */}
          <div className="p-5 bg-sand-100 border-b border-sand-300 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-forest-700 text-sand-50 rounded-2xl">
                <Bot className="w-5 h-5 text-sage-200" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-charcoal-900 leading-none">EcoGenius FAQ's</h3>
                <span className="text-[10px] uppercase font-bold text-forest-700 tracking-wider">
                  Environmental & Climate Assistant
                </span>
              </div>
            </div>
            <button onClick={onClose} className="p-2 text-charcoal-400 hover:text-charcoal-800 rounded-xl" aria-label="Close chatbot">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages Log */}
          <div className="p-5 overflow-y-auto flex-1 space-y-4 font-sans text-xs">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ecogenius' && (
                  <div className="w-8 h-8 rounded-full bg-forest-700 text-sand-50 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-sage-200" />
                  </div>
                )}

                <div className={`max-w-[80%] space-y-2 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                  <div
                    className={`p-4 rounded-2xl leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-forest-700 text-sand-50 rounded-tr-none'
                        : 'bg-white border border-sand-300 text-charcoal-800 shadow-subtle rounded-tl-none'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {msg.citedFacts && msg.citedFacts.length > 0 && (
                      <div className="mt-3 pt-2 border-t border-sand-200 space-y-1 text-[11px] text-charcoal-700">
                        <span className="font-bold text-forest-800 block uppercase text-[9px] tracking-wider">
                          Fact Citation:
                        </span>
                        {msg.citedFacts.map((fact, idx) => (
                          <div key={idx} className="flex justify-between">
                            <span>{fact.label}:</span>
                            <strong className="text-forest-900">{fact.value}</strong>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-charcoal-400 block px-1">{msg.timestamp}</span>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-sand-300 text-charcoal-800 flex items-center justify-center shrink-0 font-bold">
                    {user.avatarSymbol || '👤'}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick Prompts & Input Bar */}
          <div className="p-4 bg-sand-100 border-t border-sand-300 space-y-3">
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {samplePrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setInputQuery(prompt);
                  }}
                  className="px-2.5 py-1 bg-white hover:bg-sand-200 border border-sand-300 rounded-xl text-[11px] font-medium text-charcoal-700 shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form onSubmit={handleSend} className="flex items-center gap-2">
              <input
                type="text"
                value={inputQuery}
                onChange={e => setInputQuery(e.target.value)}
                placeholder="Ask EcoGenius FAQ's any climate query..."
                className="flex-1 px-4 py-2.5 bg-white border border-sand-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-forest-600 text-charcoal-900"
              />
              <Button type="submit" variant="primary" size="sm" icon={<Send className="w-4 h-4 text-sage-200" />}>
                Send
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
