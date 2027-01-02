// What the Think button says: the first line whose condition is true.
import { has } from '../engine/inventory.js';
import { S, in4, in5, in6, since2, since3 } from '../engine/state.js';

export const HINTS = [
  [() => in6() && S.f.home, "Dani's on the sofa. And I have one question for Dani."],
  [() => in6() && !S.f.guy, 'Two aliens want the strongest weed on Earth. I know a guy. I should tell Zib.'],
  [
    () => in6() && !S.f.jail && !has('pencil'),
    "Moss's answering machine would tell me where he is, if I could wind that tape back in. How did we do it in the old days?",
  ],
  [() => in6() && !S.f.jail, 'A pencil and a tangled tape. I was born for this.'],
  [
    () => in6() && !S.f.allowed && !has('oregano') && !has('fake'),
    'Only officers and evidence go through that door. So I need some evidence. Something green and leafy.',
  ],
  [
    () => in6() && !S.f.allowed && !has('fake'),
    'The bag is too honest. And I do have something to write with.',
  ],
  [() => in6() && !S.f.allowed, 'This bag could not look more guilty. The sergeant should see it.'],
  [
    () => in6() && !S.f.swap && !S.f.case,
    "Moss's case number will be on the notice the police left in his flat. The ship can beam me back there.",
  ],
  [() => in6() && !S.f.swap && !S.f.open, 'Case 0420. It must be somewhere on those shelves.'],
  [
    () => in6() && !S.f.swap && !S.f.expert,
    "Three jars, and only one is the strongest. I need an expert. Luckily, he can't go anywhere.",
  ],
  [() => in6() && !S.f.swap, 'Small, sweet, and she knits. And that scale wants a kilo for a kilo.'],
  [
    () => in6() && !S.f.quiet,
    'Biscuit can smell my pocket. He needs something more interesting than his job.',
  ],
  [() => in6(), "I have it! Out of here, and straight to Zab's machine."],
  [
    () => in5() && !S.f.out5 && !S.f.hatch && !has('pin'),
    "There's a hatch in the ceiling, but it's screwed shut. Ingrid might have something small and pointy.",
  ],
  [() => in5() && !S.f.out5 && !S.f.hatch, 'A hairpin is almost a screwdriver. To the hatch!'],
  [() => in5() && !S.f.out5, "The hatch is open, but it's too high. Ingrid could lift me up."],
  [() => in5() && !S.f.seen, "There's a ladder on the landing. I should have a look at the roof."],
  [
    () => in5() && !S.f.coletteUp,
    "Madame Colette won't come out. But I have Enzo's shoes, and I think she'd like to see them.",
  ],
  [
    () => in5() && !S.f.ingridUp && !S.f.cushion && !S.f.crank,
    'Onofre is sleeping on the lift handle. He needs something softer. The sofa has cushions.',
  ],
  [() => in5() && !S.f.ingridUp && !S.f.crank, "The cushion's for Onofre. Very, very slowly."],
  [() => in5() && !S.f.ingridUp, "The handle fits the winch on the roof. Ingrid's waiting. So is Kevin."],
  [
    () => in5() && !S.f.fire && !S.f.coal && !has('box'),
    "The barbecue needs something that burns easily. There's a greasy pizza box at home.",
  ],
  [() => in5() && !S.f.fire, "Pizza box in the barbecue, then Madame Colette's lighter."],
  [() => in5() && !S.f.yusufUp, "There's a fire on the roof. Yusuf will want to know."],
  [
    () => in5() && !S.f.naomiUp && !has('scrap'),
    "Naomi won't come without Manager, and Manager only follows meat. Yusuf must have scraps, wherever he is.",
  ],
  [() => in5() && !S.f.naomiUp, 'These scraps are for Manager. Not for me. For Manager.'],
  [() => in5() && !S.f.daniUp, "Naomi's on the roof, so the tie-breaker's on. Somebody should tell Dani."],
  [() => in5() && !S.f.ball, "There's a hook on the washing line, and I'm holding a disco ball."],
  [() => in5(), "Everyone's ready. Up to the roof!"],
  [
    () => in4() && S.f.tester,
    "Batch nine is in the box marked 'TOP SECRET'. Somebody has to test it, and that somebody is me.",
  ],
  [() => in4() && !S.f.blazer, 'I need a jacket. Ingrid might lend me one, if I ask nicely.'],
  [
    () => in4() && !S.f.badge,
    "My work pass is in my denim jacket, at home. It'll tell me where I work. I hope.",
  ],
  [
    () => in4() && !S.f.tie && !S.f.bear,
    "The only tie in the flat is on Dani's face. Dani needs something else, soft and dark. Who sleeps in my bed?",
  ],
  [() => in4() && !S.f.tie, "Captain Buttons could keep the light off Dani's face. Then that tie is mine."],
  [
    () => in4() && !S.f.shoes && S.f.light,
    'I need shoes. Madame Colette might help, but first, the landing light. My crust has kept her awake all night.',
  ],
  [() => in4() && !S.f.shoes, "The landing's dark again. Madame Colette should be in a better mood now."],
  [
    () => in4() && !S.f.pass && !S.f.ticket,
    "I'm dressed. To the metro! Naomi plays down there in the mornings. She might have a ticket.",
  ],
  [() => in4() && !S.f.pass, 'I have a ticket. The barrier is hungry.'],
  [() => in4() && !S.f.wedge, "Those train doors need something hard to hold them open. Crust, you're up."],
  [
    () => in4() && !S.f.clock && !has('umbrella'),
    'The machine trusts the clock, and the clock is too high. There were umbrellas by the wall.',
  ],
  [() => in4() && !S.f.clock, 'Hooked umbrella, meet wall clock.'],
  [() => in4() && !has('card'), 'The clock says 8:58. Time to clock in with my pass.'],
  [
    () => in4() && !S.f.novak,
    "Novak's crashing, and he needs sugar. Lots of it. I wonder what the drinks machine has.",
  ],
  [() => in4(), 'Time to face Director Rao. The truth, but in office language.'],
  [
    () => since3() && !S.f.charger,
    "Ingrid told me to charge my phone. The charger's Dani's, and I owe Dani some kebab.",
  ],
  [() => since3() && !S.f.msg, "I have a charger, and my phone's in my nightstand. They should meet."],
  [
    () => since3() && S.f.boxes && !S.f.condom,
    'Which box at the pharmacy? The poster, the scales and that pigeon all seem to know something.',
  ],
  [
    () => since3() && !S.f.condom,
    'The night pharmacy, on the street. I only have to say one word out loud. How hard can it be?',
  ],
  [
    () => since3() && S.f.poop === 1,
    "I should clean up after Manager. The bag dispenser's by the street sign.",
  ],
  [
    () => since3() && S.f.dog && !S.f.mint,
    "Manager needs his walk in the park. I'll find a stick, and throw it wherever it smells fresh.",
  ],
  [() => since3() && S.f.dog, "Manager's had his walk. Time to take him back to Naomi."],
  [
    () => since3() && !S.f.fresh && (has('mint') || !S.f.needMint),
    'My breath is pure garlic. Yusuf did this to me. Yusuf can undo it.',
  ],
  [
    () => since3() && !S.f.fresh && !S.f.cable,
    "There's mint in the park, and Naomi's dog has the nose for it. He ate his lead, though. My karaoke machine still has a good long cable.",
  ],
  [
    () => since3() && !S.f.fresh,
    "This cable would make a fine lead for Manager. He's at the kebab shop with Naomi.",
  ],
  [
    () => since3() && !S.f.lentil,
    "I should bring an apology. There's a lentil in the kitchen cupboard that knows what I did.",
  ],
  [
    () => since3() && !S.f.buzz,
    "Ingrid's building, round the corner. Which of those buttons would I recognise?",
  ],
  [() => since3() && !S.f.cover, "I can't relax with that parrot staring. There's a blanket on the sofa."],
  [() => since3() && !S.f.record, 'It needs music. That photo on the wall might tell me which record.'],
  [() => since3() && !S.f.sorry, "It's time to give Ingrid the lentil."],
  [() => since3(), "Everything's ready. I should talk to Ingrid."],
  [
    () => since2() && !S.f.light && !S.f.tried,
    "There's no food in this flat. The front door's in the kitchen, for some reason. Out I go.",
  ],
  [
    () => since2() && !S.f.light && !has('crust'),
    "That landing light won't stay on. I need something small and hard to jam the button. Those pizza crusts are basically concrete.",
  ],
  [() => since2() && !S.f.light, 'Pizza crust, meet light switch.'],
  [
    () => since2() && !S.f.contest,
    'Planet Kebab, down on the street. I should talk to Yusuf about eating without money.',
  ],
  [
    () => since2() && !S.f.mic,
    "I need a microphone. I own a karaoke machine. It's in my living room. Come on, brain.",
  ],
  [
    () => since2() && !S.f.drawer,
    "The machine wants a token. There's one in my nightstand, next to a lonely sock.",
  ],
  [
    () => since2() && !S.f.crowd,
    "I need an audience. Naomi the busker would come, if her foot weren't freezing. And I have a sock.",
  ],
  [
    () => since2() && !S.f.voice,
    'My voice is gone. Madame Colette must know a remedy, and I still have her lighter.',
  ],
  [() => since2(), 'Microphone and token in the machine, and then I sing. For the kebab!'],
  [() => !S.f.water && !has('pill'), 'My head hurts too much to think. I need some ibuprofen.'],
  [() => !S.f.water, 'Ibuprofen, meet glass of water. Even I can manage that one.'],
  [
    () => !has('flyer') && !has('joint'),
    "A filter's just a bit of stiff card. My jacket pockets are always full of rubbish.",
  ],
  [
    () => !S.f.cat && !S.f.fish,
    "That cat's guarding the freezer. Something fishy might win him over. Wasn't there pizza?",
  ],
  [() => !S.f.cat, "I have anchovies, and there's a cat on the fridge. I can do this maths."],
  [
    () => !S.f.unplug,
    'No power. The fuse keeps tripping, so I should unplug whatever big stupid thing is doing it.',
  ],
  [() => !S.f.power, 'The karaoke machine is unplugged. Time to try the fuse box again.'],
  [() => !S.f.ice && !has('ice'), "The cat's off the fridge. I want to know what's in that freezer."],
  [() => has('ice'), 'I should put this ice in the kitchen sink before it drips down my leg.'],
  [
    () => (!S.f.melted || !S.f.brewed) && !has('kettleHot'),
    'I need boiling water. Kettle, sink, kettle base. In that order.',
  ],
  [() => !S.f.melted, 'Boiling water, meet ice in the sink.'],
  [() => !S.f.brewed, 'Coffee for Dani: mug, coffee jar, then boiling water.'],
  [() => !S.f.awake, 'This coffee is for Dani. Poor Dani.'],
  [
    () => !S.f.papers && !S.f.mirror,
    "Dani wants to know who won the karaoke. Why did people keep staring at my forehead? There's a mirror in my room.",
  ],
  [() => !S.f.papers, 'Dani won the karaoke. I should admit it, and get those papers.'],
  [() => !has('joint'), 'Weed, papers, card. To the coffee table!'],
  [() => !S.f.shades, 'I need fire, and the neighbour smokes. But that sun... who has my sunglasses?'],
  [() => !S.f.lighter, 'Madame Colette has a lighter. And I appear to be carrying her cat.'],
  [() => true, 'Joint. Lighter. Balcony chairs. Go, go, go.'],
];
