import {
  ExitImage,
  LobbyImage,
  Section1Image,
  Section2Image,
  Section3Image,
  Section4Image,
  Section5Image,
} from '@/assets/images';
import type { SectionInfo } from '@/types';

export const SECTIONS: SectionInfo[] = [
  {
    title: 'Overview',
    subtitle: 'Apartment of your dreams',
    description: 'Step inside a space that balances comfort and character.',
    background: LobbyImage,
    items: [],
  },
  {
    title: 'Hall',
    subtitle: 'Space to gather and relax',
    description:
      'Spacious enough to gather memories, if not guests. The glow of holographic light defines its atmosphere, blurring the line between leisure and distraction. Its open layout ensures you can see ads from every angle. Equal parts showroom and cautionary tale, this is the heart of the home.',
    background: Section1Image,
    items: [
      {
        title: 'Sofa',
        position: { x: 38, y: 65 },
        description:
          'This sofa have survived decades of late-night collapses. Soft, heavy, and marked by years of use, it provide comfort through surrender. Once you sink in, the world seems distant, though getting up again takes resolve. Patterns of wear tell their own story, stitched into every cushion. Practical, imperfect, and strangely welcoming.',
      },
      {
        title: 'Screens',
        position: { x: 30, y: 24 },
        description:
          'Constantly glowing, these projections cycle through ads with cheerful persistence. Noodles, implants, another neon skyscraper that will never be finished — the imagery never ends. Screens dominate the room`s mood, filling silence with color and motion. They give the space a perpetual sense of relevance, whether you want it or not.',
      },
      {
        title: 'Trophy cabinet',
        position: { x: 60, y: 42 },
        description:
          'A modest display case, holding objects more sentimental than valuable. The shelves don`t offer much room — just enough to hold small trinkets and knockoff figurines, their importance amplified by neon reflections. A layer of dust provides a protective coating against judgment. Not impressive, but honest.',
      },
    ],
  },
  {
    title: 'Wardrobe',
    subtitle: 'Storage for clothes and essentials',
    description:
      "A personal fashion district compressed into a few square meters. Every corner whispers of ambition colliding with reality. Realtors describe it as 'boutique-inspired.' Perfect for cultivating a style somewhere between rebel, corporate pawn, and 'I found this on sale.'",
    background: Section2Image,
    items: [
      {
        title: 'Shelves',
        position: { x: 25, y: 45 },
        description:
          'Simple structures that carry far more than intended. Items pile in layers, mixing essentials with forgotten fragments. Empty energy drink cans share space with long-lost accessories. The arrangement feels accidental, though oddly stable. Each shelf holds a different stage of routine, waiting to be rediscovered.',
      },
      {
        title: 'Clothes',
        position: { x: 50, y: 50 },
        description:
          'Packed tightly, garments range from practical to eccentric. Fabrics brush against each other, forming unexpected combinations. Time leaves traces in folds and seams, though the collection never loses its variety. Opening the wardrobe feels like entering a condensed archive of choices. Perfect for rediscovering items you forgot you owned, sometimes with free surprises in the pockets.',
      },
      {
        title: 'Bean bag chair',
        position: { x: 75, y: 60 },
        description:
          "A bold statement in ergonomic laziness. The filling has shifted, creating uneven surfaces that adapt in surprising ways. Its texture traps warmth, turning relaxation into a longer stay than planned. Informal, comfortable in its own way, and stubbornly present. Nothing says 'I gave up but stylishly' quite like this bean bag.",
      },
    ],
  },
  {
    title: 'Workspace',
    subtitle: 'Place to work and create',
    description:
      'The control hub of the apartment, where ambition meets exhaustion. Designed to look sleek, it manages to stay just one step ahead of collapse. This is a workstation built for people who measure time in energy drinks rather than hours.',
    background: Section3Image,
    items: [
      {
        title: 'Computer',
        position: { x: 18, y: 50 },
        description:
          "This 'state-of-the-art' desktop hums like a private starship engine, at least when the fan isn`t choking on dust. The seller insists it`s optimized for 'multi-task computing,' though most tabs still load one at a time. The glossy screen lets you admire your reflection at any hour. Truly, the workstation of tomorrow — because you`ll wait until tomorrow for it to update and stop lagging.",
      },
      {
        title: 'Chair',
        position: { x: 45, y: 60 },
        description:
          "A purple throne of bold style and ergonomic mystery. The seat feels welcoming at first, before slowly reminding you why posture matters. A few suspicious marks give it character, or at least history. Realtors call it 'ergonomic with personality'; residents call it 'better than the floor.' Owning it is a declaration: style always wins over lumbar support.",
      },
      {
        title: 'Microwave',
        position: { x: 73, y: 44 },
        description:
          "There`s no kitchen in the apartment, but does that stop you from getting a meal? This humming box is here to help! Its keypad glows like a mini control panel from a forgotten space station. Every meal is a gamble: will it be piping hot or mysteriously cold in the center? Advertised as 'culinary efficiency,' it mostly specializes in uneven popcorn. Truly, the essence of fine dining in compact form.",
      },
    ],
  },
  {
    title: 'Bathroom',
    subtitle: 'For daily routines and refresh',
    description:
      'An oasis of reflection, refreshment, and resilience. A perfect harmony of chrome, steam, and neon shimmer. Every surface tells a story — sometimes more than one. This is not just hygiene; it`s a spiritual upgrade.',
    background: Section4Image,
    items: [
      {
        title: 'Mirror',
        position: { x: 18, y: 28 },
        description:
          "A reflective masterpiece that offers a softened image, never quite accurate but always intriguing. Perfect for affirmations like 'I still exist,' repeated with neon glow bouncing off your tired eyes. Just remember — everyone sees what they want to see.",
      },
      {
        title: 'Shower',
        position: { x: 45, y: 40 },
        description:
          'Compact and direct, the shower provides water with unpredictable rhythm. At times refreshing, at times bracing, it ensures you stay alert at any hour. Steam fills the space quickly, turning the room into a foggy capsule that feels more theatrical than practical. A daily ritual that redefines resilience.',
      },
      {
        title: 'Toilet',
        position: { x: 77, y: 58 },
        description:
          'A marvel of urban sanitation, complete with a seat that maintains room temperature — never warm, never cold, just suspiciously neutral. A firm push activates the flush, accompanied by a sound that suggests finality. Modest in appearance, yet essential in daily routine, it quietly anchors the bathroom`s purpose.',
      },
    ],
  },
  {
    title: 'Bed',
    subtitle: 'Place to rest and recharge',
    description:
      'Rest like a legend while gazing at an eternal neon drizzle. The window doubles as live entertainment, projecting holographic billboards straight into your dreams. Space efficiency makes every movement a conscious decision. It`s a cozy cocoon for the urban survivor who enjoys the soundtrack of sirens and rain.',
    background: Section5Image,
    items: [
      {
        title: 'Bed',
        position: { x: 27, y: 60 },
        description:
          'A narrow frame with a mattress that remembers every movement. The sheets are simple, practical, and less about style than endurance. Springs occasionally announce themselves, creating an improvised massage pattern. Despite its flaws, the bed manages to provide rest, or at least something close to it. Futuristic? Not really. Functional? Debatable. Memorable? Absolutely.',
      },
      {
        title: 'Laundry basket',
        position: { x: 52, y: 73 },
        description:
          'Stylishly overflowing, it forms a shrine to busyness and procrastination. Clothing layers accumulate in careful chaos, creating a record of days gone by. The design is unremarkable but enduring, a piece that blends into the background while always holding more than expected. An authentic touch of lived-in realism for the discerning buyer.',
      },
      {
        title: 'Window',
        position: { x: 75, y: 55 },
        description:
          'Framed with age and softened by peeling edges, the window opens onto a city of endless neon. Rain traces patterns across the glass, offering art in constant motion. Occasionally interrupted by projected ads, it creates an atmosphere that feels alive even at night. A view less about comfort and more about connection to the restless streets below.',
      },
    ],
  },
  {
    title: 'Thanks for stopping by!',
    subtitle: '',
    description: 'Take the quiz and see if this place is truly your match.',
    background: ExitImage,
    items: [],
  },
];
