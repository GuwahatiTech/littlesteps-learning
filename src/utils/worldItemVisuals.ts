/**
 * Pure registry of My World Explorer items that render bespoke custom SVG artwork
 * instead of generic coloured circles or shared emojis. Kept React-free so activity
 * generators and unit tests can verify visual uniqueness directly.
 */
export const CUSTOM_WORLD_ARTWORK_IDS: ReadonlySet<string> = new Set([
  // Fruits (23)
  'fruit-guava',
  'fruit-papaya',
  'fruit-pomegranate',
  'fruit-lychee',
  'fruit-jackfruit',
  'fruit-jamun',
  'fruit-chikoo',
  'fruit-custard-apple',
  'fruit-amla',
  'fruit-muskmelon',
  'fruit-fig',
  'fruit-plum',
  'fruit-apricot',
  'fruit-sweet-lime',
  'fruit-dates',
  'fruit-jujube',
  'fruit-wood-apple',
  'fruit-mulberry',
  'fruit-raspberry',
  'fruit-blackberry',
  'fruit-passionfruit',
  'fruit-tamarind',
  'fruit-pomelo',

  // Vegetables (24)
  'veg-cauliflower',
  'veg-spinach',
  'veg-okra',
  'veg-beetroot',
  'veg-bottle-gourd',
  'veg-bitter-gourd',
  'veg-ridge-gourd',
  'veg-drumstick',
  'veg-green-beans',
  'veg-turnip',
  'veg-pointed-gourd',
  'veg-taro',
  'veg-ash-gourd',
  'veg-fenugreek',
  'veg-coriander',
  'veg-mint',
  'veg-lettuce',
  'veg-zucchini',
  'veg-celery',
  'veg-spring-onion',
  'veg-cluster-beans',
  'veg-snake-gourd',
  'veg-ivy-gourd',
  'veg-amaranth',

  // Insects (17)
  'insect-dragonfly',
  'insect-cricket',
  'insect-firefly',
  'insect-silkworm',
  'insect-praying-mantis',
  'insect-bumblebee',
  'insect-termite',
  'insect-wasp',
  'insect-moth',
  'insect-cicada',
  'insect-dung-beetle',
  'insect-aphid',
  'insect-locust',
  'insect-weevil',
  'insect-stag-beetle',
  'insect-silverfish',
  'insect-stick-insect',

  // Seasons & Weather (2)
  'season-varsha',
  'season-shishira',

  // Opposites (4)
  'opp-clean-dirty',
  'opp-start-stop',
  'opp-neat-messy',
  'opp-summer-winter',
]);

export function hasCustomWorldArtwork(itemId?: string): boolean {
  return Boolean(itemId && CUSTOM_WORLD_ARTWORK_IDS.has(itemId));
}

/**
 * Returns a unique visual fingerprint for any World Explorer item so quiz,
 * find-picture, listen-identify, and memory generators never place two
 * visually identical pictures in the same round or deck.
 */
export function getWorldItemVisualKey(itemId: string | undefined, emoji: string): string {
  if (itemId && CUSTOM_WORLD_ARTWORK_IDS.has(itemId)) {
    return `art:${itemId}`;
  }
  return `emoji:${emoji}`;
}
