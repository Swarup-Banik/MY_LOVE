/**
 * =====================================================================
 *  EDIT EVERYTHING PERSONAL RIGHT HERE
 *  Names, captions, memories, reasons, and the final letter.
 *  Drop your photos into /public/photos/ and optional music into /public/music.mp3
 * =====================================================================
 */
export const CONTENT = {
  recipient: 'Laura',
  sender: 'Segawa',
  title: 'For Laura — A Night-to-Sunrise Journey',

  // Optional background music placed at /public/music.mp3
  music: {
    src: '/music.mp3',
    labelOn: 'Mute music',
    labelOff: 'Play music',
  },

  loading: {
    eyebrow: 'A little film made just for you',
    caption: 'Preparing the night sky...',
  },

  scenes: {
    torii: {
      eyebrow: 'Stop 01 · Midnight Shrine',
      headline: 'Laura, I made you a little world.',
      sub: 'Scroll slowly to walk through the gate with me.',
    },

    sakura: {
      eyebrow: 'Stop 02 · Sakura Path',
      headline: 'You make ordinary days feel special.',
      sub: 'Every quiet walk beside you turns into my favorite memory.',
    },

    train: {
      eyebrow: 'Stop 03 · Night Train Through Tokyo',
      headline: 'Passing lights, favorite moments.',
      memories: [
        {
          id: 'mem-1',
          caption: '[MEMORY 1]',
          note: 'Replace with your photo in /public/photos/memory-1.jpg',
          src: '/photos/memory-1.jpg',
          time: '23:14',
        },
        {
          id: 'mem-2',
          caption: '[MEMORY 2]',
          note: 'Replace with your photo in /public/photos/memory-2.jpg',
          src: '/photos/memory-2.jpg',
          time: '00:42',
        },
        {
          id: 'mem-3',
          caption: '[MEMORY 3]',
          note: 'Replace with your photo in /public/photos/memory-3.jpg',
          src: '/photos/memory-3.jpg',
          time: '02:08',
        },
      ],
    },

    lanterns: {
      eyebrow: 'Stop 04 · Lantern Festival',
      headline: 'Tap each lantern to release a wish.',
      hint: 'Each floating glow holds one reason I love you.',
      reasons: [
        '[REASON 1]',
        '[REASON 2]',
        '[REASON 3]',
        '[REASON 4]',
        '[REASON 5]',
      ],
      allReleased: 'Every wish is in the sky now — just keep scrolling.',
    },

    fuji: {
      eyebrow: 'Stop 05 · Mount Fuji at Sunrise',
      headline: "I'd choose you in every season.",
      sub: 'From winter nights to warm spring mornings.',
    },

    surprise: {
      eyebrow: 'Final Stop · For You',
      prompt: 'Press and hold the seal to open',
      holding: 'Keep holding...',
      replay: 'Replay Journey',
      signature: 'Forever yours,\nSegawa',
      letter: `My love, ❤️

If there's one wish I could make every Christmas, it would be to spend it with you. Not just this Christmas, but every Christmas for the rest of our lives.

I want to share every little moment with you — decorating the Christmas tree, watching the lights sparkle, exchanging gifts, laughing over silly things, and making beautiful memories together. I don't need every Christmas to be perfect; I just want you to be a part of it.

Years may pass, seasons may change, and Christmas mornings may come and go, but I hope that every year, no matter where life takes us, I get to look beside me and find you there.

Because honestly, the most beautiful Christmas gift I could ever ask for isn't something wrapped under a tree. It's you.

I want a lifetime of Christmases with you, my love. This year, next year, and every year after that. ❤️🎄`,
    },
  },

  stops: [
    { id: 'scene-1', label: 'Shrine' },
    { id: 'scene-2', label: 'Sakura' },
    { id: 'scene-3', label: 'Tokyo' },
    { id: 'scene-4', label: 'Lanterns' },
    { id: 'scene-5', label: 'Fuji' },
    { id: 'scene-6', label: 'Letter' },
  ],
};
