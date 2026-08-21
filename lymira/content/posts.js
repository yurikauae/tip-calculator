/**
 * LYMIRA — Her Soul Remembered (journal / blog).
 * -----------------------------------------------------------------------------
 * HOW TO ADD A POST
 *   Copy any block below, give it a new `slug`, set the `date` (YYYY-MM-DD) and
 *   write the `body`. Posts are sorted newest first automatically.
 *
 * BODY BLOCK TYPES
 *   { t: 'p',     text: '...' }                 paragraph
 *   { t: 'h2',    text: '...' }                 section heading
 *   { t: 'quote', text: '...', cite: '...' }    pull quote (cite optional)
 *   { t: 'list',  items: ['...', '...'] }       bulleted list
 *   { t: 'note',  text: '...' }                 soft aside / editor's note
 *
 * TONE
 *   Reflective and honest. Never medical, diagnostic or therapeutic claims.
 */

module.exports = [
  {
    slug: 'the-day-you-stop-explaining-yourself',
    title: 'The day you stop explaining yourself',
    category: 'Identity',
    date: '2026-08-04',
    author: 'The LYMIRA Editors',
    readingTime: 6,
    featured: true,
    excerpt:
      'There is a particular kind of tiredness that comes from narrating your own life to people who were never going to agree with it.',
    image: {
      src: '/assets/images/journal/stop-explaining.svg',
      alt: 'A woman looking out of a window in soft morning light, seen from behind',
    },
    body: [
      { t: 'p', text: 'There is a particular kind of tiredness that has nothing to do with sleep. It comes from narrating your own life to people who were never going to agree with it — the long messages, the careful preambles, the third version of the same explanation, delivered more gently each time in the hope that gentleness will finally land.' },
      { t: 'p', text: 'You can spend years like that. Most of us do. It feels like keeping the peace. What it actually is, usually, is an audition for permission you were never going to be granted.' },
      { t: 'h2', text: 'What explaining is really doing' },
      { t: 'p', text: 'Explaining feels generous. It presents itself as respect: I care enough about you to make my reasoning available. And sometimes that is exactly what it is. But there is a second version, quieter and much more expensive, where the explanation is not information at all. It is a request. It says: tell me this is allowed.' },
      { t: 'p', text: 'You can tell the difference by what happens when the explaining works. If you feel understood, it was information. If you feel relieved, it was a request.' },
      { t: 'quote', text: 'Relief is the tell. It means you were waiting to be released from something.' },
      { t: 'h2', text: 'The clearing that follows' },
      { t: 'p', text: 'The first weeks after you stop are not peaceful. They are loud in a strange way — an absence with an echo. You will draft messages and delete them. You will rehearse conversations in the shower for an audience that has left the building. This is normal, and it passes faster than you expect.' },
      { t: 'p', text: 'What arrives afterwards is space. Not clarity, not immediately. Space. Hours that were previously spent managing other people, returned to you unlabelled, which is its own difficulty. Many people fill them straight back up. The invitation, if you want it, is to leave some of them empty long enough to find out what you would do with them.' },
      { t: 'list', items: [
        'Notice which relationships got easier when you stopped explaining. Those were never the problem.',
        'Notice which got colder. That information was always true; it was just being paid for by your effort.',
        'Notice what you did with the first free hour. That is a real clue about what you actually want.',
      ] },
      { t: 'h2', text: 'A smaller version of the same thing' },
      { t: 'p', text: 'If the whole idea sounds like too much, try it once, at the smallest possible scale. The next time you decline something, decline it in one sentence with no reason attached. No illness, no prior commitment, no apology stacked on an apology. Just: I am not going to make it this time.' },
      { t: 'p', text: 'It will feel rude. It is not rude. It is simply unfamiliar, which the body files under danger until it has enough evidence to file it somewhere better.' },
      { t: 'note', text: 'Her Soul Remembered is a reflective journal, not medical, psychological or therapeutic advice. If you are struggling, please speak with a qualified professional.' },
    ],
  },
  {
    slug: 'what-healing-actually-looks-like-on-a-tuesday',
    title: 'What healing actually looks like on a Tuesday',
    category: 'Healing',
    date: '2026-07-21',
    author: 'The LYMIRA Editors',
    readingTime: 5,
    featured: true,
    excerpt:
      'Not sunrises and journals on a linen bed. Mostly it is admin, and being slightly less rude to yourself than you were last year.',
    image: {
      src: '/assets/images/journal/tuesday-healing.svg',
      alt: 'An ordinary kitchen table in daylight with a half-finished cup of tea',
    },
    body: [
      { t: 'p', text: 'The images we are shown of healing are almost entirely set at dawn. There is linen. There is a journal, opened to a page nobody has written on. There is always tea, and it is always steaming, which means it was poured for the photograph and will not be drunk.' },
      { t: 'p', text: 'Real healing is set at 14:40 on a Tuesday and it looks like admin.' },
      { t: 'h2', text: 'The unglamorous inventory' },
      { t: 'list', items: [
        'Answering an email you have been avoiding for eleven days.',
        'Eating something that took more than ninety seconds to prepare.',
        'Noticing you are about to say yes, and pausing for one full second first.',
        'Going to bed at a time chosen by you rather than by an algorithm.',
        'Being about forty per cent less rude to yourself than you were this time last year.',
      ] },
      { t: 'p', text: 'None of that photographs well. All of it compounds.' },
      { t: 'h2', text: 'Why the ordinary version matters more' },
      { t: 'p', text: 'Big gestures are easy to admire and hard to repeat. The retreat, the clear-out, the dramatic conversation — these do real work, but they are events. Events do not build a life. Tuesdays build a life.' },
      { t: 'quote', text: 'You are not what you did on the weekend you decided to change. You are what you did on the following Tuesday.' },
      { t: 'p', text: 'This is also, quietly, good news. It means you do not need a better week, a free month or a different personality to begin. You need one ordinary afternoon and one small thing done differently in it.' },
      { t: 'h2', text: 'The part nobody mentions' },
      { t: 'p', text: 'Progress is not felt in the moment. It is only ever visible looking backwards, which is why so many people conclude they are not making any. The reliable way to notice it is to write things down and then read them a season later, at which point you will meet a version of yourself you had genuinely forgotten being.' },
      { t: 'p', text: 'That is the entire argument for keeping any kind of record. Not to perform a practice. To have evidence.' },
      { t: 'note', text: 'Her Soul Remembered is a reflective journal, not medical, psychological or therapeutic advice.' },
    ],
  },
  {
    slug: 'the-quiet-cost-of-being-the-reliable-one',
    title: 'The quiet cost of being the reliable one',
    category: 'Reflection',
    date: '2026-07-02',
    author: 'The LYMIRA Editors',
    readingTime: 6,
    excerpt:
      'Everyone knows who to call. That is a compliment and a bill, and most of us only ever read the first half.',
    image: {
      src: '/assets/images/journal/reliable-one.svg',
      alt: 'A phone face down on a desk beside a closed notebook',
    },
    body: [
      { t: 'p', text: 'Being the reliable one arrives slowly and then becomes structural. You handled something once and handled it well. Then twice. By the fourth time it is not a favour any more, it is a category, and you are in it.' },
      { t: 'h2', text: 'The compliment and the bill' },
      { t: 'p', text: 'Reliability is genuinely a virtue, and it is genuinely load-bearing for the people around you. It is also, quietly, a bill. It is paid in first refusals — the calls you take before the ones you wanted to make, the weekends that get spent rather than chosen, the low background hum of being the person who has not dropped anything yet and therefore must not.' },
      { t: 'quote', text: 'Nobody asks the reliable one how they are, because the answer is assumed to be fine. That is what reliable means to everyone else.' },
      { t: 'h2', text: 'Where it becomes a problem' },
      { t: 'p', text: 'It becomes a problem at the point where reliability stops being something you do and starts being the only thing you are permitted to be — where saying no would not just disappoint someone, it would confuse them. When your no is surprising, the role has grown larger than the person inside it.' },
      { t: 'list', items: [
        'You find out about plans after they are made, because your yes was assumed.',
        'You are thanked less than you were at the start, not because people care less, but because the help stopped being visible.',
        'You feel guilty resting, which is the clearest sign of all.',
      ] },
      { t: 'h2', text: 'Renegotiating without a rupture' },
      { t: 'p', text: 'Most people imagine the only alternative is a dramatic withdrawal — the friend who disappears, the sibling who stops answering. That is rarely necessary and rarely works. What works is slower and much less cinematic: stop volunteering before you are asked, answer at your own pace rather than instantly, and let one or two things be handled badly by someone else without stepping in to rescue the outcome.' },
      { t: 'p', text: 'That last one is the hardest, and it is the whole exercise. Reliability is often not generosity at all — it is control wearing generosity as a coat. Letting something be done imperfectly by another person is the actual practice.' },
      { t: 'note', text: 'Her Soul Remembered is a reflective journal, not medical, psychological or therapeutic advice.' },
    ],
  },
  {
    slug: 'more-is-not-the-same-as-bigger',
    title: 'More is not the same as bigger',
    category: 'Growth',
    date: '2026-06-14',
    author: 'The LYMIRA Editors',
    readingTime: 4,
    featured: true,
    excerpt:
      'Our whole brand rests on one word, so we should probably be honest about what we mean by it.',
    image: {
      src: '/assets/images/journal/more-not-bigger.svg',
      alt: 'A single olive branch in a glass of water against a warm ivory wall',
    },
    body: [
      { t: 'p', text: 'Our whole brand rests on one word, which means we owe you an honest account of what we mean by it. Find Your More is not a growth slogan. It is not a quiet instruction to want a bigger house, a longer title or a fuller calendar.' },
      { t: 'h2', text: 'The version we do not mean' },
      { t: 'p', text: 'There is a version of more that is purely additive: more income, more square metres, more people who know your name. It is not evil and it is not always wrong. But it has a design flaw, which is that it has no stopping condition. Additive more can never be reached, only postponed, and a life spent postponing is a specific and recognisable kind of unhappiness.' },
      { t: 'quote', text: 'If your definition of more has no finish line, it is not a goal. It is a treadmill with good branding.' },
      { t: 'h2', text: 'The version we do mean' },
      { t: 'p', text: 'The more we are interested in is qualitative. It asks a different question: not how much of this do I have, but how much of this is actually reaching me?' },
      { t: 'list', items: [
        'More presence in the hours you already have, rather than more hours.',
        'More honesty in the relationships you are already in, rather than more contacts.',
        'More meaning in ordinary work, rather than a fantasy of different work.',
        'And sometimes, yes — more ambition, when the small life you built was a hiding place rather than a choice.',
      ] },
      { t: 'p', text: 'That last one matters. This is not an argument for shrinking. Some people genuinely need to want more, out loud, for the first time in a decade. The point is that the direction is yours to set. More is a question, not a target.' },
      { t: 'h2', text: 'How to find yours' },
      { t: 'p', text: 'Ask what you have enough of already and have somehow stopped noticing. Then ask what you have been rationing — rest, attention, honesty, ambition, help — and why. The gap between those two answers is usually where your more is standing, waiting, slightly bored, wondering when you were planning to arrive.' },
    ],
  },
  {
    slug: 'on-keeping-a-record-of-your-own-life',
    title: 'On keeping a record of your own life',
    category: 'Reflection',
    date: '2026-05-28',
    author: 'The LYMIRA Editors',
    readingTime: 5,
    excerpt:
      'You are the only person who will ever have the primary source. It seems worth writing some of it down.',
    image: {
      src: '/assets/images/journal/keeping-a-record.svg',
      alt: 'An open notebook with a few handwritten lines and a pen laid across it',
    },
    body: [
      { t: 'p', text: 'Almost everything about your life is being recorded by somebody. Your spending, your steps, your messages, the exact minute you fell asleep. What is not being recorded, anywhere, by anyone, is what any of it was like.' },
      { t: 'p', text: 'You are the only person who will ever hold the primary source. That seems worth a few minutes a week.' },
      { t: 'h2', text: 'Why most journalling fails' },
      { t: 'p', text: 'It fails because it is designed as a performance. A beautiful book creates a standard, the standard creates a blank page, the blank page creates avoidance, and by March the book is a small monument to a person you briefly intended to be.' },
      { t: 'list', items: [
        'It was too long. One line is a complete entry.',
        'It was too pretty. Write in the cheap notebook.',
        'It had an audience. Even an imagined future reader will make you dishonest.',
        'It was for insight. Insight is a by-product, not a requirement.',
      ] },
      { t: 'quote', text: 'A record does not need to be wise. It needs to be true and it needs to exist.' },
      { t: 'h2', text: 'What to actually write' },
      { t: 'p', text: 'Write the specific rather than the summary. Not a hard week, but: the meeting on Wednesday where you said nothing and thought about it until Friday. Not feeling better, but: you laughed at something on the walk home and it surprised you.' },
      { t: 'p', text: 'Specifics survive. Summaries evaporate, because in a year you will not remember which hard week it was.' },
      { t: 'h2', text: 'Reading it back' },
      { t: 'p', text: 'Wait a season. Then read a month of it in one sitting. You will find that the things you were most afraid of mostly did not happen, that the things that changed your year were not marked as important at the time, and that you have been quietly repeating a sentence for months without noticing.' },
      { t: 'p', text: 'That repeated sentence is usually the most useful thing you own.' },
    ],
  },
  {
    slug: 'the-friends-you-outgrow-and-the-ones-you-keep',
    title: 'The friends you outgrow, and the ones you keep',
    category: 'Identity',
    date: '2026-05-06',
    author: 'The LYMIRA Editors',
    readingTime: 6,
    excerpt:
      'Some friendships end in a rupture. Most do not. Most simply run out of present tense.',
    image: {
      src: '/assets/images/journal/friends-you-keep.svg',
      alt: 'Two empty chairs facing each other in warm afternoon light',
    },
    body: [
      { t: 'p', text: 'Some friendships end in a rupture, and those are the ones we tell stories about because they have a plot. Most do not end that way. Most simply run out of present tense — you realise every conversation is a museum tour of a decade you both already know by heart.' },
      { t: 'h2', text: 'Outgrowing is not a verdict' },
      { t: 'p', text: 'The language we use here is unhelpfully vertical. Outgrowing implies one of you is higher up, and that is almost never what happened. What happened is that two people changed at different rates in different directions, which is the expected outcome of two people being alive at the same time.' },
      { t: 'quote', text: 'A friendship ending is not proof that it failed. Most things that are good are also finite.' },
      { t: 'h2', text: 'How to tell which is which' },
      { t: 'p', text: 'The reliable test is not how much you enjoy seeing them. It is who you are in the hour afterwards.' },
      { t: 'list', items: [
        'Do you feel more like yourself, or less?',
        'Did you edit? Count the number of true things you chose not to say.',
        'Would you call them with news before you had decided how to frame it?',
        'Are you keeping the friendship, or keeping the history?',
      ] },
      { t: 'p', text: 'Keeping the history is legitimate, incidentally. Some people stay in your life as witnesses rather than as company, and a witness is worth having. The mistake is only in expecting a witness to be a confidant, then being hurt when they are not.' },
      { t: 'h2', text: 'The ones you keep' },
      { t: 'p', text: 'The friendships that last a long time tend to have one thing in common, and it is not frequency. It is that both people are allowed to change without renegotiating the whole relationship. You can come back different and still be recognised.' },
      { t: 'p', text: 'That is rare and it is worth protecting — usually by doing the least dramatic thing available, which is answering the message today rather than when you have time to answer it properly.' },
      { t: 'note', text: 'Her Soul Remembered is a reflective journal, not medical, psychological or therapeutic advice.' },
    ],
  },
];
