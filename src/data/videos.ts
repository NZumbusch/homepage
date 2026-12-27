import type { ImageMetadata } from 'astro';
import aulio from '../assets/videos/les-trois-mousquetaires.jpg';
import magnum from '../assets/videos/o-magnum-mysterium.jpg';
import figaro from '../assets/videos/figaro.jpg';
import bourgeois from '../assets/videos/bourgeois.jpg';

export type Video = {
  youtubeId: string;
  title: string;
  composer: string;
  note: string;
  poster: ImageMetadata;
};

// The first video is shown large.
export const videos: Video[] = [
  { youtubeId: 'nUNbQcQ8lYE', title: 'Les Trois Mousquetaires', composer: 'Maxine Aulio', note: 'With the Bläserphilharmonie Rhein-Main, Hanau, 2026', poster: aulio },
  { youtubeId: 'CrJagcW42TM', title: 'O Magnum Mysterium', composer: 'Morten Lauridsen', note: 'Live in Waldkirch, 2026', poster: magnum },
  { youtubeId: 'UIjT4GMaZvg', title: 'Overture from The Marriage of Figaro', composer: 'Wolfgang Amadeus Mozart', note: 'Amabile Brass', poster: figaro },
  { youtubeId: 'YoEWI7BqwXM', title: 'Trombone Quartet', composer: 'Derek Bourgeois', note: 'Amabile Brass', poster: bourgeois },
];
