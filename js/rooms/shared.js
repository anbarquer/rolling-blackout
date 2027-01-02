// Things that appear in more than one room.
import { fx } from '../engine/audio.js';
import { me, talk } from '../engine/dialogue.js';
import { drop, take } from '../engine/inventory.js';
import { draw } from '../engine/stage.js';
import { S, since2 } from '../engine/state.js';
import { askColette, askDani, giveCat } from '../story/chapter1.js';
import { askNaomi, askYusuf, giveHalf, giveLighter, giveSock } from '../story/chapter2.js';
import { askIngrid, giveLentil, giveMint, leash } from '../story/chapter3.js';
import { askNovak } from '../story/chapter4.js';

export const things = {
  dani: {
    n: () => (S.f.awake ? 'Dani' : 'Dani, asleep'),
    x: 380,
    look: () =>
      me(
        S.f.awake
          ? 'Dani. Flatmate, champion, awake. In that order.'
          : 'My flatmate, Dani. Snoring in tune, which is annoying.'
      ),
    use: async () => {
      if (S.f.awake) return askDani();
      await talk(
        'me',
        'Dani. Dani! Do you have any papers?',
        'dani',
        'Mmf... encore...',
        'me',
        "Nothing. It'll take something hot and strong to wake Dani."
      );
    },
    on: {
      half: giveHalf,
      condom: () => talk('dani', "I'm proud of you. Genuinely."),
      coffee: async () => {
        if (S.f.awake) return me('One is enough.');
        drop('coffee');
        S.f.awake = true;
        draw();
        await talk(
          'dani',
          'Is that... coffee?',
          'dani',
          'This is the worst coffee I have ever had. Thank you.',
          'me',
          'I need to ask you something.'
        );
        await askDani();
      },
      mug: () => me("An empty mug won't wake anybody. I'd need something hot in it."),
      kettleHot: () => me('Pour boiling water on Dani? I need the papers AND a flatmate.'),
      cat: () => me("Put the cat on Dani's face? Tempting. But he has an owner to get back to."),
    },
  },

  cat: {
    n: 'a cat on the fridge',
    x: 740,
    look: "That isn't our cat. He doesn't seem to know that.",
    use: () => talk('cat', 'Hsss.', 'me', "He won't come down for me. I'd need to bribe him."),
    on: {
      fish: async () => {
        drop('fish');
        S.f.cat = true;
        take('cat');
        draw();
        await talk(
          'me',
          'Psst. Anchovy?',
          'cat',
          'Prrrrrp.',
          'me',
          "I have a cat now. His tag says 'Bijou, balcony next door'."
        );
      },
    },
  },

  colette: {
    n: 'Madame Colette',
    x: 610,
    look: "Madame Colette, next door. Eighty-one years old and cooler than I'll ever be.",
    use: askColette,
    on: {
      condom: () => talk('colette', 'Very good. Now put it away, the cat is watching.'),
      half: () => talk('colette', 'At my age? That would finish me.'),
      cat: giveCat,
      lighter: () => (since2() ? giveLighter() : talk('colette', 'Back already? Use it first, my love.')),
      dead: () => talk('colette', 'That is dead, my love. Bury it.'),
      joint: () => talk('colette', 'Oh, good. Light it over there, by the chairs, so I can judge it.'),
      coffee: () => talk('colette', 'You want to kill me? Give that to someone who is asleep.'),
      fish: () => talk('colette', 'Not for me. But my Bijou would sell this building for one of those.'),
    },
  },

  naomi: {
    n: 'Naomi',
    x: () => ({ shop: 360, metro: 350 }[S.room] || 300),
    look: () =>
      me(S.f.crowd ? 'Naomi. Two socks, one dream.' : 'Naomi, a busker. Three chords and one sock.'),
    use: askNaomi,
    on: {
      sock: giveSock,
      cable: leash,
      mint: () => talk('naomi', "For me? No, that's for Yusuf's tea. Off you go."),
      mic: () => talk('naomi', "I'm acoustic, darling. It's a lifestyle."),
      token: () => talk('naomi', "Karaoke? That's my competition."),
      lighter: () => talk('naomi', 'No fire. Manager is scared of it. So is my hair.'),
    },
  },

  dog: {
    n: "Naomi's dog",
    x: () => ({ shop: 360, metro: 350 }[S.room] || 560),
    look: 'He has the eyes of someone who has eaten a sock.',
    use: () => talk('dog', 'Woof.', 'me', 'Good boy. You smell like my flat.'),
    on: {
      cable: leash,
      half: () => talk('dog', '*hungry stare*', 'me', "Not for you. This one has Dani's name on it."),
      sock: () => talk('dog', '*hungry stare*', 'me', "No! That's how we got here. It's for Naomi."),
    },
  },

  yusuf: {
    n: 'Yusuf',
    x: 600,
    look: "Yusuf. He's worked here since before the street.",
    use: askYusuf,
    on: {
      mint: giveMint,
      half: () => talk('yusuf', "I don't do refunds. I do napkins."),
      condom: () => talk('yusuf', 'Congratulations. Not on my counter.'),
      token: () => talk('yusuf', "I don't take tokens. The machine does."),
      mic: () => talk('yusuf', 'A microphone! Plug it into the machine, not into me.'),
      lighter: () => talk('yusuf', "A fine lighter. Isn't that Colette's? Give it back. Trust me."),
      sock: () => talk('yusuf', 'No. Not in my shop. Not again.'),
    },
  },

  novak: {
    n: 'Novak',
    x: 330,
    look: () =>
      me(
        S.f.novak
          ? 'Novak, fast asleep at his desk. And nobody minds!'
          : "The name plate says 'Novak'. He has the eyes of someone who heard a buzzer at midnight."
      ),
    use: askNovak,
    on: {
      milk: async () => {
        drop('milk');
        S.f.novak = true;
        fx('drink');
        draw();
        await talk(
          'novak',
          'For me? Glug. Glug. ...Oh. I can see colours again.',
          'novak',
          'You were here at nine. I saw you. I see EVERYTHING.',
          'me',
          'Novak, you are a hero.',
          'novak',
          "I'm going to file things. I'm going to file ALL the... Zzz."
        );
      },
      badge: () => talk('novak', "Don't show me. Show the machine."),
      card: () => talk('novak', '8:58? Hm. Nice umbrella work.'),
    },
  },

  ingrid: {
    n: 'Ingrid',
    x: 440,
    look: 'Ingrid. Same smile. She cut her hair. Notice the hair. Say something about the hair.',
    use: askIngrid,
    on: {
      lentil: giveLentil,
      condom: () => talk('ingrid', 'Straight to the point! Put it away for now. Talk to me first.'),
      blanket: () => talk('ingrid', "I'm not cold. But the parrot looks like he needs a bedtime."),
    },
  },

  parrot: {
    n: () => (S.f.cover ? 'Kevin, covered' : 'a parrot'),
    x: 800,
    look: () =>
      me(
        S.f.cover
          ? "Kevin's asleep. Or he's plotting."
          : 'Kevin, the parrot. He never blinks. He never forgets, either.'
      ),
    use: () =>
      S.f.cover
        ? talk('parrot', 'I CAN STILL HEAR YOU!')
        : talk('parrot', 'ONLY A LENTIL! ONLY A LENTIL!', 'me', "He's been holding on to that."),
    on: {
      blanket: async () => {
        drop('blanket');
        S.f.cover = true;
        draw();
        await talk('parrot', 'WHO TURNED OFF THE...', 'me', 'Goodnight, Kevin.');
      },
      lentil: () => talk('parrot', 'EVIDENCE!', 'me', "It isn't for you, Kevin."),
    },
  },
};
