/**
 * LYMIRA — shop collections (categories).
 * -----------------------------------------------------------------------------
 * Order here is the order shown in the shop, the mega-menu and the home page.
 * `id` is used by products.js and by the ?collection= filter in the shop URL.
 * To add a category: copy a block, change id / title / description, save, rebuild.
 */

module.exports = [
  {
    id: 'digital-invitations',
    title: 'Digital Invitations',
    kicker: 'Send something that feels considered',
    description:
      'Editable invitations for weddings, births, birthdays, dinners and the small occasions worth marking. Delivered as digital files you personalise yourself.',
    longDescription:
      'Every invitation is built as an editable template, so names, dates and details are yours to change as many times as you like. Print at home, send by message, or hand to a printer.',
    image: { src: '/assets/images/collections/digital-invitations.svg', alt: 'Editorial still life of a printed LYMIRA invitation on ivory paper' },
    accent: 'emerald',
    featured: true,
  },
  {
    id: 'wellness-self-care',
    title: 'Wellness & Self-Care',
    kicker: 'Small practices, kept',
    description:
      'Gentle, practical resources for rest, reflection and daily care — designed to be used, not admired.',
    longDescription:
      'Nothing here asks you to overhaul your life. These are short practices, prompts and trackers that fit into a real week and still leave a mark on it.',
    image: { src: '/assets/images/collections/wellness-self-care.svg', alt: 'Soft neutral flat lay of a wellness workbook and a ceramic cup' },
    accent: 'sage',
    featured: true,
  },
  {
    id: 'journals-planners',
    title: 'Journals & Planners',
    kicker: 'Pages that hold a life',
    description:
      'Journals, planners and printable pages for people who think better on paper.',
    longDescription:
      'Structured enough to keep you going, open enough to stay yours. Print the pages you need, as often as you need them.',
    image: { src: '/assets/images/collections/journals-planners.svg', alt: 'Open journal with a fountain pen resting on warm ivory linen' },
    accent: 'gold',
    featured: true,
  },
  {
    id: 'life-relationships',
    title: 'Life & Relationship Resources',
    kicker: 'For the conversations that matter',
    description:
      'Conversation decks, reflection kits and honest tools for couples, families and friendships.',
    longDescription:
      'Written for two people at a kitchen table. No jargon, no diagnosis — questions and frameworks that make it easier to say the real thing.',
    image: { src: '/assets/images/collections/life-relationships.svg', alt: 'Two cups of coffee on a table beside a set of printed conversation cards' },
    accent: 'clay',
    featured: true,
  },
  {
    id: 'teaching-activity',
    title: 'Teaching & Activity Resources',
    kicker: 'For educators and parents',
    description:
      'Classroom-ready and kitchen-table-ready activity packs, worksheets and printables.',
    longDescription:
      'Made with teachers and parents in mind: clear layouts, sensible print settings and activities that survive contact with a real room full of children.',
    image: { src: '/assets/images/collections/teaching-activity.svg', alt: 'Printed activity sheets and coloured pencils arranged on a light desk' },
    accent: 'emerald',
    featured: true,
  },
  {
    id: 'wellness-products',
    title: 'Wellness Products',
    kicker: 'Coming next',
    description:
      'Curated physical objects for rest and ritual — in development for a future LYMIRA release.',
    longDescription:
      'The next chapter of LYMIRA moves from the screen into the hand: considered, slow-made objects for the parts of the day you want to protect. Join the list to hear first.',
    image: { src: '/assets/images/collections/wellness-products.svg', alt: 'Minimal ceramic and linen objects arranged on a warm neutral surface' },
    accent: 'sage',
    featured: true,
    comingSoon: true,
  },
];
