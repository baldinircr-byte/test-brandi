export const categories = ['Models', 'Actors', 'Creators'] as const;

interface Talent {
  slug: string;
  name: string;
  categories: (typeof categories)[number][];
  location: string;
  bio: string;
}

export const talent: Talent[] = [
  { slug: 'maya-chen', name: 'Maya Chen', categories: ['Models', 'Creators'], location: 'London', bio: 'Maya brings a quiet intensity to editorial and campaign work. Her personal photography practice shapes the way she works on set, with an eye for gesture, light and the small details that give an image its character.' },
  { slug: 'jordan-ellis', name: 'Jordan Ellis', categories: ['Actors', 'Models'], location: 'Manchester', bio: 'Jordan is a screen actor and model with a background in contemporary theatre. He gravitates toward understated characters and collaborative sets, bringing warmth and precision to everything from short films to fashion campaigns.' },
  { slug: 'sofia-reyes', name: 'Sofia Reyes', categories: ['Creators', 'Models'], location: 'London', bio: 'Sofia is a visual storyteller working across styling, short-form video and modelling. Her work draws on everyday rituals and the textures of city life, with a playful approach to colour and composition.' },
  { slug: 'nico-ortega', name: 'Nico Ortega', categories: ['Models'], location: 'Bristol', bio: 'Nico works across editorial, lookbooks and lifestyle campaigns. His background in movement brings an easy physicality to his work, whether the brief calls for stillness or a more expressive approach.' },
  { slug: 'amara-james', name: 'Amara James', categories: ['Actors', 'Creators'], location: 'London', bio: 'Amara is an actor and writer drawn to intimate, character-led stories. She develops her own short films and brings an improvisational instinct to both scripted and devised work.' },
  { slug: 'rowan-blake', name: 'Rowan Blake', categories: ['Creators', 'Models'], location: 'Glasgow', bio: 'Rowan brings a graphic sensibility to portraiture and creative direction. They enjoy working with independent teams on projects that make room for experimentation and unexpected details.' },
];
