/**
 * Pure registry of My World Explorer items that render bespoke custom SVG artwork
 * instead of generic coloured circles or shared emojis. Kept React-free so activity
 * generators and unit tests can verify visual uniqueness directly.
 */
export const CUSTOM_WORLD_ARTWORK_IDS: ReadonlySet<string> = new Set([
  // Fruits (36)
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
  'fruit-rambutan',
  'fruit-mangosteen',
  'fruit-persimmon',
  'fruit-cranberry',
  'fruit-grapefruit',
  'fruit-tangerine',
  'fruit-rose-apple',
  'fruit-water-apple',
  'fruit-elephant-apple',
  'fruit-karonda',
  'fruit-phalsa',
  'fruit-longan',
  'fruit-honeydew',

  // Vegetables (36)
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
  'veg-asparagus',
  'veg-artichoke',
  'veg-leek',
  'veg-yam',
  'veg-lotus-stem',
  'veg-spiny-gourd',
  'veg-bamboo-shoot',
  'veg-brussels-sprouts',
  'veg-broad-beans',
  'veg-bok-choy',
  'veg-parsnip',
  'veg-malabar-spinach',

  // Insects & Small Creatures (42)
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
  'insect-monarch-butterfly',
  'insect-swallowtail-butterfly',
  'insect-blue-morpho',
  'insect-atlas-moth',
  'insect-luna-moth',
  'insect-carpenter-bee',
  'insect-weaver-ant',
  'insect-leafcutter-ant',
  'insect-hornet',
  'insect-damselfly',
  'insect-crimson-dragonfly',
  'insect-green-darner',
  'insect-rhinoceros-beetle',
  'insect-jewel-beetle',
  'insect-yellow-ladybird',
  'insect-tortoise-beetle',
  'insect-katydid',
  'insect-mole-cricket',
  'insect-leaf-insect',
  'insect-woolly-bear',
  'arachnid-garden-spider',
  'arachnid-jumping-spider',
  'creature-garden-snail',
  'creature-earthworm',
  'creature-millipede',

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
