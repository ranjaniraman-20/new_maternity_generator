
import { Style, DressStyle, Accessory, Color } from './types';

export const STYLES: Style[] = [
  { id: 'classic_studio', name: 'Classic Studio', description: 'A timeless, elegant studio portrait with soft lighting.', thumbnail: 'https://picsum.photos/seed/classic/200' },
  { id: 'boho_field', name: 'Boho Field', description: 'A dreamy, bohemian style photo in a field of wildflowers at sunset.', thumbnail: 'https://picsum.photos/seed/boho/200' },
  { id: 'beach_serenity', name: 'Beach Serenity', description: 'A serene and peaceful photo on a beautiful, calm beach.', thumbnail: 'https://picsum.photos/seed/beach/200' },
  { id: 'urban_chic', name: 'Urban Chic', description: 'A modern and stylish photo in a cool, urban city setting.', thumbnail: 'https://picsum.photos/seed/urban/200' },
  { id: 'forest_fairy', name: 'Forest Fairy', description: 'An enchanting, magical photo in a lush, green forest.', thumbnail: 'https://picsum.photos/seed/forest/200' },
  { id: 'ethereal_glow', name: 'Ethereal Glow', description: 'A fine art photo with a soft, glowing, and angelic feel.', thumbnail: 'https://picsum.photos/seed/ethereal/200' },
  { id: 'vintage_glamour', name: 'Vintage Glamour', description: 'A glamorous, old-hollywood style black and white photo.', thumbnail: 'https://picsum.photos/seed/vintage/200' },
  { id: 'cozy_at_home', name: 'Cozy At Home', description: 'A relaxed and intimate lifestyle photo in a cozy home environment.', thumbnail: 'https://picsum.photos/seed/cozy/200' },
  { id: 'mountain_majesty', name: 'Mountain Majesty', description: 'A breathtaking photo with a majestic mountain backdrop.', thumbnail: 'https://picsum.photos/seed/mountain/200' },
  { id: 'floral_garden', name: 'Floral Garden', description: 'A vibrant photo surrounded by beautiful, blooming flowers.', thumbnail: 'https://picsum.photos/seed/garden/200' },
];

export const DRESS_STYLES: DressStyle[] = [
  { id: 'flowy_gown', name: 'Flowy Gown' },
  { id: 'simple_dress', name: 'Simple Dress' },
  { id: 'lace_details', name: 'Lace Details' },
  { id: 'off_shoulder', name: 'Off-Shoulder' },
];

export const COLORS: Color[] = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Cream', hex: '#FFFDD0' },
  { name: 'Soft Pink', hex: '#F8C8DC' },
  { name: 'Baby Blue', hex: '#89CFF0' },
  { name: 'Sage Green', hex: '#B2AC88' },
  { name: 'Lavender', hex: '#E6E6FA' },
];

export const ACCESSORIES: Accessory[] = [
  { id: 'flower_crown', name: 'Flower Crown' },
  { id: 'delicate_necklace', name: 'Delicate Necklace' },
];
