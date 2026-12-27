// To add a piece, copy a line and change it. The order does not matter:
// the page sorts by composer and groups pieces by the same composer.
// "with" lists the accompaniments you can play it with. Leave it empty for unaccompanied pieces.

export const accompaniments = ['piano', 'wind band', 'brass band', 'orchestra'] as const;

export type Piece = {
  composer: string;
  title: string;
  with: (typeof accompaniments)[number][];
};

export const repertoire: Piece[] = [
  { composer: 'Zequinha de Abreu', title: "Tico-Tico no Fubá", with: [] },
  { composer: 'Bert Appermont', title: "The Green Hill", with: ['piano', 'wind band', 'brass band'] },
  { composer: 'Jean-Baptiste Arban', title: "Fantasie Brillante", with: ['piano', 'wind band', 'brass band', 'orchestra'] },
  { composer: 'Jean-Baptiste Arban', title: "Fantaisie Variations on “The Carnival of Venice”", with: ['piano', 'wind band', 'brass band', 'orchestra'] },
  { composer: 'Marcel Bitsch', title: "Intermezzo", with: ['piano'] },
  { composer: 'Eduardo Boccalari', title: "Fantasia di Concerto", with: ['piano', 'wind band'] },
  { composer: 'Leonard Falcone', title: "Mazurka", with: [] },
  { composer: 'Joseph Horovitz', title: "Euphonium Concerto", with: ['piano', 'wind band', 'brass band', 'orchestra'] },
  { composer: 'Johann Nepomuk Hummel', title: "Grand Concerto for Bassoon", with: ['piano', 'orchestra'] },
  { composer: 'Yasuhide Ito', title: "Fantasy Variations", with: ['piano', 'wind band'] },
  { composer: 'Gilles Rocha', title: "Ad Astra", with: ['piano', 'brass band'] },
  { composer: 'Thomas Rüedi', title: "In Modo Humano", with: [] },
  { composer: 'Thomas Rüedi', title: "Anemoi", with: [] },
  { composer: 'Robert Schumann', title: "Fantasiestücke, op. 73", with: ['piano'] },
  { composer: 'Jules Semler-Collery', title: "Intermezzo", with: ['piano'] },
  { composer: 'Philip Sparke', title: "Harlequin", with: ['piano', 'wind band', 'brass band'] },
  { composer: 'Philip Sparke', title: "Pantomime", with: ['piano', 'wind band', 'brass band'] },
  { composer: 'Philip Sparke', title: "Euphonium Concerto Nr. 1", with: ['piano', 'wind band', 'brass band'] },
  { composer: 'John Stevens', title: "Soliloquies", with: [] },
  { composer: 'Georg F. Telemann', title: "Sonata in F minor", with: ['piano'] },
  { composer: 'Luc Vertommen', title: "Carmen Fantasy Nr. 1", with: ['piano', 'wind band', 'brass band'] },
  { composer: 'Antonio Vivaldi', title: "Bassoon Concerto in E minor, RV 484", with: ['piano', 'brass band', 'orchestra'] },
  { composer: 'Philip Wilby', title: "Euphonium Concerto", with: ['piano', 'wind band', 'brass band'] },
  { composer: 'Rolf Wilhelm', title: "Concertino for Euphonium", with: ['piano', 'wind band'] },
  { composer: 'Satoshi Yagisawa', title: "Euphonium Concerto", with: ['piano', 'wind band'] },
];
