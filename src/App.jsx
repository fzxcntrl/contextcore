import { useState, useEffect } from 'react';
import { Plus, Leaf, Clock, AlertCircle, RefreshCw, Box, User, TrendingUp, CreditCard, ChevronRight, X, Stethoscope, ActivitySquare, HeartPulse, Users, Microscope } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { scenarios, seedMemories, getMemoryStatus, calculateScore, generateDecision, generateId } from './data/seed';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const typeIcons = {
  quality: AlertCircle,
  logistics: Box,
  payment: CreditCard,
  relationship: User,
  behavioral: TrendingUp,
  allergy: AlertCircle,
  diagnosis: Stethoscope,
  event: ActivitySquare,
  lifestyle: HeartPulse,
  'family-history': Users,
  'lab-result': Microscope,
};

const statusColors = {
  fresh: 'bg-[var(--color-status-fresh)] text-[var(--color-forest)]',
  stale: 'bg-[var(--color-status-stale)] text-[var(--color-forest)]',
  archived: 'bg-[var(--color-status-archived)] text-white',
};

const statusBorders = {
  fresh: 'border-l-[var(--color-status-fresh)]',
  stale: 'border-l-[var(--color-status-stale)]',
  archived: 'border-l-[var(--color-status-archived)]',
};

const MemoryBadge = ({ type, status }) => {
  const Icon = typeIcons[type] || Box;
  return (
    <div className="flex gap-2 items-center">
      <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-[var(--color-border-subtle)] text-[var(--color-cream)]">
        <Icon size={12} />
        <span className="capitalize">{type}</span>
      </span>
      <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", statusColors[status])}>
        <span className="capitalize">{status}</span>
      </span>
    </div>
  );
};

const MemoryCard = ({ memory, scoreData, onClick }) => {
  const status = getMemoryStatus(memory);
  const dateStr = new Date(memory.timestamp).toLocaleDateString(undefined, { year: 'numeric', month: 'short' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      onClick={onClick}
      className={cn(
        "bg-[var(--color-card)] p-4 rounded-lg cursor-pointer border-l-4 transition-warm box-shadow-glow",
        "hover:shadow-lg border-[var(--color-border-subtle)]",
        statusBorders[status]
      )}
    >
      <div className="flex justify-between items-start mb-3">
        <MemoryBadge type={memory.type} status={status} />
        <div className="flex items-center gap-1 text-[var(--color-tan)] text-xs">
          <Clock size={12} />
          {memory.isEvergreen ? 'Evergreen' : dateStr}
        </div>
      </div>
      
      <p className="text-[var(--color-cream)] text-sm mb-4 leading-relaxed font-sans">{memory.content}</p>
      
      {scoreData && (
        <div className="mt-4 pt-3 border-t border-[var(--color-border-subtle)]">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-[var(--color-tan)]">Relevance Score</span>
            <span className="text-sm font-semibold text-[var(--color-sage)]">{scoreData.total}</span>
          </div>
          <div className="flex w-full h-1.5 rounded-full overflow-hidden bg-[var(--color-forest)]">
            <div className="bg-[var(--color-sage)]" style={{ width: `${scoreData.recencyRaw * 40}%` }} title="Recency"></div>
            <div className="bg-[var(--color-status-stale)]" style={{ width: `${scoreData.relationalRaw * 40}%` }} title="Relational Weight"></div>
            <div className="bg-[var(--color-cream)]" style={{ width: `${scoreData.semanticRaw * 20}%` }} title="Semantic Match"></div>
          </div>
          <div className="flex gap-3 mt-1.5 text-[10px] text-[var(--color-tan)]">
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-sage)]"></div> Recency ({scoreData.recency})</span>
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-status-stale)]"></div> Relational ({scoreData.relational})</span>
            <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-[var(--color-cream)]"></div> Semantic ({scoreData.semantic})</span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default function App() {
  const [memories, setMemories] = useState(seedMemories);
  const [activeScenario, setActiveScenario] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [retrievedMemories, setRetrievedMemories] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleScenarioClick = (scenario) => {
    if (activeScenario?.id === scenario.id) return;
    setActiveScenario(scenario);
    setIsScanning(true);
    setRetrievedMemories([]);

    setTimeout(() => {
      const scenarioMemories = memories.filter(m => m.entity === scenario.entity);
      
      const ranked = scenarioMemories.map(m => {
        return {
          memory: m,
          score: calculateScore(m, scenario.tags)
        };
      }).sort((a, b) => parseFloat(b.score.total) - parseFloat(a.score.total)).slice(0, 4);

      setRetrievedMemories(ranked);
      setIsScanning(false);
    }, 400); // slightly longer for visual effect
  };

  const handleAddMemory = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newMemory = {
      id: generateId(),
      type: formData.get('type'),
      entity: formData.get('entity'),
      content: formData.get('content'),
      timestamp: new Date().toISOString(),
      weight: parseFloat(formData.get('weight')),
      tags: formData.get('tags').split(',').map(t => t.trim()).filter(Boolean),
      isEvergreen: formData.get('isEvergreen') === 'on'
    };

    setMemories([newMemory, ...memories]);
    setIsModalOpen(false);

    // Re-run scenario if the entity matches
    if (activeScenario && activeScenario.entity === newMemory.entity) {
      handleScenarioClick(activeScenario);
    }
  };

  const decision = activeScenario && !isScanning 
    ? generateDecision(activeScenario, retrievedMemories.map(rm => rm.memory))
    : null;

  return (
    <div className="min-h-screen p-6 md:p-8 max-w-7xl mx-auto flex flex-col font-sans">
      <header className="flex justify-between items-center mb-8 border-b border-[var(--color-border-subtle)] pb-6">
        <div>
          <h1 className="text-3xl font-serif text-[var(--color-cream)] mb-2 flex items-center gap-3 text-shadow-glow">
            <Leaf className="text-[var(--color-sage)]" />
            Context & Memory Engine
          </h1>
          <p className="text-[var(--color-tan)] italic">Intelligent state retrieval for autonomous agents.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[var(--color-sage)] text-[var(--color-forest)] px-4 py-2 rounded-full font-medium transition-warm hover:opacity-90 shadow-[0_0_15px_rgba(124,169,130,0.2)]"
        >
          <Plus size={18} /> Add Memory
        </button>
      </header>

      <div className="mb-8">
        <h2 className="text-xl font-serif text-[var(--color-cream)] mb-1">Active Scenarios</h2>
        <p className="text-[var(--color-tan)] text-sm mb-4">Click a scenario card below to trigger the AI agent and retrieve relevant context.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {scenarios.map(scenario => {
            const isPatient = scenario.id === 'scenario-3';
            const activeBorder = isPatient ? 'border-[#8B3A3A]' : 'border-[var(--color-sage)]';
            const hoverBorder = isPatient ? 'hover:border-[#8B3A3A]' : 'hover:border-[var(--color-sage)]';
            const shadowClass = isPatient ? 'shadow-[0_0_20px_rgba(139,58,58,0.15)]' : 'shadow-[0_0_20px_rgba(124,169,130,0.1)]';
            const iconColor = isPatient ? 'text-[#8B3A3A]' : 'text-[var(--color-sage)]';

            return (
            <div 
              key={scenario.id}
              onClick={() => handleScenarioClick(scenario)}
              className={cn(
                "p-5 rounded-lg border transition-warm cursor-pointer flex flex-col justify-between",
                activeScenario?.id === scenario.id 
                  ? `bg-[var(--color-card)] ${activeBorder} ${shadowClass}` 
                  : `bg-[var(--color-surface)] border-[var(--color-border-subtle)] ${hoverBorder}`
              )}
            >
              <div>
                <h3 className="font-serif text-lg text-[var(--color-cream)] mb-2 flex items-center gap-2">
                  {isPatient && <span>🏥</span>}
                  {scenario.title}
                </h3>
                <p className="text-[var(--color-tan)] text-sm mb-4">{scenario.description}</p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs font-medium text-[var(--color-sage)] px-2 py-1 bg-[var(--color-forest)] rounded">
                  Entity: {scenario.entity}
                </span>
                <ChevronRight size={16} className={activeScenario?.id === scenario.id ? iconColor : "text-[var(--color-tan)]"} />
              </div>
            </div>
          )})}
        </div>
      </div>

      <div className="grid md:grid-cols-12 gap-8 flex-1">
        {/* Left Column: All Memories (Store) */}
        <div className="md:col-span-5 flex flex-col">
          <h2 className="text-xl font-serif text-[var(--color-cream)] mb-4 border-b border-[var(--color-border-subtle)] pb-2 flex items-center gap-2">
            <Box size={18} className="text-[var(--color-tan)]" /> Memory Store
          </h2>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4 max-h-[600px] custom-scrollbar">
            <AnimatePresence>
              {memories.map(memory => (
                <MemoryCard key={memory.id} memory={memory} />
              ))}
            </AnimatePresence>
            {memories.length === 0 && (
              <div className="text-center py-12 flex flex-col items-center justify-center text-[var(--color-tan)] opacity-70">
                <Leaf size={32} className="mb-3 opacity-50" />
                <p className="italic">The memory store is empty.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Active Scenario & Retrieval */}
        <div className="md:col-span-7 flex flex-col">
          <h2 className="text-xl font-serif text-[var(--color-cream)] mb-4 border-b border-[var(--color-border-subtle)] pb-2 flex items-center gap-2">
            <RefreshCw size={18} className="text-[var(--color-sage)]" /> Context Retrieval
          </h2>
          
          <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border-subtle)] flex-1 p-6 relative flex flex-col">
            {!activeScenario ? (
              <div className="flex-1 flex flex-col items-center justify-center text-[var(--color-tan)] opacity-70">
                <Leaf size={48} className="mb-4 opacity-30" />
                <p className="italic font-serif text-lg">Select a scenario to trigger context retrieval.</p>
              </div>
            ) : (
              <div className="flex flex-col h-full">
                <div className="mb-6 pb-4 border-b border-[var(--color-border-subtle)]">
                  <h3 className="font-serif text-xl text-[var(--color-sage)] mb-1">Processing: {activeScenario.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {activeScenario.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 rounded bg-[var(--color-forest)] text-[var(--color-tan)] border border-[var(--color-border-subtle)]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto mb-6 pr-2 space-y-4 custom-scrollbar relative min-h-[300px]">
                  <AnimatePresence mode="wait">
                    {isScanning ? (
                      <motion.div 
                        key="scanning"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col items-center justify-center text-[var(--color-sage)]"
                      >
                        <RefreshCw size={32} className="animate-spin mb-4" />
                        <p className="font-serif italic animate-pulse">Scanning memory store...</p>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="results"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-4"
                      >
                        {retrievedMemories.length > 0 ? (
                          retrievedMemories.map((rm, idx) => (
                            <motion.div 
                              key={rm.memory.id}
                              initial={{ opacity: 0, x: 20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.1 }}
                            >
                              <MemoryCard memory={rm.memory} scoreData={rm.score} />
                            </motion.div>
                          ))
                        ) : (
                          <div className="text-center py-8 text-[var(--color-tan)] italic">
                            No relevant context found.
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Decision Support Panel */}
                <AnimatePresence>
                  {!isScanning && decision && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-auto bg-[var(--color-panel-bg)] rounded-lg p-5 border border-[var(--color-sage)] shadow-[0_0_20px_rgba(124,169,130,0.15)]"
                    >
                      <h4 className="font-serif text-[var(--color-sage)] text-sm mb-2 flex items-center gap-2 uppercase tracking-wider">
                        <AlertCircle size={14} /> AI Recommendation
                      </h4>
                      <p className="text-[var(--color-cream)] font-medium text-lg leading-snug font-serif">
                        {decision}
                      </p>
                      <div className="mt-4 pt-3 border-t border-[var(--color-border-subtle)] flex flex-wrap gap-2 items-center">
                        <span className="text-xs text-[var(--color-tan)]">Influenced by:</span>
                        {retrievedMemories.slice(0, 2).map(rm => (
                          <span key={rm.memory.id} className="text-xs bg-[var(--color-card)] text-[var(--color-cream)] px-2 py-1 rounded truncate max-w-[150px]">
                            {rm.memory.type} memory
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Memory Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[var(--color-surface)] border border-[var(--color-border-subtle)] rounded-xl w-full max-w-md shadow-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center p-4 border-b border-[var(--color-border-subtle)] bg-[var(--color-card)]">
                <h3 className="font-serif text-lg text-[var(--color-cream)]">Add to Memory Store</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-[var(--color-tan)] hover:text-[var(--color-cream)]">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleAddMemory} className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[var(--color-tan)] mb-1">Entity Name</label>
                    <select name="entity" required className="w-full bg-[var(--color-forest)] border border-[var(--color-border-subtle)] rounded p-2 text-[var(--color-cream)] text-sm focus:outline-none focus:border-[var(--color-sage)]">
                      <option value="Supplier XYZ">Supplier XYZ</option>
                      <option value="TechCorp Inc.">TechCorp Inc.</option>
                      <option value="Patient — Rajesh Mehta">Patient — Rajesh Mehta</option>
                      <option value="Acme Corp">Acme Corp</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-tan)] mb-1">Memory Type</label>
                    <select name="type" required className="w-full bg-[var(--color-forest)] border border-[var(--color-border-subtle)] rounded p-2 text-[var(--color-cream)] text-sm focus:outline-none focus:border-[var(--color-sage)]">
                      <option value="quality">Quality</option>
                      <option value="logistics">Logistics</option>
                      <option value="payment">Payment</option>
                      <option value="relationship">Relationship</option>
                      <option value="behavioral">Behavioral</option>
                      <option value="allergy">Allergy</option>
                      <option value="diagnosis">Diagnosis</option>
                      <option value="event">Event</option>
                      <option value="lifestyle">Lifestyle</option>
                      <option value="family-history">Family History</option>
                      <option value="lab-result">Lab Result</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs text-[var(--color-tan)] mb-1">Content / Observation</label>
                  <textarea name="content" required rows={3} placeholder="Provide a detailed description of the memory or event..." className="w-full bg-[var(--color-forest)] border border-[var(--color-border-subtle)] rounded p-2 text-[var(--color-cream)] text-sm focus:outline-none focus:border-[var(--color-sage)] resize-none" />
                  <p className="text-[10px] text-[var(--color-tan)] opacity-70 mt-1">This text is parsed for semantic retrieval.</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-[var(--color-tan)] mb-1">Weight (0.0 - 1.0)</label>
                    <input type="number" name="weight" required step="0.05" min="0" max="1" defaultValue="0.75" className="w-full bg-[var(--color-forest)] border border-[var(--color-border-subtle)] rounded p-2 text-[var(--color-cream)] text-sm focus:outline-none focus:border-[var(--color-sage)]" />
                    <p className="text-[10px] text-[var(--color-tan)] opacity-70 mt-1">Base importance (1.0 = critical, 0.5 = moderate).</p>
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--color-tan)] mb-1">Tags (comma separated)</label>
                    <input type="text" name="tags" placeholder="e.g., critical, payment, delay" className="w-full bg-[var(--color-forest)] border border-[var(--color-border-subtle)] rounded p-2 text-[var(--color-cream)] text-sm focus:outline-none focus:border-[var(--color-sage)]" />
                    <p className="text-[10px] text-[var(--color-tan)] opacity-70 mt-1">Helps with precise semantic tag matching.</p>
                  </div>
                </div>

                <div className="mt-2">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" name="isEvergreen" id="isEvergreen" className="accent-[var(--color-sage)] w-4 h-4" />
                    <label htmlFor="isEvergreen" className="text-sm text-[var(--color-cream)] cursor-pointer font-medium">Mark as Evergreen (No decay)</label>
                  </div>
                  <p className="text-[10px] text-[var(--color-tan)] opacity-70 mt-1 ml-6">Check this to prevent the memory's relevance score from degrading over time.</p>
                </div>

                <div className="pt-4 flex gap-3 justify-end border-t border-[var(--color-border-subtle)] mt-2">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-full text-sm text-[var(--color-cream)] border border-[var(--color-border-subtle)] hover:bg-[var(--color-forest)] transition-warm">
                    Cancel
                  </button>
                  <button type="submit" className="px-4 py-2 rounded-full text-sm bg-[var(--color-sage)] text-[var(--color-forest)] font-medium hover:opacity-90 transition-warm shadow-[0_0_10px_rgba(124,169,130,0.2)]">
                    Save Memory
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: var(--color-border-subtle);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: var(--color-tan);
        }
      `}</style>
    </div>
  );
}
