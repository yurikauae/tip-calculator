/**
 * LYMIRA — product catalogue.
 * -----------------------------------------------------------------------------
 * HOW TO EDIT
 *   - Change a price ....... edit `price` (a number, in AED).
 *   - Put a product live ... set `status: 'available'` and remove `example: true`.
 *   - Hide a product ....... set `status: 'coming-soon'` (it stays visible but
 *                            cannot be added to the cart) or delete the block.
 *   - Add a product ........ copy any block, give it a new unique `slug`.
 *   - Swap an image ........ drop a file into assets/images/products/ and point
 *                            `images[].src` at it. Any path that does not exist
 *                            yet is auto-filled with a branded placeholder.
 *   - Alt text ............. every image needs `alt`. It is read aloud by screen
 *                            readers and shown if the image fails to load.
 *
 * FIELDS
 *   type ........... 'digital' (a file, no physical item ships) or 'physical'
 *   status ......... 'available' | 'coming-soon'
 *   example ........ true marks the product as an example of our direction
 *   canvaEditable .. true shows the "Editable in Canva" badge and guidance
 *   featured ....... true surfaces it on the home page
 */

module.exports = [
  /* ------------------------------------------------ Digital Invitations */
  {
    slug: 'the-velvet-hour-wedding-invitation-suite',
    title: 'The Velvet Hour Wedding Invitation Suite',
    collection: 'digital-invitations',
    type: 'digital',
    status: 'available',
    example: true,
    featured: true,
    price: 89,
    compareAt: 120,
    badge: 'Bestseller in the making',
    canvaEditable: true,
    excerpt:
      'A six-piece invitation suite in emerald and ivory — invitation, details card, RSVP, menu, place card and thank you.',
    description: [
      'The Velvet Hour was drawn for evening weddings: deep emerald, warm ivory and a single line of restrained gold. It is formal without being cold, and it photographs beautifully both printed and on a screen.',
      'The suite arrives as an editable Canva template plus print-ready PDFs. Change every name, date, time and line of wording as often as you need — there is no limit and no extra fee.',
      'Send the digital version by message, or take the print files to any printer. Both are included.',
    ],
    includes: [
      'Main invitation (5x7in / A5)',
      'Details and directions card (5x3.5in)',
      'RSVP card with reply lines (5x3.5in)',
      'Menu card (4x9in)',
      'Place card, printed two-up (3.5x2in)',
      'Thank you card (5x3.5in)',
      'Digital-share versions sized for message and story',
      'A one-page printing guide with paper recommendations',
    ],
    features: [
      { title: 'Edit everything', body: 'Names, dates, wording, colours and spacing are all yours to change in Canva. No design software to buy.' },
      { title: 'Print or send', body: 'Print-ready PDFs at 300dpi with bleed, plus square and vertical files for sending digitally.' },
      { title: 'Two languages of layout', body: 'A generously spaced version and a compact version, for long names and long guest lists.' },
    ],
    specs: [
      { label: 'Format', value: 'Canva template link + PDF (print) + PNG (digital share)' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Editing', value: 'Free Canva account required for the editable files' },
      { label: 'Licence', value: 'Personal use, one event' },
    ],
    images: [
      { src: '/assets/images/products/velvet-hour-1.svg', alt: 'The Velvet Hour invitation printed on ivory card, photographed from above' },
      { src: '/assets/images/products/velvet-hour-2.svg', alt: 'Full suite of Velvet Hour cards laid out in a grid on a linen surface' },
      { src: '/assets/images/products/velvet-hour-3.svg', alt: 'Close detail of gold lettering on the Velvet Hour menu card' },
    ],
    tags: ['wedding', 'invitation', 'canva', 'emerald', 'printable'],
    faqs: [
      { q: 'Can I change the emerald to another colour?', a: 'Yes. Every colour in the Canva file is editable, and the guide shows you where to change them all at once.' },
      { q: 'Do I get a printed sample?', a: 'No — this is a digital product. You receive files, not printed cards.' },
    ],
  },
  {
    slug: 'first-light-arrival-announcement',
    title: 'First Light Arrival Announcement',
    collection: 'digital-invitations',
    type: 'digital',
    status: 'available',
    example: true,
    featured: true,
    price: 45,
    canvaEditable: true,
    excerpt:
      'A soft, quiet announcement for a new arrival — photo and no-photo layouts, ready in minutes.',
    description: [
      'Most arrival announcements shout. This one does not. First Light is built around a lot of white space, one photograph and a short line of text, so the news carries itself.',
      'Two layouts are included: one with a photo frame, one text-only for families who would rather not share an image. Both are editable and both print cleanly.',
    ],
    includes: [
      'Photo announcement (5x7in)',
      'Text-only announcement (5x7in)',
      'Square version for social sharing',
      'Matching thank you note (5x3.5in)',
    ],
    features: [
      { title: 'Photo drop-in', body: 'Drag your image into the frame in Canva — it crops and centres itself.' },
      { title: 'Private by default', body: 'A text-only layout for families who share the news without the picture.' },
    ],
    specs: [
      { label: 'Format', value: 'Canva template link + PDF + PNG' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Personal use' },
    ],
    images: [
      { src: '/assets/images/products/first-light-1.svg', alt: 'First Light announcement card resting on a soft cream blanket' },
      { src: '/assets/images/products/first-light-2.svg', alt: 'Text-only version of the First Light announcement on ivory paper' },
    ],
    tags: ['baby', 'announcement', 'canva', 'printable'],
  },
  {
    slug: 'the-long-table-dinner-invitation',
    title: 'The Long Table Dinner Invitation',
    collection: 'digital-invitations',
    type: 'digital',
    status: 'available',
    example: true,
    price: 39,
    canvaEditable: true,
    excerpt:
      'For supper clubs, birthdays and the Thursday you decided to make into something. Invitation, menu and place cards.',
    description: [
      'The Long Table is for hosting that is warm rather than formal — the dinner you throw because the people are worth it.',
      'Set the menu, name the evening, print the place cards. Fifteen minutes of work for a table that looks like it took a week.',
    ],
    includes: [
      'Dinner invitation (5x7in and digital square)',
      'Menu card (4x9in)',
      'Place cards, six per sheet',
      'Blank table-note card',
    ],
    features: [
      { title: 'Host-speed setup', body: 'Type once — the guest names flow into the place cards automatically.' },
    ],
    specs: [
      { label: 'Format', value: 'Canva template link + PDF + PNG' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Personal use' },
    ],
    images: [
      { src: '/assets/images/products/long-table-1.svg', alt: 'A set dinner table with printed menu cards at each place' },
      { src: '/assets/images/products/long-table-2.svg', alt: 'Close view of a Long Table place card beside a linen napkin' },
    ],
    tags: ['dinner', 'hosting', 'invitation', 'canva'],
  },

  /* ---------------------------------------------- Wellness & Self-Care */
  {
    slug: 'the-reset-week-workbook',
    title: 'The Reset Week Workbook',
    collection: 'wellness-self-care',
    type: 'digital',
    status: 'available',
    example: true,
    featured: true,
    price: 59,
    compareAt: 79,
    badge: 'Most gifted',
    canvaEditable: false,
    excerpt:
      'Seven days, seven short pages. A gentle way to put a week back where you want it.',
    description: [
      'The Reset Week is not a challenge and it is not a cleanse. It is seven short pages — one for each day — that take about ten minutes and ask better questions than most of us ask ourselves on a Tuesday.',
      'Day one clears the noise. Days two to five each take one part of life at a time: energy, money, people, space. Day six is honest. Day seven is a plan you would actually follow.',
      'Print it, or fill it in on a tablet. It is designed to be done again, every few months, and to read differently each time.',
    ],
    includes: [
      '32-page workbook (A4 and US Letter)',
      'Seven daily pages with prompts and a short practice',
      'A one-page week map to keep on your desk',
      'A fillable PDF version for tablets',
    ],
    features: [
      { title: 'Ten minutes a day', body: 'Short by design. A resource you finish is worth more than one you admire.' },
      { title: 'Repeatable', body: 'Undated, so you can run it every quarter without buying it again.' },
      { title: 'Print or tablet', body: 'A print edition and a fillable digital edition, both included.' },
    ],
    specs: [
      { label: 'Format', value: 'PDF (print) + fillable PDF' },
      { label: 'Pages', value: '32' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Personal use' },
    ],
    images: [
      { src: '/assets/images/products/reset-week-1.svg', alt: 'The Reset Week workbook open on a desk with a pen and a cup of tea' },
      { src: '/assets/images/products/reset-week-2.svg', alt: 'Printed pages of the Reset Week workbook fanned out on a neutral surface' },
    ],
    tags: ['wellness', 'workbook', 'reset', 'printable', 'reflection'],
    note:
      'A reflective resource, not therapy or medical advice. If you are struggling, please speak to a qualified professional.',
  },
  {
    slug: 'morning-anchor-ritual-cards',
    title: 'Morning Anchor Ritual Cards',
    collection: 'wellness-self-care',
    type: 'digital',
    status: 'available',
    example: true,
    price: 35,
    canvaEditable: false,
    excerpt:
      'Forty printable cards for the first fifteen minutes of the day. Draw one, do it, get on with your life.',
    description: [
      'Forty cards, each with one small thing to do before the day takes over — a breath, a page, a window opened, a message sent.',
      'Print them on card, cut along the guides and keep them in a stack by the kettle. There is no order and no streak to break.',
    ],
    includes: [
      '40 ritual cards, nine per sheet',
      'Six blank cards to write your own',
      'A simple stand template',
    ],
    features: [
      { title: 'No streaks, no guilt', body: 'Nothing to track and nothing to fail at.' },
    ],
    specs: [
      { label: 'Format', value: 'PDF (print)' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Personal use' },
    ],
    images: [
      { src: '/assets/images/products/morning-anchor-1.svg', alt: 'A stack of printed Morning Anchor cards beside a ceramic cup' },
    ],
    tags: ['wellness', 'morning', 'ritual', 'printable'],
  },
  {
    slug: 'quiet-evenings-wind-down-kit',
    title: 'Quiet Evenings Wind-Down Kit',
    collection: 'wellness-self-care',
    type: 'digital',
    status: 'coming-soon',
    example: true,
    price: 45,
    canvaEditable: false,
    excerpt:
      'An evening kit for closing the day properly — a short practice, a reflection page and a screen-free hour plan.',
    description: [
      'Quiet Evenings is in final design. It gathers what we keep coming back to: a way to close the working day, a page to empty your head onto, and an hour that belongs to you.',
      'Join the list and we will tell you the day it opens.',
    ],
    includes: ['Evening close-down page', 'Screen-free hour plan', 'Reflection sheet, weekly'],
    features: [{ title: 'In development', body: 'Being tested with a small group before release.' }],
    specs: [
      { label: 'Format', value: 'PDF (print) + fillable PDF' },
      { label: 'Availability', value: 'Coming soon' },
    ],
    images: [
      { src: '/assets/images/products/quiet-evenings-1.svg', alt: 'A lamp-lit corner with a notebook and a folded blanket in the evening' },
    ],
    tags: ['wellness', 'evening', 'rest'],
  },

  /* ------------------------------------------------ Journals & Planners */
  {
    slug: 'her-soul-remembered-reflection-journal',
    title: 'Her Soul Remembered Reflection Journal',
    collection: 'journals-planners',
    type: 'digital',
    status: 'available',
    example: true,
    featured: true,
    price: 69,
    badge: 'From the journal',
    canvaEditable: false,
    excerpt:
      'A 90-page reflection journal built from the themes of our Her Soul Remembered writing — identity, healing, and coming back to yourself.',
    description: [
      'This is the journal that grew out of the writing. Ninety pages arranged in five movements: what happened, what it cost, what stayed, what changed, and what you want next.',
      'The prompts are direct without being invasive. There is room to write badly, which is usually where the honest sentences live.',
      'Print the whole book, or print one movement at a time. Nothing is dated, so you can begin on any ordinary Wednesday.',
    ],
    includes: [
      '90-page journal (A5, A4 and US Letter)',
      'Five movements with 12 prompts each',
      'Twenty lined pages for open writing',
      'A short guide on writing without an audience',
    ],
    features: [
      { title: 'Five movements', body: 'A shape to move through rather than a checklist to complete.' },
      { title: 'Print at any size', body: 'A5 for a bound book, A4 or Letter for a binder.' },
      { title: 'Undated', body: 'Start today, or in March. It waits.' },
    ],
    specs: [
      { label: 'Format', value: 'PDF (print) + fillable PDF' },
      { label: 'Pages', value: '90' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Personal use' },
    ],
    images: [
      { src: '/assets/images/products/hsr-journal-1.svg', alt: 'The Her Soul Remembered journal open with handwriting across two pages' },
      { src: '/assets/images/products/hsr-journal-2.svg', alt: 'Printed journal pages stacked beside a pen on a warm ivory desk' },
    ],
    tags: ['journal', 'reflection', 'identity', 'printable'],
    note:
      'A reflective writing resource. It is not therapy, diagnosis or treatment, and it is not a substitute for professional support.',
  },
  {
    slug: 'the-more-planner-undated',
    title: 'The More Planner, Undated',
    collection: 'journals-planners',
    type: 'digital',
    status: 'available',
    example: true,
    featured: true,
    price: 55,
    canvaEditable: true,
    excerpt:
      'A monthly and weekly planner with one uncommon question at its centre: what would make this week feel like more?',
    description: [
      'Most planners optimise. This one asks what you are optimising for. Each month opens with a single page of intent, each week has room for three things that matter and a long list of things that do not.',
      'Undated, so a missed fortnight costs you nothing. Print what you need, when you need it.',
    ],
    includes: [
      'Monthly spread, undated',
      'Weekly spread with a three-priority frame',
      'Daily page, optional',
      'Habit and month-in-review pages',
      'Cover and divider set',
    ],
    features: [
      { title: 'Undated forever', body: 'Buy once, print any year.' },
      { title: 'Editable covers', body: 'Put your own name and year on the cover in Canva.' },
    ],
    specs: [
      { label: 'Format', value: 'PDF (print) + Canva template for covers' },
      { label: 'Sizes', value: 'A4, A5, US Letter' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Personal use' },
    ],
    images: [
      { src: '/assets/images/products/more-planner-1.svg', alt: 'The More Planner weekly spread printed and clipped into a binder' },
      { src: '/assets/images/products/more-planner-2.svg', alt: 'Monthly planner page with a pen resting across it' },
    ],
    tags: ['planner', 'undated', 'canva', 'printable'],
  },
  {
    slug: 'one-line-a-day-printable-journal',
    title: 'One Line a Day Printable Journal',
    collection: 'journals-planners',
    type: 'digital',
    status: 'available',
    example: true,
    price: 29,
    canvaEditable: false,
    excerpt:
      'One line, every day, for a year. The smallest journalling habit that still changes something.',
    description: [
      'A single line takes thirty seconds and survives a hard week. After a year you have something no photo roll gives you: the plain sentence you would have written that day.',
      'Twelve monthly sheets, five years of lines per page if you want to keep going.',
    ],
    includes: ['12 monthly sheets', 'Five-year layout option', 'Cover page'],
    features: [{ title: 'Thirty seconds a day', body: 'Small enough to keep on the days you would drop anything larger.' }],
    specs: [
      { label: 'Format', value: 'PDF (print)' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Personal use' },
    ],
    images: [
      { src: '/assets/images/products/one-line-1.svg', alt: 'A printed one-line-a-day sheet with short handwritten entries' },
    ],
    tags: ['journal', 'habit', 'printable'],
  },

  /* ------------------------------------ Life & Relationship Resources */
  {
    slug: 'say-the-real-thing-conversation-deck',
    title: 'Say the Real Thing Conversation Deck',
    collection: 'life-relationships',
    type: 'digital',
    status: 'available',
    example: true,
    featured: true,
    price: 65,
    badge: 'For two',
    canvaEditable: false,
    excerpt:
      'Ninety printable cards for couples, in four levels — from easy to the questions you have been circling for months.',
    description: [
      'Ninety questions, arranged in four levels so you can choose the depth of the evening. Level one is light. Level four is the conversation you keep almost having.',
      'Written to be answered honestly and heard generously. There are two rules on the instruction card, and they are the whole method.',
      'Print on card, cut along the guides, keep the stack somewhere you will see it.',
    ],
    includes: [
      '90 question cards across four levels',
      'Two instruction cards (the rules, and how to stop)',
      'Ten blank cards',
      'A short guide for the first evening',
    ],
    features: [
      { title: 'Four levels', body: 'You decide how far in you go, together, before you start.' },
      { title: 'A way out', body: 'Every level includes permission to pass. Consent is part of the design.' },
    ],
    specs: [
      { label: 'Format', value: 'PDF (print)' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Personal use' },
    ],
    images: [
      { src: '/assets/images/products/real-thing-1.svg', alt: 'Two people at a table with a spread of printed conversation cards between them' },
      { src: '/assets/images/products/real-thing-2.svg', alt: 'Close view of a single conversation card held in one hand' },
    ],
    tags: ['relationships', 'couples', 'conversation', 'printable'],
    note:
      'A conversation resource for everyday connection. It is not couples therapy or clinical advice.',
  },
  {
    slug: 'the-family-table-connection-kit',
    title: 'The Family Table Connection Kit',
    collection: 'life-relationships',
    type: 'digital',
    status: 'available',
    example: true,
    price: 49,
    canvaEditable: true,
    excerpt:
      'Dinner-table prompts, a weekly family check-in and a simple agreement everyone signs. For households that want to talk more than they scroll.',
    description: [
      'Built for households with children old enough to have opinions. Fifty dinner prompts that work for mixed ages, a fifteen-minute weekly check-in, and a one-page family agreement you write together and stick on the fridge.',
      'It is not a chore chart. It is a way of making the table the place where things get said.',
    ],
    includes: [
      '50 dinner-table prompt cards',
      'Weekly family check-in sheet',
      'Editable family agreement (Canva)',
      'Fridge-sized week card',
    ],
    features: [
      { title: 'Mixed ages', body: 'Prompts that a nine-year-old and a fifteen-year-old can both answer.' },
      { title: 'Editable agreement', body: 'Write your own house rules in Canva and print it big.' },
    ],
    specs: [
      { label: 'Format', value: 'PDF (print) + Canva template' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Personal / single household' },
    ],
    images: [
      { src: '/assets/images/products/family-table-1.svg', alt: 'A family dinner table with printed prompt cards in a small holder' },
    ],
    tags: ['family', 'connection', 'canva', 'printable'],
  },
  {
    slug: 'beginning-again-workbook',
    title: 'Beginning Again Workbook',
    collection: 'life-relationships',
    type: 'digital',
    status: 'coming-soon',
    example: true,
    price: 75,
    canvaEditable: false,
    excerpt:
      'A workbook for rebuilding after a relationship ends — practical, financial and personal, in that order.',
    description: [
      'Beginning Again is in development with a small group of readers. It covers the parts nobody hands you a folder for: the logistics, the money, the shared people, and the slow work of deciding who you are now.',
      'It will be released once that group has finished testing it. Join the list to hear first.',
    ],
    includes: ['Practical checklist', 'Money and admin section', 'Reflection sequence', 'Twelve-week frame'],
    features: [{ title: 'In testing', body: 'Being read and marked up before it is sold.' }],
    specs: [
      { label: 'Format', value: 'PDF (print) + fillable PDF' },
      { label: 'Availability', value: 'Coming soon' },
    ],
    images: [
      { src: '/assets/images/products/beginning-again-1.svg', alt: 'A closed workbook and a set of keys on a bare wooden table' },
    ],
    tags: ['relationships', 'rebuilding', 'workbook'],
    note:
      'A practical and reflective resource. It is not legal, financial or therapeutic advice — please seek qualified professionals for those.',
  },

  /* -------------------------------- Teaching & Activity Resources */
  {
    slug: 'feelings-and-words-activity-pack',
    title: 'Feelings & Words Activity Pack',
    collection: 'teaching-activity',
    type: 'digital',
    status: 'available',
    example: true,
    featured: true,
    price: 49,
    canvaEditable: true,
    excerpt:
      'An emotional-literacy pack for ages 5–9: 30 activity sheets, a feelings wall chart and editable name cards.',
    description: [
      'Made with classroom reality in mind. Thirty activity sheets that print in black and white without losing anything, a colour wall chart for the room, and editable name cards you can fill in once per year.',
      'The vocabulary builds from six feelings to twenty-four across the pack, so a class can grow into it over a term.',
    ],
    includes: [
      '30 activity sheets (A4 and US Letter)',
      'Feelings wall chart, A2 and A3',
      'Editable name and label cards (Canva)',
      'Teacher notes with a suggested term plan',
    ],
    features: [
      { title: 'Prints in black and white', body: 'Designed so the mono print is still legible and still lovely.' },
      { title: 'Classroom licence available', body: 'Contact us for a whole-school licence.' },
    ],
    specs: [
      { label: 'Format', value: 'PDF (print) + Canva template' },
      { label: 'Ages', value: '5–9' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Single classroom' },
    ],
    images: [
      { src: '/assets/images/products/feelings-words-1.svg', alt: 'Activity sheets and coloured pencils spread across a classroom desk' },
      { src: '/assets/images/products/feelings-words-2.svg', alt: 'A feelings wall chart pinned to a classroom noticeboard' },
    ],
    tags: ['teaching', 'children', 'activity', 'canva', 'printable'],
  },
  {
    slug: 'steady-hands-fine-motor-bundle',
    title: 'Steady Hands Fine-Motor Bundle',
    collection: 'teaching-activity',
    type: 'digital',
    status: 'available',
    example: true,
    price: 39,
    canvaEditable: false,
    excerpt:
      'Tracing, cutting and threading sheets for early years — 40 pages that survive a real morning.',
    description: [
      'Forty pages of fine-motor practice for early years: tracing paths, cutting lines, threading patterns and pencil-control mazes, sequenced from simplest to hardest.',
      'Print on ordinary paper, laminate the reusable set, or slide pages into a wipe-clean sleeve.',
    ],
    includes: ['40 practice pages', 'Reusable laminating set', 'Progress sheet'],
    features: [{ title: 'Sequenced', body: 'Ordered from first attempts to confident control, so you always know what comes next.' }],
    specs: [
      { label: 'Format', value: 'PDF (print)' },
      { label: 'Ages', value: '3–6' },
      { label: 'Delivery', value: 'Instant download after purchase' },
      { label: 'Licence', value: 'Single classroom or home' },
    ],
    images: [
      { src: '/assets/images/products/steady-hands-1.svg', alt: 'Tracing worksheets with a child sized pencil resting on top' },
    ],
    tags: ['teaching', 'early years', 'printable'],
  },

  /* --------------------------------------------- Wellness Products */
  {
    slug: 'stillpoint-ceramic-diffuser',
    title: 'Stillpoint Ceramic Diffuser',
    collection: 'wellness-products',
    type: 'physical',
    status: 'coming-soon',
    example: true,
    featured: true,
    price: null,
    excerpt:
      'A hand-finished matte ceramic diffuser in emerald and bone. In development for our first physical release.',
    description: [
      'The first LYMIRA object. Hand-finished matte ceramic, weighted so it sits where you put it, sized for a bedside table rather than a showroom.',
      'We are in sampling with a small studio and will not sell it until we are happy holding it. Join the list to be told first, and to see the samples as they arrive.',
    ],
    includes: ['Ceramic vessel', 'Replaceable core', 'Cotton dust bag'],
    features: [{ title: 'In sampling', body: 'Materials chosen, form under revision. Release date to be announced.' }],
    specs: [
      { label: 'Materials', value: 'Matte glazed stoneware' },
      { label: 'Availability', value: 'Coming soon' },
      { label: 'Shipping', value: 'A physical item — shipped, not downloaded' },
    ],
    images: [
      { src: '/assets/images/products/stillpoint-1.svg', alt: 'A matte emerald ceramic diffuser on a pale stone surface' },
    ],
    tags: ['wellness', 'ceramic', 'physical', 'coming soon'],
  },
  {
    slug: 'the-ritual-set-linen-and-brass',
    title: 'The Ritual Set, Linen & Brass',
    collection: 'wellness-products',
    type: 'physical',
    status: 'coming-soon',
    example: true,
    price: null,
    excerpt:
      'A small set for closing the day: washed linen, a brass tray, a beeswax candle. In development.',
    description: [
      'Three objects, chosen because we use them every evening: a washed linen cloth, a small brass tray for the things you take off, and a beeswax candle that does not smell of anything in particular.',
      'Being sourced now. It will arrive when it is right.',
    ],
    includes: ['Washed linen cloth', 'Brass tray', 'Beeswax candle'],
    features: [{ title: 'Being sourced', body: 'We are meeting makers. No release date yet.' }],
    specs: [
      { label: 'Availability', value: 'Coming soon' },
      { label: 'Shipping', value: 'A physical item — shipped, not downloaded' },
    ],
    images: [
      { src: '/assets/images/products/ritual-set-1.svg', alt: 'Linen cloth, brass tray and a candle arranged on a warm neutral surface' },
    ],
    tags: ['wellness', 'physical', 'coming soon'],
  },
];
