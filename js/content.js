/* Words and settings that change often live here.
   In a chat: "them" is the buyer, "me" is Bilal, "img" is the ad. */

const SETTINGS = {
  mail: 'siddiqui.bilal406@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bilal-siddiqui-427648221',
  whatsapp: '923331341362',            // full international number, digits only
  subject: 'Hey Bilal, let’s talk',    // email subject, and the first WhatsApp line
  cv: 'assets/bilal-siddiqui-cv.pdf',
  cvPicture: 'assets/img/cv.webp',     // a picture of the same page, to read inside the window
  voice: 'assets/media/voice.mp3',
  video: 'assets/media/hello.mp4'
};

/* Captions for the voice message. Second value = when the line starts, in seconds. */
const VOICE = [
  ['Hey, this is Bilal.', 0],
  ['I work out why people don’t buy.', 1.6],
  ['Then I check if the numbers agree.', 3.9],
  ['I’m a creative strategist who studied maths.', 6.2],
  ['I’ve done media buying as well, so I’ve bought the ads too.', 9.2],
  ['If you’ve got a minute, follow the short list.', 12.5],
  ['If you’ve got longer, open Notion down below, and see how I think about my work.', 15.2],
  ['And if any of this sounds like your brand, or like you,', 20.2],
  ['message me and we can have a chat.', 24.2]
];
const VOICE_LENGTH = 25.95;
/* How loud the voice is, 20 readings a second, 0 (silent) to z (loudest). The bubble moves to this.
   Leave it empty after changing the recording and the bubble will simply sway. */
const VOICE_SHAPE = '00008wwvuxpwtrquhmzwyxyutk000000021vvvwvuuquyucsxtrzsempauvnptvvtgvtssn00000000hwtttwtxvxvsepxwzr6b6rmdwwxvwxtumnisrj00001120if5nvsqomvsrnsvwilozzvxqvqwrquqywplirvvsqslwnul3rxuttk430000nttspsorvysmxuonvwvvvwuxxunxrpqsqg24urqlvnb0syqmsyxsf9pmjpic01000baa98a600sruzg3szvwvxuxpfgkywwtusupzze7wxxsprfa00000000tmgxvhgzxg7szyttwxxtwolsprzo1wxyxxxxywsxxywvuusoosrvwxyxpnsuqasuvvpxwtsukxr98uutvws8tsmltkrega00000458720005ustrslwwted53lsvyzzunvystqxqpouul5lyyvmkywvusqtpe0dzzwwvuhfvvuqqyxvse8800nuvzvsrwpmtxwutvvvtsvxvkqmoqnef30';

/* Captions for the FaceTime video: start in seconds, then the line. */
const CALL = [
  [0.35, 'Hello, this is Bilal.'],
  [1.75, 'I’m so happy you picked up my call.'],
  [3.8, 'I studied maths and psychology, in my university and in my college.'],
  [8.4, 'I’ve been in marketing for about the last five years now, almost.'],
  [13.2, 'I’ve done both media buying and creative strategy.'],
  [16.7, 'I’ve done creative strategy for almost two and a half years now.'],
  [20.3, 'And I absolutely love my job. I absolutely love marketing.'],
  [23.5, 'I feel like it’s so important for a business to have great marketing,'],
  [28.1, 'because it’s such a pivotal part of any business, right?'],
  [33.9, 'When I’m not working, I love F1. I love football.'],
  [38.2, 'I love Barcelona and Messi.'],
  [40.1, 'So, you know, I’m a huge, huge sports guy. I’m also very competitive.'],
  [45.4, 'Not just that. I also love entrepreneurship. I love building things.'],
  [51.2, 'In this last year, I’ve built a project of my own. I’ve vibe-coded it.'],
  [56.3, 'And I genuinely want to turn that into a business of my own as well.'],
  [61.7, 'And so, yeah, I feel like I’m a very curious person.'],
  [66.1, 'I feel like that has also helped me in my job.'],
  [69.2, 'When you’re making ads, and figuring out why they work and why they don’t,'],
  [72.6, 'you have to be curious. That’s a very critical part of the job.'],
  [78.3, 'So, yeah, this is my whole portfolio.'],
  [80.4, 'I would love for you to explore so many things within this website.'],
  [87.2, 'And if you find anything that’s useful, if you like what you’ve already seen,'],
  [93.1, 'you can either WhatsApp me or send me an email,'],
  [96.2, 'and I would be more than happy to talk to you and figure out what you need from me.'],
  [101.1, 'So, yeah, thank you. Bye.']
];

const CHATS = [
  { id: 'tampon', brand: 'Tampon Tribe', kind: 'Period care', doubt: 'They get stuck', msgs: [
    ['img', 'Ad: It’s not stuck. It’s locked. A line drawing shows how to twist the applicator.'],
    ['them', 'I tried a cardboard applicator once. It got stuck. Never again.'],
    ['me', 'You’re not alone. 41 reviews had three stars or less, and 28 of them were about the applicator or getting the tampon out.'],
    ['them', 'So it’s a bad product.'],
    ['me', 'The brand’s own page says a stuck one is almost always still locked. None of the ad captions checked mentioned it.'],
    ['them', 'Oh. I just twist it?'],
    ['me', 'That’s the whole ad. “They get stuck” becomes “I just twist it”.'],
    ['me', '<b>What could prove me wrong:</b> at least two reviewers said twisting didn’t help. An ad can clear up confusion. It can’t fix a product.'] ] },
  { id: 'coalition', brand: 'Coalition Nutrition', kind: 'Supplements', doubt: 'They’ll sell me whatever pays', msgs: [
    ['img', 'Ad: a name badge that reads Hello, I make $0 if you buy this.'],
    ['them', 'Supplement shops push whatever makes them the most money.'],
    ['me', 'Staff here earn $0 in commission. It’s on the homepage, but it wasn’t the main message in any ad checked.'],
    ['them', 'So they’ve got no reason to lie to me.'],
    ['me', 'Exactly. You expect a name on that badge. You get a number that works against the seller.'],
    ['me', '<b>Before it runs:</b> I’d blur the other brands’ tubs and make the review bigger. Then I’d test it against a normal product ad.'] ] },
  { id: 'rootd', brand: 'Root’d', kind: 'Vitamins', doubt: 'I hate pills', msgs: [
    ['img', 'Ad: three sticky notes on a bathroom mirror. Vitamins? Vitamins?? Babe. Vitamins.'],
    ['them', 'I hate pills. And I get reminded about vitamins every single day.'],
    ['me', 'A real customer wrote: “My wife has been on me to start taking a multivitamin.” He takes it. She’s the reason it gets bought.'],
    ['me', 'On the day the ads were checked, all nine live ones were for the prenatal. Nobody was talking to him.'],
    ['them', 'Fine. I’ll drink one.'],
    ['me', 'That’s the line under the notes. It’s a small surrender, which is easier to agree with than “improve your health”.'],
    ['me', '<b>What could prove me wrong:</b> it rests on one review, not a pattern. It’s a bet, so I’d test it small.'] ] },
  { id: 'ozma', brand: 'Ozma', kind: 'Fashion', doubt: 'Baggy jeans are for teenagers', msgs: [
    ['img', 'Ad: baggy jeans beside a handwritten note. Please do not steal these. Mom.'],
    ['them', 'I like them. I just think I’ve missed the age for them.'],
    ['me', 'One customer had to ask her 17-year-old not to steal hers.'],
    ['them', 'Ha. OK, show me the jeans.'],
    ['me', 'The approval comes from the toughest judge there is, and the ad never has to mention age.'],
    ['me', '<b>What I’d fix:</b> the price needs its own line. And that reviewer got a coupon, so the ad has to say so.'] ] },
  { id: 'sunday', brand: 'Sunday Forever', kind: 'Fragrance', doubt: 'I can’t buy a smell online', msgs: [
    ['img', 'Ad: You can’t smell this ad. Button: Smell it for $8.'],
    ['them', 'How do I know I’ll like it? I can’t smell a website.'],
    ['me', 'You can’t. So the ad says it first.'],
    ['them', 'Wait, $8?'],
    ['me', 'For a small sample. They already sold them, and none of the six ads checked said so.'],
    ['me', '<b>What I’d fix:</b> the ad has to say “sample”. Full bottles beside “$8” could mislead someone.'] ] }
];

/* id, short title for the sidebar, question, answer paragraphs, words that trigger it when typed */
const ASKS = [
  ['why', 'Why hire you, not AI', 'If AI can research, write and design, why would I hire you?',
   ['Because AI will happily give you fifty ads. It won’t tell you which forty-nine answer a question nobody asked.',
    'I decide which doubt matters, which idea is wrong even though it sounds right, and what a result really means. That’s the part you’re hiring.'], 'why hire instead replace better human'],
  ['use', 'How you use AI', 'So do you use AI?',
   ['Every day. Claude and ChatGPT help me read faster and draft more, and I design my statics with AI tools. Even the painting you just unlocked is AI.',
    'It’s how one person can do this much. It isn’t why the ideas work.'], 'use tools claude chatgpt design painting'],
  ['wrong', 'Where AI gets it wrong', 'Show me where AI could get it wrong.',
   ['Open Netflix and take the guess. One ad got more clicks. The other brought back almost twice as much for the same money.',
    'Ask any tool for “the best ad” and the answer depends on which number it looks at. Choosing the number is the job.'], 'wrong mistake fail example show prove number data'],
  ['never', 'What you never hand over', 'What do you never hand over?',
   ['What’s true, what matters and what we say.',
    'Real reviews, real numbers, real deadlines. If I can’t trace it to a source, it doesn’t go in the ad.'], 'never hand trust true check source'],
  ['first', 'Your first week with us', 'What would you do first on our account?',
   ['Read your low reviews and count the reasons. Then put them next to your live ads and see what nobody is answering.',
    'After that I’d want your margins and your results by angle, so I know what “working” has to mean before I suggest anything new.'], 'first week start account brand do for us begin plan']
];

const MAILS = [
  { id: 'hire', star: 1, subject: 'Hiring? Everything you need is in here', snip: 'Email, WhatsApp and LinkedIn, one click each',
    body: ['Hi,', '<span id="greet"></span>', 'If your ads get attention but not enough sales, or you’re making a lot of creative and learning very little from it, that’s where I can help most.', 'I’m open to full-time, part-time or consultancy work as a creative or growth strategist, working remotely. Pick whichever button is easiest.'] },
  { id: 'free', subject: 'Got a freelance project?', snip: 'Three things to send me, and I’ll know if I can help',
    body: ['Hi,', 'Three things help me tell you quickly whether I’m the right person:', '1. What you sell, and who buys it<br>2. What you’ve tried that didn’t work<br>3. What a good result would look like', 'A few lines is plenty.'] },
  { id: 'hi', subject: 'Just here to look around?', snip: 'You’re welcome to. Here’s how to stay in touch',
    body: ['Hi,', 'No agenda needed. If something in here was useful, or you think I got something wrong, I’d like to hear it.'] }
];
