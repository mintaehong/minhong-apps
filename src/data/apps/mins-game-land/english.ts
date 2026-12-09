import type { AppTranslation } from '../../../types/app'
import config from './config'

const screenshotPath = '/images/apps/mins-game-land/screenshots/en/'

export default {
  banner: '/images/apps/mins-game-land/banner-en.png',
  category: "Casual Games · Mini-Games",
  slogan: "Turn idle moments into fun!",
  shortDescription: "Your own little arcade, wherever you are. Jump into a variety of mini-games and see if you can beat your personal best!",
  description: [
    "Waiting for the bus, winding down before bed, or taking a quick break? We built MIN's GAME LAND to make those spare moments more fun.",
    "MIN's GAME LAND brings a variety of mini-games together in one app. Test your reflexes, give your brain a workout, or enjoy a game that brings back memories.",
    "Simple rules and easy controls make it quick for anyone to get started. Play a quick round or see if you can beat your own high score.",
    "We'll keep adding new games to give you more to play.",
  ].join('\n\n'),
  features: [
    "One app, plenty to play",
    "Easy for anyone to pick up",
    "Quick, low-pressure play",
    "A challenge against yourself",
    "An arcade that keeps growing",
  ],
  featureDetails: [
    "Enjoy a variety of mini-games in one place without installing them separately.",
    "Intuitive controls and simple rules let you jump straight into a game.",
    "Enjoy a quick round whenever you have a little time to spare.",
    "Beat your personal best and enjoy that small sense of achievement.",
    "We'll keep adding mini-games and new ways to play.",
  ],
  developmentStory: [
    "We wanted to build a little arcade that anyone could enjoy at their own pace.",
    "We brought the fun of the mini-games we played as kids and the small joys of everyday life together in one app.",
    "Our goal is to make an app you think of when you're bored and that can bring you a smile, even for a moment.",
  ],
  screenshots: [
    { src: screenshotPath + 'home.png', alt: 'Mini-game selection on the MIN’s GAME LAND home screen' },
    { src: screenshotPath + 'office.png', alt: 'Office Sneak gameplay with the Hide Your Phone prompt' },
    { src: screenshotPath + 'number-baseball.png', alt: 'Number Baseball guess history and keypad' },
    { src: screenshotPath + 'bridge.png', alt: 'Stepping Stones personal best screen' },
    { src: screenshotPath + 'memory.png', alt: 'Remember It? board showing numbered memory tiles' },
  ],
  seo: {
    title: "MIN's GAME LAND - Mini Games Collection",
    description: 'Discover a collection of fun and casual mini-games. Play anytime, challenge your high scores, and enjoy your own little arcade.',
    keywords: config.seo.keywords,
  },
  instructions: [],
  faq: [
    { question: "What is MIN's GAME LAND?", answer: "It's a collection of casual mini-games in one app. Anyone can jump in and enjoy a quick round." },
    { question: "Is it free to play?", answer: "Yes. MIN's GAME LAND is free to play and shows some ads to support the service." },
    { question: "Do I need an account?", answer: "No. You can start playing without signing up or logging in." },
    { question: "Can I play without an internet connection?", answer: "You can play the core mini-games offline. Some features, such as ads, may require an internet connection." },
    { question: "Where are my game records stored?", answer: "Your game scores and personal bests are stored on the device you play on." },
    { question: "What happens to my records if I delete the app or switch devices?", answer: "Records stored on your device may be lost when you delete the app or switch devices, and they may be difficult to recover." },
    { question: "Will you add new games?", answer: "Yes. We plan to keep adding mini-games and improving gameplay and usability in existing games." },
    { question: "Can I suggest a game?", answer: "Of course! If you have an idea or a game you'd like to play, send it to us through Support." },
    { question: "What should I do if I run into an error?", answer: "Try restarting the app or updating it to the latest version. If the issue continues, please contact Support." },
    { question: "What if an ad fails to display or causes a problem?", answer: "If an ad causes an issue or you see an inappropriate ad, please report it through Support." },
  ],
  support: {
    introduction: "Thanks for stopping by MIN's GAME LAND!\n\nWe'd love to hear how we can make the arcade more fun and easier to use.\n\nIf you run into a problem or have an idea for a new game, feel free to get in touch.",
    topics: [
      "Game launch and gameplay issues",
      "Game scores and records",
      "Advertising issues",
      "New mini-game suggestions",
      "Game balance and difficulty",
      "Other feature ideas and feedback",
    ],
    reporting: "When reporting a bug, please include your device model, app version, and what happened so we can look into it.",
    closing: "Your feedback helps make MIN's GAME LAND more fun for everyone.",
  },
} satisfies AppTranslation
