"use client";

interface DuckPersonalityCardProps {
  input: string;
  onInputChange: (value: string) => void;
  personalityLine: string;
  personaName: string;
}

export default function DuckPersonalityCard({
  input,
  onInputChange,
  personalityLine,
  personaName,
}: DuckPersonalityCardProps) {
  return (
    <div className="relative z-10 w-full max-w-md mx-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-6 sm:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-center text-white mb-6 tracking-wider">
        DUCKYVERSE 🦆
      </h1>
      <input
        type="text"
        value={input}
        onChange={(e) => onInputChange(e.target.value)}
        placeholder="Type a word, mood, or thought..."
        className="w-full px-4 py-3 rounded-xl bg-white/15 border border-white/25 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40 transition-all"
      />
      <div className="mt-4 min-h-[3rem]">
        {personalityLine ? (
          <div className="transition-opacity duration-300">
            <p className="text-sm text-white/70 mb-1">{personaName}</p>
            <p className="text-lg text-white font-medium italic">
              &ldquo;{personalityLine}&rdquo;
            </p>
          </div>
        ) : (
          <p className="text-white/40 text-sm italic">
            Type something to meet a duck...
          </p>
        )}
      </div>
    </div>
  );
}
