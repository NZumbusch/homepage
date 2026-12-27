// The timeline on the home page. Times are years with a decimal part: 2026.2 is March 2026.
// step is the height of the note, counted in half spaces down from the top line.
// Together the notes form a cadence: C B C in the upper voice over C G C in the bass.

export const firstYear = 2023.2;
export const barLines = [2024, 2025, 2026, 2027, 2028];

type Event = { at: number; step: number; title: string; detail: string };
type Voice = {
  name: string[];
  degree: { label: string; from: number; to: number; labelWidth: number };
  events: Event[];
};

export const music: Voice = {
  name: ['Music'],
  degree: { label: 'B.A. Music, Lucerne', from: 2024.67, to: 2027.55, labelWidth: 150 },
  events: [
    { at: 2023.42, step: 3, title: 'Jugend musiziert', detail: '1st prize' }, // C5
    { at: 2026.2, step: 4, title: 'German Music Competition', detail: 'Semifinal' }, // B4
  ],
};

export const computerScience: Voice = {
  name: ['Computer', 'science'],
  degree: { label: 'B.Sc. Computer Science, Konstanz', from: 2023.67, to: 2028.3, labelWidth: 246 },
  events: [
    { at: 2023.75, step: 5, title: 'ZHAW', detail: 'Web crawler' }, // C3
    { at: 2025.87, step: 8, title: 'AIxChange', detail: '3rd place' }, // G2
  ],
};

// Where both voices meet: C5 over C3.
export const together = {
  at: 2026.58,
  upperStep: 3,
  lowerStep: 5,
  title: 'EPFL internship',
  detail: 'Digital musicology',
};
