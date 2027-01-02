// Plays the whole game at high speed through real clicks, and throws if a step fails. In the browser console, on the game page:
//   (await import('/tests/playthrough.js')).default()
// It starts from a new game, so it replaces your saved one. It plays in the language chosen in the menu.
import { language, tr } from '../js/engine/language.js';

export default async () => {
  const texts = language === 'en' ? {} : (await import(`../js/languages/${language}.js`)).default;
  const shows = (shown, english) =>
    shown.includes(english) || Object.keys(texts).some(t => t.includes(english) && texts[t] === shown);
  const slow = window.setTimeout.bind(window);
  window.setTimeout = (f, t) => slow(f, Math.min(t, 3));
  const nap = () => new Promise(r => slow(r, 8));
  const $ = s => document.querySelector(s);
  const inv = () => [...document.querySelectorAll('[data-i]')].map(b => b.dataset.i);
  const settled = () => document.body.dataset.busy !== '1' || !$('#opts').hidden;
  const settle = async () => {
    for (let i = 0; i < 6; i++) {
      await nap();
      while (!settled()) {
        if (!$('#over button').hidden) $('#over').click(); // 'Game over' waits for you
        await nap();
      }
    }
  };
  const click = async (sel, type = 'click') => {
    const el = $(sel);
    if (!el) throw Error('missing ' + sel + ', pockets: ' + inv());
    el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true }));
    // walking is timed by distance, so wait for the action itself to start and end
    await settle();
  };
  const h = id => click(`[data-h="${id}"]`);
  const use = async (item, id) => {
    await click(`[data-i="${item}"]`);
    await h(id);
  };
  const join = async (a, b) => {
    await click(`[data-i="${a}"]`);
    await click(`[data-i="${b}"]`);
  };
  const say = async t => {
    const b = [...document.querySelectorAll('#opts button')].find(b => shows(b.textContent, t));
    if (!b) throw Error('no choice: ' + t);
    b.click();
    await settle();
  };
  const want = (...items) => {
    for (const i of items) if (!inv().includes(i)) throw Error('expected ' + i + ', got ' + inv());
  };
  const no = (...items) => {
    for (const i of items) if (inv().includes(i)) throw Error('should not have ' + i);
  };
  // The first click only shows the chapter, the second one starts it.
  const chapter = async id => {
    const saved = localStorage.getItem('rolling-blackout'),
      name = id === '#fresh' ? 'Rolling Blackout' : id === '#five' && 'Lights Out';
    $(id).click();
    await settle();
    if ($('#card').hidden || $('#ct').textContent !== tr(name)) throw Error('the first click should show the chapter');
    if (localStorage.getItem('rolling-blackout') !== saved) throw Error('showing a chapter should not touch the save');
    $(id).click();
    await settle();
  };
  try {
    const locked = $('#three').disabled;
    await chapter('#fresh');

    // the menu stops a walk, and one click on a chapter loses nothing
    $('[data-h="toLiving"]').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    $('#again').click();
    await settle();
    if ($('#card').hidden || !$('[data-h="jacket"]')) throw Error('the menu should stop the walk');
    $('#fresh').click();
    await settle();
    if ($('#card').hidden || $('#fresh').textContent !== tr('Lose your progress?'))
      throw Error('a chapter should ask before it loses your progress');
    $('#go').click();
    await settle();

    await h('jacket');
    want('flyer', 'dead');
    await h('water'); // not without the pill
    await h('nightstand');
    no('pill'); // the box is empty
    await h('toLiving');
    await h('toBalcony');
    if (!$('[data-h="toBalcony"]')) throw Error('balcony should need sunglasses');
    await h('fuse');
    await h('pizza');
    want('fish');
    await h('toKitchen');
    await h('bin');
    await say('paper ball');
    await say('Eyes closed');
    await h('bin');
    await say('Have a rummage');
    want('pill');
    await h('freezer');
    no('ice');
    await use('fish', 'cat');
    want('cat');
    await h('freezer');
    want('ice');
    await h('base');
    want('kettle');
    await use('kettle', 'sink');
    want('kettleFull');
    await use('kettleFull', 'base');
    no('kettleHot'); // no power yet
    await use('ice', 'sink');
    no('ice');
    await h('mug');
    await use('mug', 'jar');
    want('mugCoffee');
    await h('toLiving2');
    await h('karaoke');
    await h('fuse');
    await h('toKitchen');
    await use('kettleFull', 'base');
    want('kettleHot');
    await use('kettleHot', 'sink');
    want('weed', 'kettleHot');
    await join('kettleHot', 'mugCoffee');
    want('coffee');
    no('kettleHot');
    await h('toLiving2');
    await use('coffee', 'dani');
    await say('rolling papers');
    await say('I did');
    no('papers'); // wrong answer
    await say('resting');
    await h('toBed');
    await h('mirror');
    await h('teddy');
    await use('pill', 'water');
    no('pill');
    await h('toLiving');
    await h('dani');
    await say('rolling papers');
    await say('forehead');
    want('papers');
    await say('resting');
    await use('papers', 'table');
    await say('tulip');
    want('joint');
    no('weed', 'papers', 'flyer');
    await h('toBalcony');
    await click('#sing');
    await click('#smoke'); // the same as the chairs, now that there is a joint
    want('joint'); // no fire yet
    await use('cat', 'colette');
    want('lighter');
    no('cat', 'dead');
    await join('joint', 'lighter');
    if ($('#card').hidden || $('#ct').textContent !== tr('Slimy, Yet Satisfying'))
      throw Error('chapter 1 has no ending');

    if ($('#two').disabled) throw Error('chapter 2 should be open now');
    if ($('#three').disabled !== locked) throw Error('chapter 3 should not open before you reach it');

    // chapter 2
    $('#go').click();
    await settle();
    want('lighter');
    await h('toKitchen');
    await h('toLanding');
    await h('toStreet');
    if ($('[data-h="naomi"]')) throw Error('dark stairs should block the way');
    await h('switch');
    await h('toStreet');
    if ($('[data-h="naomi"]')) throw Error('light should not stay on');
    await h('toKitchen2');
    await h('toLiving2');
    await h('pizza');
    want('crust');
    await h('karaoke');
    want('mic');
    await h('toBed');
    await h('nightstand');
    want('sock', 'token');
    await h('jacket');
    no('flyer', 'dead'); // chapter 1 items must not come back
    await h('toLiving');
    await h('toKitchen');
    await h('toLanding');
    await use('crust', 'switch');
    no('crust');
    await h('toStreet');
    await h('naomi');
    await say('watch me');
    await say('later');
    await h('toShop');
    await h('yusuf');
    await say('any other way');
    await say('back');
    await use('mic', 'machine');
    await use('token', 'machine');
    no('mic', 'token');
    await h('machine');
    if (!$('#opts').hidden) throw Error('should need an audience');
    await h('toStreet2');
    await use('sock', 'naomi');
    no('sock');
    await h('toShop');
    await h('machine');
    if (!$('#opts').hidden) throw Error('should need a voice');
    await h('toStreet2');
    await h('toLanding2');
    await h('toKitchen2');
    await h('toLiving2');
    await h('toBalcony');
    await use('lighter', 'colette');
    no('lighter');
    await h('toLiving3');
    await h('toKitchen');
    await h('toLanding');
    await h('toStreet');
    await h('toShop');
    await h('machine');
    await say('potatoes'); // wrong rhyme: same line again
    await say('bathrobe on');
    await say('looking back');
    await say('roll it up');
    if ($('#card').hidden || $('#ct').textContent !== tr('Reliving the Past'))
      throw Error('chapter 2 has no ending');

    // chapter 3
    const here = id => !!$(`[data-h="${id}"]`);
    $('#go').click();
    await settle();
    want('half');
    await h('yusuf');
    await say('strip paint');
    await say('Goodnight');
    await h('naomi');
    await say('for a walk');
    await say('Goodnight');
    await h('toStreet2');
    await h('corner');
    if (here('buzzer')) throw Error('should not know the address yet');
    await h('toPark');
    if (here('statue')) throw Error('park should need the dog');
    await h('toPharmacy');
    await h('jensen');
    no('condom');
    await h('toStreet3');
    await h('toLanding2');
    await h('toKitchen2');
    await h('cupboard');
    want('lentil');
    await h('toLiving2');
    await use('half', 'dani');
    want('charger');
    no('half');
    await h('karaoke');
    want('cable');
    await h('toBed');
    await use('charger', 'nightstand');
    no('charger');
    await h('toLiving');
    await h('toKitchen');
    await h('toLanding');
    await h('toStreet');
    await h('corner');
    await h('buzzer');
    await say('Novak');
    await h('buzzer');
    await say('lentil');
    await h('toIngrid');
    if (here('ingrid')) throw Error('door should need a condom and fresh breath');
    await h('toStreet4');
    await h('toPharmacy');
    await h('jensen');
    await say('special evening');
    await say('raincoat');
    await say('CONDOMS');
    no('condom');
    await h('campaign');
    await h('scale');
    await h('pigeon2');
    await h('jensen');
    await say('Blue'); // wrong box
    no('condom');
    await h('jensen');
    await say('Pink');
    await say('Top shelf');
    await say('The third one');
    want('condom');
    await h('toStreet3');
    await h('corner');
    await h('buzzer');
    await say('lentil');
    await h('toIngrid');
    if (here('ingrid')) throw Error('door should need fresh breath');
    await h('toStreet4');
    await h('toShop');
    await use('cable', 'dog');
    no('cable');
    if (here('dog')) throw Error('dog should be on the lead');
    await h('toStreet2');
    await h('corner');
    if (here('buzzer')) throw Error('dog should not come to Ingrid');
    await h('toPark');
    await h('stick');
    await use('stick', 'dog2');
    await say('pond');
    want('stick');
    no('mint');
    await h('toStreet5');
    if (!here('statue')) throw Error('should clean up first');
    await h('dispenser');
    await use('bag', 'poop');
    no('bag');
    await use('stick', 'dog2');
    await say('bushes');
    want('mint');
    await h('toStreet5');
    await h('toShop');
    await h('naomi');
    if (!here('dog')) throw Error('dog should be back');
    await use('mint', 'yusuf');
    no('mint');
    await h('toStreet2');
    await h('corner');
    await h('buzzer');
    await say('lentil');
    await h('toIngrid');
    await h('ingrid');
    await say('wrong');
    await say('moment');
    await h('player');
    await say('Ciao Marina');
    await h('sofa2');
    await use('blanket', 'parrot');
    await use('lentil', 'ingrid');
    no('lentil');
    await h('ingrid');
    no('condom');
    if ($('#card').hidden || $('#ct').textContent !== tr('Get a Life'))
      throw Error('chapter 3 has no ending');

    // chapter 4
    $('#go').click();
    await settle();
    await h('bedroomDoor');
    await h('ingrid');
    await say('jacket');
    await say('tonight');
    await h('bedroomDoor');
    await h('toPorch2');
    await h('buzzer');
    await h('toStreet4');
    await h('toMetro');
    if (here('train')) throw Error('should not travel undressed');
    await h('toShop');
    if (here('yusuf')) throw Error('kebab shop should be closed');
    await h('toLanding2');
    await h('coletteDoor');
    await h('switch');
    want('crust');
    await h('coletteDoor');
    await h('toKitchen2');
    await h('toLiving2');
    await h('dani');
    await say('pull the tie');
    await h('dani');
    await say('my sunglasses'); // you keep those
    await h('toBalcony');
    if (here('colette')) throw Error('balcony should be closed');
    await h('toBed');
    await h('teddy');
    want('teddy');
    await h('toLiving');
    await use('teddy', 'dani');
    no('teddy');
    await h('toKitchen');
    await h('toLanding');
    await h('toStreet');
    await h('toMetro');
    if (here('train')) throw Error('should need the work pass');
    await h('toLanding2');
    await h('toKitchen2');
    await h('toLiving2');
    await h('toBed');
    await h('jacket');
    want('badge');
    await h('toLiving');
    await h('toKitchen');
    await h('toLanding');
    await h('toStreet');
    await h('toMetro');
    const box = $('#scene').getBoundingClientRect();
    $('#scene').dispatchEvent(
      new MouseEvent('click', { bubbles: true, clientX: box.left + box.width * 0.9, clientY: box.top + 2 })
    );
    await settle();
    if (JSON.parse(localStorage.getItem('rolling-blackout')).x !== 410)
      throw Error('walked through the barrier without a ticket');
    await h('train');
    await h('naomi');
    await say('spare ticket');
    await say('good shift');
    want('ticket');
    await use('crust', 'train');
    want('crust'); // barrier still closed
    await use('ticket', 'gate');
    no('ticket');
    await h('train');
    if (here('punch')) throw Error('doors should close');
    await use('crust', 'train');
    no('crust');
    if (!here('punch')) throw Error('should be at the office');
    await h('toMetro2');
    await h('train'); // there and back again
    await use('badge', 'punch');
    no('card');
    await h('toRao');
    if (here('portrait')) throw Error('should need a card');
    await h('umbrella');
    await use('umbrella', 'clock');
    await use('badge', 'punch');
    want('card');
    await h('toMetro2');
    await h('toStreet6');
    await h('toMetro'); // leaving after clocking in must not lock you out
    if (!here('train')) throw Error('locked out of the metro');
    await h('train');
    await h('toRao');
    if (here('portrait')) throw Error('should need Novak');
    await h('novak');
    await say('at nine');
    await say('Hang in');
    await h('coffee3');
    await say('Espresso');
    no('milk');
    await h('coffee3');
    await say('eight sugars');
    await use('milk', 'novak');
    await h('toRao');
    await h('crate');
    if (here('hatch')) throw Error('the box should be off limits');
    await h('rao');
    await say('Nothing.'); // wrong answer: same question again
    await say('prototype');
    await say('encore');
    await say('key relationship');
    await say('no idea');
    await h('toOffice');
    await h('toRao'); // leaving before the test must not lock you out
    await h('crate');
    await say('a minute');
    await click('#smoke'); // the same as the box
    await say('Smoke it');
    if ($('#card').hidden || $('#ct').textContent !== tr('Lights Out'))
      throw Error('chapter 4 has no ending');

    // chapter 5
    $('#go').click();
    await settle();
    await h('panel');
    await h('hatch');
    await h('ingrid');
    await say('pointy');
    await say('fine');
    await use('pin', 'hatch');
    no('pin');
    await h('ingrid');
    await say('lift me');
    want('shoes');
    await say('lift me');
    if (!here('toRoof')) throw Error('should be on the landing');
    await h('lift');
    await h('coletteDoor');
    await h('toRoof');
    await h('onofre');
    no('crank');
    await h('winch');
    await h('toLanding3');
    await h('toKitchen2');
    await h('toLiving2');
    await h('dani');
    await say('Come up');
    await say('touch');
    await h('disco');
    no('disco');
    await h('cushion');
    want('cushion');
    if (here('cushion')) throw Error('the cushion should have left the sofa');
    await h('pizza');
    want('box');
    await h('toKitchen');
    await h('toLanding');
    await h('toStreet');
    await h('toShop');
    await h('yusuf');
    await say('barbecue');
    await say('scraps');
    await say('Keep turning');
    await h('naomi');
    await say('music');
    await say('Stay');
    await use('scrap', 'dog');
    no('scrap');
    if (here('naomi')) throw Error('Naomi should have left');
    await h('toStreet2');
    await h('toLanding2');
    await h('toKitchen2');
    await h('toLiving2');
    await h('dani');
    await say('tie-breaker');
    want('disco');
    if (here('dani')) throw Error('Dani should have left');
    await h('toKitchen');
    await h('toLanding');
    await h('toRoof');
    await use('cushion', 'onofre');
    want('crank');
    await use('crank', 'winch');
    if (!here('ingrid')) throw Error('Ingrid should be free');
    await use('disco', 'wire');
    await use('box', 'bbq');
    await h('toLanding3');
    await use('shoes', 'coletteDoor');
    want('lighter');
    no('shoes');
    await h('toRoof');
    await use('lighter', 'bbq');
    await h('toLanding3');
    await h('toStreet');
    await h('toShop');
    await h('yusuf');
    await say('real fire');
    await h('toStreet2');
    await h('toLanding2');
    await h('toRoof');
    await say('street');
    if (!$('#scene.party')) throw Error('everybody should be dancing');
    await say('salt'); // the first rhyme is wrong
    if ($('#scene.party')) throw Error('the dancing should stop at the draw');
    await say('Quit'); // tests/dead-ends.js makes the other two choices
    if ($('#card').hidden || $('#ct').textContent !== tr('Take Me to Your Dealer'))
      throw Error('chapter 5 has no ending');

    // chapter 6
    $('#go').click();
    await settle();
    await h('toBeam'); // nowhere to go yet
    await h('zib');
    await say('I know a guy');
    await say('Let me think');
    await h('lost');
    want('pencil');
    await h('toBeam');
    await say('place');
    await h('answer');
    await use('pencil', 'answer');
    await h('notice');
    await h('gerald');
    want('leaf');
    await h('spices');
    want('oregano');
    await h('toShip');
    await use('leaf', 'zab');
    no('leaf');
    await h('toBeam');
    await say('police station');
    await h('toEvidence');
    if (!here('brandt')) throw Error('the evidence room should be closed');
    await use('oregano', 'brandt');
    await h('toEvidence');
    if (!here('brandt')) throw Error('oregano is not evidence');
    await join('oregano', 'pencil');
    want('fake');
    await use('fake', 'brandt');
    await h('toEvidence');
    await h('boxes');
    await use('fake', 'jars'); // not without the expert
    no('hug');
    await h('toStation');
    await h('moss');
    await say('strongest');
    await say('Hang in there');
    await h('toEvidence');
    await use('fake', 'jars');
    await say('Dragon');
    no('hug');
    await use('fake', 'jars');
    await say('Hug');
    want('hug');
    no('fake');
    await h('toStation');
    await h('toOut');
    if (!here('duck')) throw Error('Biscuit should not let you leave');
    await h('duck');
    await h('toStation');
    await use('duck', 'biscuit');
    no('duck');
    await h('toOut');
    await use('hug', 'zab');
    no('hug');
    await h('sofa');
    await h('dani');
    if ($('#card').hidden || $('#ct').textContent !== tr('The End')) throw Error('the game has no ending');
    const result = $('#cp').textContent;
    $('#go').click();
    await settle();
    if (!here('nightstand')) throw Error('the game should start again');

    // chapter 5 again, with Yusuf leaving before Naomi: both ways to get the scraps afterwards
    for (const from of ['spit', 'yusuf']) {
      await chapter('#five');
      await h('ingrid');
      await say('pointy');
      await say('fine');
      await use('pin', 'hatch');
      await h('ingrid');
      await say('lift me');
      await say('lift me');
      await use('shoes', 'coletteDoor');
      await h('toKitchen2');
      await h('toLiving2');
      await h('pizza');
      await h('toKitchen');
      await h('toLanding');
      await h('toRoof');
      await use('box', 'bbq');
      await use('lighter', 'bbq');
      await h('toLanding3');
      await h('toStreet');
      await h('toShop');
      await h('yusuf');
      await say('real fire');
      no('scrap');
      if (from === 'yusuf') {
        await h('toStreet2');
        await h('toLanding2');
        await h('toRoof');
      }
      await h(from);
      want('scrap');
      if (from === 'yusuf') {
        await h('toLanding3');
        await h('toStreet');
        await h('toShop');
      }
      await use('scrap', 'dog');
      if (here('naomi')) throw Error('Naomi should have left');
    }
    console.log('PASS', result);
    return 'PASS: ' + result;
  } finally {
    window.setTimeout = slow;
  }
};
