/**
 * djb2-style string hash for deterministic output.
 * Same input always yields same numeric hash.
 */
export function hashString(str: string): number {
  if (!str || str.trim() === "") {
    return 0;
  }
  const s = str.trim().toLowerCase();
  let hash = 5381;
  for (let i = 0; i < s.length; i++) {
    hash = (hash * 33) ^ s.charCodeAt(i);
  }
  return hash >>> 0; // unsigned 32-bit
}

export interface VisualParams {
  hue: number;
  speed: number;
  distortion: number;
  particleDensity: number;
  breathingRate: number;
}

/**
 * Derive visual parameters from hash.
 * Maps hash bits to ranges for hue, speed, distortion, particle density, breathing rate.
 */
export function deriveVisualParams(hash: number): VisualParams {
  return {
    hue: (hash % 360),
    speed: 0.5 + ((hash >> 4) % 100) / 100,
    distortion: 0.2 + ((hash >> 8) % 80) / 100,
    particleDensity: 50 + ((hash >> 12) % 100),
    breathingRate: 0.8 + ((hash >> 16) % 60) / 100,
  };
}

/**
 * Get persona index (0-4) from hash.
 */
export function getPersonaIndex(hash: number): number {
  return Math.abs(hash % 5);
}

/**
 * Get personality line index within a persona from hash.
 */
export function getPersonalityLineIndex(hash: number, lineCount: number): number {
  if (lineCount <= 0) return 0;
  return Math.abs((hash >> 8) % lineCount);
}
