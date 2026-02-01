"use client";

import { useState } from "react";
import DuckPersonalityCard from "@/components/DuckPersonalityCard";
import DuckCanvas from "@/components/DuckCanvas";
import { useDebounce } from "@/hooks/useDebounce";
import { hashString } from "@/lib/hash";
import { getPersonalityFromHash } from "@/lib/duckPersonas";

export default function Home() {
  const [input, setInput] = useState("");
  const debouncedInput = useDebounce(input, 300);

  const hash = hashString(debouncedInput || " ");
  const { persona, line } = getPersonalityFromHash(hash);
  const showPersonality = debouncedInput.trim().length > 0;

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <DuckCanvas input={debouncedInput} />
      <DuckPersonalityCard
        input={input}
        onInputChange={setInput}
        personalityLine={showPersonality ? line : ""}
        personaName={showPersonality ? persona.name : ""}
      />
    </main>
  );
}
