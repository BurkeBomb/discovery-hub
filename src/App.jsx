import React, { useState, useEffect } from 'react';
import { Book, Heart, Leaf, Brain, Trash2, ExternalLink, Plus, X } from 'lucide-react';

const QUIZZES = [
  { id: 1, title: "16 Personalities", category: "Personality", url: "https://www.16personalities.com/", desc: "Detailed MBTI-style profile for deep self-insight.", icon: Brain },
  { id: 2, title: "Erotic Blueprints", category: "Intimacy", url: "https://pureromance.com/blogs/buzz-blog/quiz-whats-your-sexual-blueprint", desc: "Discover your primary pleasure language.", icon: Heart },
  { id: 3, title: "Enchanted Earth", category: "Nature", url: "https://www.luminous-spaces.com/what-is-your-enchanted-earth-archetype/", desc: "Your spiritual and emotional connection to the wild.", icon: Leaf },
  { id: 4, title: "Soldier, Poet, King", category: "Nature", url: "https://uquiz.com/quiz/MYLbZ3/are-you-a-soldier-a-poet-or-a-king", desc: "A poetic archetype discovery inspired by folk music.", icon: Book },
  { id: 5, title: "5 Love Languages", category: "Intimacy", url: "https://5lovelanguages.com/quizzes", desc: "How you best receive and express love.", icon: Heart },
  { id: 6, title: "The Enneagram", category: "Personality", url: "https://enneagramuniverse.com/", desc: "Identify your core motivations and fears.", icon: Brain },
  { id: 7, title: "Chronotype Quiz", category: "Personality", url: "https://thesleepdoctor.com/sleep-quizzes/chronotype-quiz/", desc: "Are you a Lion, Wolf, Bear, or Dolphin?", icon: Leaf }
];

const POEMS = [
  { text: "Nature is a haunted house—but Art—is a house that tries to be haunted.", author: "Emily Dickinson" },
  { text: "The world is full of magic things, patiently waiting for our senses to grow sharper.", author: "W.B. Yeats" },
  { text: "Hope is the thing with feathers that perches in the soul.", author: "Emily Dickinson" }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('quizzes');
  const [filter, setFilter] = useState('All');
  const [results, setResults] = useState([]);
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '', date: new Date().toLocaleDateString() });
  const [dailyPoem] = useState(POEMS[Math.floor(Math.random() * POEMS.length)]);

  useEffect(() => {
    const savedResults = localStorage.getItem('discovery_results');
    if (savedResults) setResults(JSON.parse(savedResults));
  }, []);

  useEffect(() => {
    localStorage.setItem('discovery_results', JSON.stringify(results));
  }, [results]);

  const addNote = () => {
    if (!newNote.title || !newNote.content) return;
    setResults([newNote, ...results]);
    setNewNote({ title: '', content: '', date: new Date().toLocaleDateString() });
    setIsNoteModalOpen(false);
  };

  const deleteNote = (index) => {
    const updated = results.filter((_, i) => i !== index);
    setResults(updated);
  };

  return (
    <div className="min-h-screen bg-black font-sans text-slate-100 selection:bg-teal-500/30 overflow-x-hidden">
      {/* 3D Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-900/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-800/10 blur-[150px] rounded-full" />
      </div>

      {/* Header */}
      <header className="bg-black/80 border-b border-teal-500/20 p-8 text-center sticky top-0 z-50 backdrop-blur-xl shadow-2xl">
        <h1 className="text-4xl md:text-5xl font-serif font-black tracking-tighter bg-gradient-to-b from-teal-200 via-teal-400 to-teal-700 bg-clip-text text-transparent">
          Self-Discovery Hub
        </h1>
        <div className="mt-6 max-w-lg mx-auto border border-teal-500/20 bg-gradient-to-br from-teal-950/20 to-black p-4 rounded-2xl">
          <p className="italic text-sm text-teal-100/60 font-light leading-relaxed">"{dailyPoem.text}"</p>
          <p className="text-[10px] uppercase tracking-[0.3em] mt-2 text-teal-400 font-black">— {dailyPoem.author}</p>
        </div>
      </header>

      {/* Navigation */}
      <div className="flex justify-center bg-black py-6 relative z-10">
        <div className="flex p-1.5 bg-zinc-900/50 rounded-2xl border border-white/10 shadow-xl">
          <button 
            onClick={() => setActiveTab('quizzes')}
            className={`px-10 py-3 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 transform ${activeTab === 'quizzes' ? 'bg-gradient-to-b from-teal-400 to-teal-600 text-black scale-105 shadow-lg' : 'text-teal-800 hover:text-teal-400'}`}
          >
            Explore
          </button>
          <button 
            onClick={() => setActiveTab('results')}
            className={`px-10 py-3 rounded-xl font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 transform ${activeTab === 'results' ? 'bg-gradient-to-b from-teal-400 to-teal-600 text-black scale-105 shadow-lg' : 'text-teal-800 hover:text-teal-400'}`}
          >
            Journal ({results.length})
          </button>
        </div>
      </div>

      <main className="max-w-4xl mx-auto p-6 pb-32 relative z-10">
        {activeTab === 'quizzes' ? (
          <>
            <div className="flex flex-wrap gap-3 mb-16 justify-center">
              {['All', 'Personality', 'Intimacy', 'Nature'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-300 border ${filter === cat ? 'bg-teal-500 text-black border-teal-400 shadow-xl scale-110' : 'bg-black text-teal-900 border-teal-900/50 hover:border-teal-500 hover:text-teal-400'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8" style={{ perspective: '1000px' }}>
              {QUIZZES.filter(q => filter === 'All' || q.category === filter).map(quiz => (
                <div key={quiz.id} className="group relative bg-gradient-to-br from-zinc-900 to-black p-8 rounded-[2.5rem] border border-white/5 hover:border-teal-500/50 transition-all duration-500 shadow-2xl hover:-translate-y-3 hover:shadow-teal-500/10">
                  <div className="flex justify-between items-start mb-10">
                    <div className="p-4 bg-teal-500/5 rounded-3xl text-teal-400 border border-teal-500/20 group-hover:bg-teal-500 group-hover:text-black transition-all">
                      <quiz.icon size={32} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-teal-500/40 bg-black/50 px-4 py-1.5 rounded-full border border-teal-900/50">
                      {quiz.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{quiz.title}</h3>
                  <p className="text-slate-500 text-sm mb-12 leading-relaxed font-light">{quiz.desc}</p>
                  <a 
                    href={quiz.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-black border border-teal-500/30 hover:border-teal-400 text-teal-400 hover:text-white text-[10px] font-black uppercase tracking-[0.2em] transition-all"
                  >
                    Enter Experience <ExternalLink size={14} strokeWidth={3} />
                  </a>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="space-y-10">
            <div className="flex justify-between items-end mb-4 px-2">
              <div>
                <h2 className="text-4xl font-serif font-black text-white tracking-tighter">Journal</h2>
                <div className="h-1 w-12 bg-teal-500 mt-2 rounded-full shadow-lg" />
              </div>
              <button 
                onClick={() => setIsNoteModalOpen(true)}
                className="group p-5 bg-teal-500 text-black rounded-3xl hover:shadow-xl hover:scale-110 active:scale-90 transition-all"
              >
                <Plus size={28} strokeWidth={4} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {results.length === 0 ? (
                <div className="text-center py-32 rounded-[3.5rem] border border-teal-900/20 bg-zinc-950 shadow-inner col-span-full">
                   <p className="text-teal-900 text-[10px] font-black uppercase tracking-[0.4em]">Subconscious Void</p>
                </div>
              ) : (
                results.map((item, index) => (
                  <div key={index} className="bg-gradient-to-b from-zinc-900 to-black p-8 rounded-[2.5rem] border border-white/5 relative group hover:border-teal-500/40 transition-all shadow-2xl overflow-hidden">
                    <button onClick={() => deleteNote(index)} className="absolute top-6 right-6 text-teal-900 hover:text-red-500 transition-colors p-2 z-10">
                      <Trash2 size={20} />
                    </button>
                    <span className="text-[10px] font-black text-teal-700 uppercase tracking-widest block mb-4">{item.date}</span>
                    <h4 className="text-2xl font-bold text-white mb-6 pr-8">{item.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap font-light pl-4 border-l-2 border-teal-500/50 italic opacity-90">
                      {item.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modal */}
      {isNoteModalOpen && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6 z-[100]">
          <div className="bg-[#0a0a0a] w-full max-w-lg rounded-[3rem] p-10 border border-teal-900/40 shadow-2xl">
            <div className="flex justify-between items-center mb-12">
              <h3 className="text-3xl font-serif font-black text-white tracking-tight">Log Insight</h3>
              <button onClick={() => setIsNoteModalOpen(false)} className="text-teal-900 hover:text-teal-400 p-2 transition-transform hover:rotate-90">
                <X size={32}/>
              </button>
            </div>
            <div className="space-y-10">
              <input 
                className="w-full p-5 bg-black border border-teal-900/50 rounded-2xl text-white outline-none focus:border-teal-500 transition-all" 
                placeholder="Discovery Subject" 
                value={newNote.title} 
                onChange={e => setNewNote({...newNote, title: e.target.value})} 
              />
              <textarea 
                className="w-full p-5 bg-black border border-teal-900/50 rounded-2xl h-52 text-white outline-none focus:border-teal-500 resize-none transition-all" 
                placeholder="Neural Data" 
                value={newNote.content} 
                onChange={e => setNewNote({...newNote, content: e.target.value})}
              ></textarea>
              <button 
                onClick={addNote} 
                className="w-full py-6 bg-gradient-to-b from-teal-400 to-teal-700 text-black rounded-[2rem] font-black uppercase tracking-[0.4em] shadow-xl hover:shadow-teal-500/20 active:scale-95 transition-all"
              >
                Commit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}