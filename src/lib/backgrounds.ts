export interface GradientPreset {
  name: string;
  css: string;
}

export const BACKGROUNDS: readonly GradientPreset[] = [
  { name: 'Midnight', css: 'linear-gradient(135deg,#0a1630,#17365a 50%,#2d5f86)' },
  { name: 'Emerald', css: 'linear-gradient(135deg,#0b2f26,#14594a 50%,#2a8a6f)' },
  { name: 'Dusk', css: 'linear-gradient(135deg,#231a45,#7a3f6e 50%,#e08a5c)' },
  { name: 'Sand', css: 'linear-gradient(135deg,#3a2a1c,#8a5e36 50%,#d9a566)' },
  { name: 'Dawn', css: 'linear-gradient(135deg,#1c2b4d,#5a6fa0 45%,#f0b98f)' },
  { name: 'Ink', css: 'linear-gradient(135deg,#0b0b10,#1a1a26 55%,#2b2b3d)' },
];

/** The preset for an index, falling back to the first one if it is out of range. */
export function backgroundAt(index: number): GradientPreset {
  const preset = BACKGROUNDS[index] ?? BACKGROUNDS[0];
  if (!preset) throw new Error('Noor: no background presets defined');
  return preset;
}
