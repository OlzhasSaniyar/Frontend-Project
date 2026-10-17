// Item page texts (see details.ru.js for the structure).
export default {
  categories: {
    weapon: {
      quote: 'Forged from the wreckage of the old world.',
      usage: [
        'Press the attack button to strike. Range and speed depend on the weapon type.',
        'Weapons wear out with every hit and eventually break, so carry a spare.',
      ],
      notes: ['Damage is shown without modifiers.', 'A broken weapon disappears from the inventory.'],
      tips: ['Hit the enemy right as it finishes its attack.', 'Pick high-durability weapons for boss fights.'],
    },
    armor: {
      quote: 'Not all protection looks like protection.',
      usage: ['Open the inventory and drag the item into an armor slot.', 'Sets can be mixed with other pieces.'],
      notes: ['Defense reduces the damage you take.'],
      tips: ['Collect whole sets to make bonuses easier to remember.'],
    },
    utility: {
      quote: 'A small thing that saves you at the right moment.',
      usage: ['Put the item into a quick slot and use it with the action key.'],
      notes: ['Consumables disappear after use.'],
      tips: ['Light comes in handy in the dark corridors of the complex.'],
    },
    enemy: {
      quote: 'Better to know the enemy before meeting it.',
      usage: ['Watch the attack animation — every enemy has a window when it is vulnerable.'],
      notes: ['Enemy stats may change with difficulty.'],
      tips: ['Keep your distance and strike right after its lunge.'],
    },
    character: {
      quote: 'Every survivor remembers something different.',
      usage: ['Talk to the character by walking up and pressing the action key.'],
      notes: ['Lines may change as the story progresses.'],
      tips: [],
    },
  },
  items: {
    2: {
      intro: 'The Big Sword is a long blade with a turquoise glow. It is slow, but swings very wide and withstands many hits.',
      quote: 'Heavy, but honest.',
      usage: [
        'Hold attack to make a wide swing — the blade hits several enemies at once.',
        'There is a short recovery after the swing, so do not attack point-blank.',
      ],
      tips: ['Works well against groups of small enemies.'],
      trivia: ['The sword sprite was one of the first drawn for the game.'],
    },
    5: {
      intro: 'The Fire Axe sets enemies on fire on hit. The fire keeps dealing damage after the strike.',
      trivia: ['Fire has no effect on insulated robots.'],
    },
    39: {
      intro: 'Elizabeth is the main heroine. She wakes up in an underground complex and remembers nothing about the world.',
      quote: 'Where is everyone?',
      trivia: ['The game title is written ELIZA;BETH — with a semicolon.'],
    },
    40: {
      intro: 'Younger Elizabeth is a surviving girl. Despite her age, she knows far more about the world than you do.',
    },
  },
};
