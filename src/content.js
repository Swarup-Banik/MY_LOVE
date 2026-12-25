/**
 * =====================================================================
 *  EDIT EVERYTHING PERSONAL RIGHT HERE
 *  Names, captions, memories, reasons, interactive surprises & letter.
 *  Drop photos into /public/photos/ and optional music into /public/music.mp3
 * =====================================================================
 */
export const CONTENT = {
  recipient: 'Laura',
  sender: 'Segawa',
  initials: 'S ♥ L',
  title: 'For Laura — A Night-to-Sunrise Journey',

  // Optional background music placed at /public/music.mp3
  music: {
    src: '/music.mp3',
    labelOn: 'Mute sound',
    labelOff: 'Turn on sound',
  },

  loading: {
    eyebrow: 'A little film made just for you',
    caption: 'Preparing the night sky...',
  },

  // Sweet editable messages & hints for every scene's interactive surprise
  surprises: {
    torii: {
      hint: 'Tap the bell to make a wish',
      spellName: 'LAURA',
      message: 'Every wish I make starts with your name.',
    },
    sakura: {
      hint: 'Catch a glowing petal',
      compliments: [
        'Your laugh is my favorite sound in the world.',
        'You make even quiet moments glow.',
        'You are effortlessly kind and endlessly lovely.',
        'My favorite place is right beside you.',
        'You turn ordinary days into soft poetry.',
      ],
    },
    train: {
      hint: 'Tap a window to bring it alive',
    },
    lanterns: {
      hint: 'Tap each lantern to release a wish',
    },
    fuji: {
      hint: 'Drag the sun up to wake the morning',
      message: 'Good morning, my love',
    },
    bamboo: {
      hint: 'Brush the bamboo for a wish tag',
      wish: 'May we always have quiet mornings, warm tea, and hands held tight.',
    },
    kyoto: {
      hint: 'Tap to open the umbrella',
      message: 'Rain or shine, I am always right here with you.',
    },
    onsen: {
      hint: 'Wipe away the steam',
      hiddenMessage: 'You are my warmth on every cold night.',
    },
    seaside: {
      hint: 'Tap the floating bottle',
      noteTitle: 'A note washed ashore',
      note: 'If I could bottle up one feeling forever, it would be watching the sunset with you. — Segawa',
    },
    fireflies: {
      hint: 'Press & hold to gather the fireflies',
      message: 'My whole heart lights up for you.',
    },
    autumn: {
      hint: 'Tap the box to draw a fortune',
      fortunes: [
        { rank: 'Great Blessing', text: 'A thousand cozy memories await us this year.' },
        { rank: 'Sweet Fate', text: 'Every season with you will be better than the last.' },
        { rank: 'Bright Luck', text: 'The person holding this phone is deeply, hopelessly loved.' },
        { rank: 'Golden Joy', text: 'More laughter, late-night talks, and warm Christmases ahead.' },
      ],
    },
    fireworks: {
      hint: 'Tap the sky to light up our initials',
    },
    wisteria: {
      hint: 'Touch a glowing blossom',
      memoryTitle: 'Our First Memory',
      memoryText: '[Edit with the story of the first moment you knew you loved her.]',
    },
    stars: {
      hint: 'Tap the glowing stars to connect the heart',
      message: 'Written in every star, it was always you.',
    },
  },

  scenes: {
    torii: {
      eyebrow: 'Stop 01 · Midnight Shrine',
      headline: 'Laura, I made you a little world.',
      sub: 'Swipe or scroll to travel through the gate with me.',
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
        'I WISH U AMAZING HEALTH MY CUTIEEE PIEE 💗',
        'I WISH THAT ALL UR DREAM COMES TRUE ❤️',
        'I WISH THAT U WILL ALWAYS KEEP SMILING ><',
        "I WISH U THAT I'D ALWAYS BE THERE TO SUPPORT AND BE THERE FOR U 💖",
        'I WISH THE THAT WE COULD SPEND OUR TIME LIKE THIS FOREVER 💖',
      ],
      allReleased: 'Every wish is in the sky now — swipe on when ready.',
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
