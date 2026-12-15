import heroTourbillon from '../assets/images/hero-tourbillon.jpg';
import watchAurelia from '../assets/images/watch-automatic-aurelia.jpg';
import watchSkeleton from '../assets/images/watch-skeleton-calibre.jpg';
import watchTourbillon from '../assets/images/watch-tourbillon-souverain.jpg';
import watchChronograph from '../assets/images/watch-chronograph-valkyrie.jpg';
import watchNocturne from '../assets/images/watch-limited-nocturne.jpg';

export const COLLECTIONS = [
  {
    id: 'automatic-watches',
    slug: 'automatic-watches',
    name: 'Relojes Automáticos',
    eyebrow: 'COLECCIÓN 01',
    tagline: 'Equilibrio Perpetuo en Forma Pura',
    description:
      'Calibres de alta relojería de cuerda automática impulsados por el movimiento cinético. Perfiles arquitectónicos ultrafinos diseñados para perdurar generaciones.',
    accentColor: '#C8CDD6',
    accentGlow: 'rgba(200, 205, 214, 0.22)',
    heroImage: watchAurelia,
    caliberHighlight: 'Reserva Doble Barrilete 72 h',
    composition: 'editorial-tall',
  },
  {
    id: 'skeleton-watches',
    slug: 'skeleton-watches',
    name: 'Relojes Esqueleto',
    eyebrow: 'COLECCIÓN 02',
    tagline: 'Transparencia Arquitectónica',
    description:
      'Puentes calados a mano fresados en titanio grado 5 y rutenio oscuro, suspendiendo cada tren de engranajes y cojinete de rubí con una profundidad escultórica.',
    accentColor: '#98A9C6',
    accentGlow: 'rgba(152, 169, 198, 0.20)',
    heroImage: watchSkeleton,
    caliberHighlight: '312 Componentes Calados',
    composition: 'architectural-wide',
  },
  {
    id: 'tourbillon',
    slug: 'tourbillon',
    name: 'Tourbillon',
    eyebrow: 'COLECCIÓN 03',
    tagline: 'La Gravedad Desafiada a 28.800 alt/h',
    description:
      'Nuestra complicación cumbre: una jaula de tourbillon volante ingrávida que completa una rotación cada sesenta segundos para neutralizar los errores de posición.',
    accentColor: '#6E95D8',
    accentGlow: 'rgba(72, 118, 204, 0.24)',
    heroImage: watchTourbillon,
    caliberHighlight: 'Jaula de Titanio de 0,29 g',
    composition: 'monolith-center',
  },
  {
    id: 'chronograph',
    slug: 'chronograph',
    name: 'Cronógrafo',
    eyebrow: 'COLECCIÓN 04',
    tagline: 'Precisión en Décimas de Segundo',
    description:
      'Cronógrafos integrados con rueda de pilares esculpidos en titanio cepillado y cerámica mate, diseñados para medir intervalos con precisión absoluta.',
    accentColor: '#BFC6D1',
    accentGlow: 'rgba(191, 198, 209, 0.20)',
    heroImage: watchChronograph,
    caliberHighlight: 'Rueda de Pilares y Embrague Vertical',
    composition: 'technical-split',
  },
  {
    id: 'limited-editions',
    slug: 'limited-editions',
    name: 'Ediciones Limitadas',
    eyebrow: 'COLECCIÓN 05',
    tagline: 'Rarezas Numeradas de Atelier',
    description:
      'Carbono forjado aeroespacial, esferas de meteorito Gibeon de cuatro mil millones de años y calibres grabados a mano limitados a veinticinco coleccionistas.',
    accentColor: '#C8CDD6',
    accentGlow: 'rgba(200, 205, 214, 0.26)',
    heroImage: watchNocturne,
    caliberHighlight: 'Estrictamente Numerados 1 / 25',
    composition: 'collector-vault',
  },
];

export const HERO_MEDIA = {
  flagshipImage: heroTourbillon,
  heroVideoUrl: '/media/hero-assembly.mp4',
  heroMobileVideoUrl: '/media/hero-assembly-mobile.mp4',
  heroPosterUrl: '/media/hero-poster.jpg',
  filmVideoUrl: '/media/valencourt-film.mp4',
  filmPosterUrl: '/media/story-poster.jpg',
};
