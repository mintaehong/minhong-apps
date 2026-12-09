import type { AppTranslation } from '../../../types/app'

const screenshotPath = '/images/apps/where-did-i-put-it/screenshots/en/'

export default {
  shortDescription: 'Remember where you put things and find them when you need them.',
  description: 'Organize real storage locations such as your home, rooms, and drawers into folders. Record each item with a photo or a name so you can find where you put it later.',
  features: [
    'Create and manage storage locations', 'Organize locations into nested folders', 'Record items with a photo or a name',
    'Search for items', 'See where each item is stored', 'Browse with a photo-first interface',
  ],
  screenshots: [
    { src: screenshotPath + '01_home.png', alt: 'Home screen of Where Did I Put It?' },
    { src: screenshotPath + '02_storage.png', alt: 'Storage overview showing saved locations' },
    { src: screenshotPath + '03_items.png', alt: 'Items recorded in a storage location' },
    { src: screenshotPath + '04_add_item.png', alt: 'Screen for adding an item' },
    { src: screenshotPath + '05_add_space.png', alt: 'Screen for adding a storage location' },
  ],
  instructions: [
    'Open Storage and create a location, such as your home or office.',
    'Add nested locations, such as a room or a drawer, where needed.',
    'Add items and record them with a name or a photo.',
    'Search for an item by name to see where you stored it.',
  ],
  faq: [
    { question: 'Can I add an item without a photo?', answer: 'Yes. You can record an item using just its name.' },
    { question: 'Can I create a location inside another location?', answer: 'Yes. For example, add a bedroom inside Home and a drawer inside Bedroom.' },
    { question: 'How can I find an item I recorded?', answer: 'Search for the item by name to see its saved storage location.' },
    { question: 'How do I report an issue with an ad?', answer: 'If an ad covers part of the app or you see an inappropriate ad, use the support email below. Include your device model, iOS version, app version, and the screen where the issue occurred.' },
  ],
} satisfies AppTranslation
