import { useState, KeyboardEvent, useRef, useEffect } from "react";
import { Plus } from "lucide-react";

interface ScoreInputProps {
  onAdd: (score: number) => void;
}

export function ScoreInput({ onAdd }: ScoreInputProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = () => {
    setError("");
    const trimmed = value.trim();
    if (!trimmed) return;
    
    const score = parseFloat(trimmed);
    if (isNaN(score)) {
      setError("Numbers only. Try again.");
      return;
    }
    
    if (score < 0 || score > 100) {
      setError("Score must be 0-100.");
      return;
    }
    
    onAdd(score);
    setValue("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="w-full">
      <div className="relative flex items-center group">
        <input
          ref={inputRef}
          type="number"
          min="0"
          max="100"
          step="any"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter score (e.g. 85)"
          className={`
            w-full px-5 py-4 rounded-2xl bg-white border-2 text-lg font-medium transition-all duration-200 outline-none
            ${error 
              ? 'border-destructive/40 focus:border-destructive focus:ring-4 focus:ring-destructive/10' 
              : 'border-border focus:border-primary focus:ring-4 focus:ring-primary/5 hover:border-primary/30'}
          `}
        />
        <button
          onClick={handleAdd}
          disabled={!value.trim()}
          className="
            absolute right-2 p-2.5 rounded-xl bg-primary text-primary-foreground
            disabled:opacity-40 disabled:cursor-not-allowed
            hover:bg-primary/90 hover:scale-105 active:scale-95
            transition-all duration-200
          "
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
      
      <div className="h-6 mt-1 px-1">
        {error && (
          <p className="text-sm text-destructive font-medium animate-in fade-in slide-in-from-top-1">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
