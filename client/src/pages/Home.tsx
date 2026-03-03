import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Save, Calculator, History, CheckCircle2, RotateCcw } from "lucide-react";
import { useSessions, useCreateSession } from "@/hooks/use-sessions";
import { ScoreInput } from "@/components/ScoreInput";
import { StatusMessage } from "@/components/StatusMessage";

function calculateAverage(scores: number[]): number {
  if (!scores || scores.length === 0) return 0;
  return scores.reduce((a, b) => a + b, 0) / scores.length;
}

function getMessage(avg: number): string {
  if (avg >= 90) return "🔥 ELITE. Roadmap locked.";
  if (avg >= 80) return "💪 Good. Push harder.";
  return "⚠️ Grind mode. Retake mocks.";
}

export default function Home() {
  const [scores, setScores] = useState<number[]>([]);
  const { data: sessions, isLoading } = useSessions();
  const createSession = useCreateSession();

  const handleAddScore = (score: number) => {
    setScores(prev => [...prev, score]);
  };

  const handleRemoveScore = (indexToRemove: number) => {
    setScores(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleReset = () => {
    setScores([]);
  };

  const handleSave = () => {
    if (scores.length === 0) return;
    
    const average = calculateAverage(scores);
    const message = getMessage(average);
    
    createSession.mutate({
      scores,
      average,
      message,
    }, {
      onSuccess: () => {
        setScores([]);
      }
    });
  };

  const currentAverage = calculateAverage(scores);
  const currentMessage = getMessage(currentAverage);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-10 glass-panel border-b border-border/50 px-6 py-4 mb-8">
        <div className="max-w-6xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-inner">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground font-display leading-tight">Mock Tracker</h1>
            <p className="text-xs text-muted-foreground font-medium">SST Analytics</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Current Session Input */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <section className="bg-card rounded-[2rem] p-6 sm:p-8 shadow-sm border border-border/50">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold font-display mb-2 text-foreground">New Mock Session</h2>
              <p className="text-muted-foreground">Enter your test scores below to calculate your average and target status.</p>
            </div>

            <ScoreInput onAdd={handleAddScore} />

            {/* Scores List */}
            <div className="mt-6 min-h-[100px]">
              <AnimatePresence mode="popLayout">
                {scores.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    className="h-full flex flex-col items-center justify-center text-muted-foreground/60 py-8 border-2 border-dashed border-border rounded-2xl"
                  >
                    <Calculator className="w-8 h-8 mb-2 opacity-50" />
                    <p className="font-medium text-sm">No scores entered yet</p>
                  </motion.div>
                ) : (
                  <motion.div 
                    layout
                    className="flex flex-wrap gap-2 p-4 bg-muted/40 rounded-2xl border border-border/40"
                  >
                    <AnimatePresence>
                      {scores.map((score, index) => (
                        <motion.span
                          key={`${index}-${score}`}
                          initial={{ opacity: 0, scale: 0.8, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.8, width: 0, margin: 0, padding: 0 }}
                          transition={{ type: "spring", bounce: 0.4 }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border shadow-sm rounded-full text-sm font-bold text-foreground group"
                        >
                          {score}
                          <button
                            onClick={() => handleRemoveScore(index)}
                            className="p-0.5 rounded-full hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                            aria-label="Remove score"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Results & Actions */}
            <AnimatePresence>
              {scores.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden mt-8"
                >
                  <div className="pt-6 border-t border-border flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                    
                    <div className="flex-1 w-full">
                      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1">Current Average</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-5xl sm:text-6xl font-black font-display tracking-tighter text-primary">
                          {currentAverage.toFixed(2)}
                        </span>
                        <span className="text-2xl font-bold text-muted-foreground">%</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 w-full sm:w-auto">
                      <button
                        onClick={handleSave}
                        disabled={createSession.isPending}
                        className="
                          flex items-center justify-center gap-2 w-full sm:w-[180px] px-6 py-4 rounded-xl font-bold text-primary-foreground
                          bg-primary shadow-lg shadow-primary/20
                          hover:shadow-xl hover:-translate-y-0.5
                          active:translate-y-0 active:shadow-md
                          disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                          transition-all duration-200
                        "
                      >
                        {createSession.isPending ? (
                          <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        ) : (
                          <>
                            <Save className="w-5 h-5" />
                            Save Session
                          </>
                        )}
                      </button>
                      <button
                        onClick={handleReset}
                        disabled={createSession.isPending}
                        className="
                          flex items-center justify-center gap-2 w-full sm:w-[180px] px-6 py-3 rounded-xl font-semibold text-muted-foreground
                          hover:bg-muted active:bg-muted/80
                          disabled:opacity-50 disabled:cursor-not-allowed
                          transition-all duration-200
                        "
                      >
                        <RotateCcw className="w-4 h-4" />
                        Reset
                      </button>
                    </div>

                  </div>

                  <div className="mt-6">
                    <StatusMessage average={currentAverage} message={currentMessage} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </section>
        </div>

        {/* Right Column: History */}
        <div className="lg:col-span-5">
          <div className="bg-card rounded-[2rem] p-6 sm:p-8 shadow-sm border border-border/50 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-muted rounded-xl text-foreground">
                <History className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-bold font-display text-foreground">History</h2>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 -mr-2 space-y-4">
              {isLoading ? (
                // Loading skeletons
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="w-full p-5 rounded-2xl border bg-muted/20 animate-pulse">
                    <div className="flex justify-between items-start mb-4">
                      <div className="h-8 bg-muted rounded-md w-24"></div>
                      <div className="h-5 bg-muted rounded-full w-16"></div>
                    </div>
                    <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                  </div>
                ))
              ) : !sessions || sessions.length === 0 ? (
                <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center p-6 text-muted-foreground border-2 border-dashed border-border rounded-2xl">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                    <History className="w-8 h-8 opacity-50" />
                  </div>
                  <p className="font-display font-bold text-lg text-foreground mb-1">No history yet</p>
                  <p className="text-sm">Save your first mock session to see it here.</p>
                </div>
              ) : (
                <AnimatePresence>
                  {sessions.slice().reverse().map((session, i) => (
                    <motion.div
                      key={session.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="p-5 rounded-2xl border bg-white shadow-sm hover:shadow-md transition-shadow group"
                    >
                      <div className="flex justify-between items-start mb-3 gap-4">
                        <div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-3xl font-black font-display text-primary tracking-tight">
                              {Number(session.average).toFixed(1)}
                            </span>
                            <span className="text-sm font-bold text-muted-foreground">%</span>
                          </div>
                        </div>
                        <div className="bg-muted px-2.5 py-1 rounded-lg text-xs font-semibold text-muted-foreground whitespace-nowrap">
                          {session.scores.length} scores
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {session.scores.map((score, idx) => (
                          <span key={idx} className="text-xs font-bold px-2 py-0.5 bg-muted/60 text-muted-foreground rounded-md">
                            {score}
                          </span>
                        ))}
                      </div>

                      <div className="pt-3 border-t flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-sm font-semibold text-foreground/80 leading-tight">
                          {session.message}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}
