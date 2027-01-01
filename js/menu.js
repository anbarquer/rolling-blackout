// The main menu, and how each chapter opens.
import { run } from './engine/actions.js';
import { card } from './engine/card.js';
import { me, talk } from './engine/dialogue.js';
import { clean } from './engine/language.js';
import { draw, pan, stand } from './engine/stage.js';
import { $, S, STARTS, in4, in5, in6, load, since2, since3, ui } from './engine/state.js';
import { forgetWalk } from './engine/walk.js';
import { theEnd } from './story/chapter6.js';

const INTRO = clean($('cp'));

export const menu = () =>
  S.f.end
    ? theEnd()
    : in6()
    ? card(
        'Take Me to Your Dealer',
        'Two aliens want the strongest weed on Earth, and you know a guy.',
        'Keep going',
        true
      )
    : in5()
    ? card(
        'Lights Out',
        'The whole city is dark, and everyone you like is stuck somewhere in it.',
        'Keep going',
        true
      )
    : in4()
    ? card(
        'Get a Life',
        'It is Tuesday, you are late, and you have no idea where you work.',
        'Keep going',
        true
      )
    : since3()
    ? card(
        'Reliving the Past',
        'Someone was listening when you sang, and your phone is dead.',
        'Keep going',
        true
      )
    : since2()
    ? card(
        'Slimy, Yet Satisfying',
        'Your stomach is making demands, and the kitchen contains one lentil.',
        'Keep going',
        true
      )
    : card('Rolling Blackout', INTRO, S.n ? 'Keep going' : 'Get out of bed', true);

export const begin = state => {
  if (S.f.end) state ??= STARTS[0][1](); // the game is over: start again
  if (state) {
    load({ met: [], ...state });
    ui.sel = null;
    ui.looking = false;
    ui.face = 1;
    ui.turn++;
    forgetWalk();
  }
  $('card').hidden = true;
  $('game').classList.remove('menu');
  $('stage').inert = false;
  draw();
  stand();
  pan(S.x);
  if (in6()) {
    if (!S.f.ran) {
      S.f.ran = true;
      run(() =>
        talk(
          'me',
          'Where am I? And why is everything humming?',
          'zib',
          'HUMAN! TAKE US TO YOUR DEALER!',
          'me',
          'My WHAT?',
          'zab',
          'We smelled the smoke from your roof. We were on Saturn.',
          'zib',
          'We have searched the whole galaxy for good weed. Mars: dust. Venus: a headache. Saturn: all rings, no buds.',
          'zab',
          'We are desperate. Look at our eyes.',
          'me',
          "I know those eyes. I've owned those eyes.",
          'zib',
          'Find us the strongest weed on this planet, and we will take you home.'
        )
      );
    }
  } else if (in5()) {
    if (!S.f.ran) {
      S.f.ran = true;
      run(() =>
        talk(
          'me',
          "Wow. That weed is STRONG. One puff in the boss's office, and now I'm in the lift at home.",
          'ingrid',
          "I don't even work there. I was in my own living room. All I did was breathe.",
          'me',
          "Even Kevin's here. And Kevin doesn't smoke.",
          'parrot',
          'I INHALED!',
          'me',
          'Who turned off the lights?',
          'ingrid',
          'Everything stopped. The lift, the lights, the whole street.',
          'parrot',
          'THIS IS THE END! GOODNIGHT!',
          'me',
          'Out of order since 2009. Of all the places in the world, batch nine picked THIS one.',
          'ingrid',
          "And Dani's karaoke tie-breaker was about to start. Where's your tie? And where's MY blazer?",
          'me',
          "Batch nine kept the suit. At least I've got my bathrobe back. And the shoes.",
          'ingrid',
          'Get us out of here, bathrobe.'
        )
      );
    }
  } else if (in4()) {
    if (!S.f.ran) {
      S.f.ran = true;
      run(() =>
        talk(
          'me',
          "I'm late! I'm late for... for...",
          'me',
          'What do I actually do for a living?',
          'ingrid',
          "Don't look at me.",
          'me',
          "My work pass will know. It's in my denim jacket, at home.",
          'me',
          "And I can't go in a bathrobe. I need a jacket, a tie and proper shoes. By now, basically."
        )
      );
    }
  } else if (since3()) {
    if (!S.f.told) {
      S.f.told = true;
      run(() =>
        talk(
          'naomi',
          'Hey, bathrobe! A girl was at the window while you sang. Laughing. Then crying. Then laughing.',
          'naomi',
          "She said: 'Tell the bathrobe to charge its phone.'",
          'me',
          '...Ingrid.',
          'yusuf',
          'The ex?',
          'me',
          "The ex. And my phone's in my nightstand, dead since yesterday.",
          'me',
          "Dani's gone home to lie down. I kept half the kebab, because a promise is a promise."
        )
      );
    }
  } else if (since2()) {
    if (!S.f.hungry) {
      S.f.hungry = true;
      run(() =>
        talk(
          'me',
          'I have never been this hungry. I could eat the sofa.',
          'dani',
          "I'm on the sofa.",
          'me',
          'I need real food. Hot, wrapped, and bad for me. And I have no money at all.'
        )
      );
    }
  } else if (!S.n)
    run(() =>
      me(
        'Ow. Ow. Ow. Who put a drum kit in my skull?',
        'I need an ibuprofen, and some water to wash it down.',
        'I need a joint. For that I need weed, papers, a filter and fire.',
        'I have... let me check... none of those.'
      )
    );
};
