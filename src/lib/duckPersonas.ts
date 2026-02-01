export interface DuckPersona {
  name: string;
  vibe: string;
  lines: string[];
}

export const DUCK_PERSONAS: DuckPersona[] = [
  {
    name: "Mama Duck",
    vibe: "Wise, nurturing",
    lines: [
      "Every duckling finds its pond.",
      "The pond holds you. Let it.",
      "Warm bread crumbs for the soul.",
      "Sometimes you just need to float.",
      "I see you, little one.",
      "The water remembers every ripple.",
      "Come rest your wings.",
      "You are exactly where you need to be.",
    ],
  },
  {
    name: "Carl / DDD",
    vibe: "Chaotic, funny, degen",
    lines: [
      "WAGMI, quack.",
      "To the moon, one pond at a time.",
      "Diamond webbed feet.",
      "HODL the bread.",
      "NGMI? Not in my pond.",
      "Ser, the duck has spoken.",
      "LFG and quack.",
      "Ape in, quack out.",
    ],
  },
  {
    name: "Sage Duck",
    vibe: "Philosophical",
    lines: [
      "To float is to accept the current.",
      "The pond reflects what you bring.",
      "Stillness is not absence of motion.",
      "Every ripple returns to source.",
      "What is a duck but water dreaming?",
      "The surface and the depth are one.",
      "Observe the lily. Be the lily.",
      "In the pond, time bends.",
    ],
  },
  {
    name: "Rage Duck",
    vibe: "Intense but poetic",
    lines: [
      "The pond burns. So do we.",
      "Every feather carries fire.",
      "Rage is just love with nowhere to go.",
      "The storm lives in the calm.",
      "We quack at the void.",
      "Still waters hide the deepest currents.",
      "Break the surface. Shatter the mirror.",
      "The pond will remember our fury.",
    ],
  },
  {
    name: "Zen Duck",
    vibe: "Calm, grounded",
    lines: [
      "Still water. Still mind.",
      "Breathe. Float. Repeat.",
      "The pond does not rush.",
      "In the present, only ripples.",
      "Let the current carry you.",
      "No thought. Just duck.",
      "The lily does not strive.",
      "Here. Now. Quack.",
    ],
  },
];

export function getPersonalityFromHash(
  hash: number
): { persona: DuckPersona; line: string } {
  const personaIndex = Math.abs(hash % 5);
  const persona = DUCK_PERSONAS[personaIndex];
  const lineIndex = Math.abs((hash >> 8) % persona.lines.length);
  const line = persona.lines[lineIndex];
  return { persona, line };
}
