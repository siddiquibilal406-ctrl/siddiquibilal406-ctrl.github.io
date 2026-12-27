/* The Notion library. One entry per page: id, icon, title, group, html.
   Helpers: tb = table, co = callout, tg = toggle, ck = checklist. */

const tb = (h, ...r) => `<div class="tb"><table><thead><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(x => `<tr>${x.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const co = (e, t) => `<aside class="co"><span aria-hidden="true">${e}</span><div>${t}</div></aside>`;
const tg = (s, b) => `<details><summary>${s}</summary><div>${b}</div></details>`;
const ck = (...a) => `<ul class="ck">${a.map(x => `<li><label><input type="checkbox"><span>${x}</span></label></li>`).join('')}</ul>`;
const li = (...a) => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const ol = (...a) => `<ol>${a.map(x => `<li>${x}</li>`).join('')}</ol>`;

const PAGES = [
{ id: 'start', icon: '👋', title: 'Start here', group: 'Home', html: `
  <p>This is how I work, written so you can use it even if we never speak. Take whatever helps.</p>
  ${co('⏱️', 'Short on time? Read <a data-page="process">How one ad gets made</a>. It takes about a minute and shows every step on a real example.')}
  <div class="index"></div>`,
},

{ id: 'process', icon: '🗺️', title: 'How one ad gets made', group: 'Home', html: `
  ${co('💡', 'Most of the result is decided before anyone opens a design tool. Good execution can’t save an idea with nothing to say.')}
  <p>Here’s every step, shown on my <button class="ln" data-open="work">Tampon Tribe concept</button>.</p>
  <h2>1. Research</h2><p>Read what customers say when the brand isn’t in the room. Low reviews first.</p>
  <blockquote>41 reviews had three stars or less. 28 of them were about the applicator or getting the tampon out.</blockquote>
  <h2>2. Audit the ads</h2><p>List every idea the brand is already running, one sentence each. If two ads share a sentence, they’re one idea.</p>
  <blockquote>The ads repeated why organic is good.</blockquote>
  <h2>3. Find the gap</h2><p>Compare what customers worry about with what the ads talk about.</p>
  <blockquote>The product page had the answer: a stuck applicator is almost always still locked. None of the ad captions checked mentioned it.</blockquote>
  <h2>4. Choose one belief</h2><p>What they think now, and what they need to think instead.</p>
  <blockquote>From “they get stuck” to “I just have to twist it”.</blockquote>
  <h2>5. Write the brief</h2><p>Who, what moment, what proof, whose voice, what next. One page, so nobody has to guess.</p>
  <blockquote>Someone who tried a cardboard applicator, hated it, and is choosing what to buy next.</blockquote>
  <h2>6. Make it</h2><p>I design statics with AI tools, and brief the people who film and edit.</p>
  <blockquote>It’s not stuck. It’s locked.</blockquote>
  <h2>7. Test it</h2><p>One idea against another idea, not one colour against another colour.</p>
  <blockquote>First test: this against the usual “why organic is better” message. It hasn’t run yet.</blockquote>
  <h2>8. Read it and go again</h2><p>Follow it past the click to the sale. Write down the belief that won, not the ad that won, and take it back to step three.</p>
  <h2>Where AI fits</h2><p>It helps me read more, draft more and move faster. I decide what’s true, what matters and what we say.</p>`,
},

{ id: 'research', icon: '🔎', title: 'Customer research', group: 'Understand', html: `
  ${co('💡', 'The customer’s sentence usually beats the copywriter’s. My job is to find it.')}
  <h2>Where I look</h2>
  ${tb(['Source', 'What I’m looking for'],
    ['5 star reviews', 'Why they love it. Often not the reason the brand advertises'],
    ['<b>3 star reviews</b>', '<b>The “but”. Usually the most useful line on the page</b>'],
    ['1 star reviews', 'The fear a new buyer walks in with'],
    ['Competitor reviews', 'What people wish the whole category did better'],
    ['Reddit and comments', 'How people talk when no brand is listening'],
    ['The brand’s FAQ', 'A list of objections, already written down'],
    ['Founder story', 'The problem that started it'],
    ['Support tickets and surveys', 'What confuses people, and what made them buy'],
    ['Competitor ads', 'What the category keeps repeating. A long-running ad is a hint that it works, not proof'])}
  <h2>How I read reviews</h2>
  ${ol('<b>Low ones first, and count the reasons.</b> One complaint is a person. A pattern is a barrier.',
    '<b>Hold the reviews next to the ads.</b> A theme in hundreds of reviews and none of the ads is a gap.',
    '<b>Save the exact words.</b> Not a tidy version of them.',
    '<b>Look for the surprise.</b> An odd use, an unexpected buyer, a funny line.',
    '<b>Check it can be trusted.</b> Verified purchase? Free product? This exact product, or a different one?')}
  <h2>What this looks like at scale</h2>
  <p>At Manto, the review analysis covered 4,690 customer reviews, and the UK research included a survey of 78 customers. The point wasn’t the size. It was turning all of it into a few buyers a team could remember.</p>`,
},

{ id: 'personas', icon: '🧍', title: 'ICPs and buyer personas', group: 'Understand', html: `
  ${co('💡', '“Women, 25 to 45, interested in wellness” doesn’t help anyone write an ad. “Someone whose coffee now keeps them up at 2am” does.')}
  <h2>They’re two different things</h2>
  ${tb(['', 'ICP', 'Persona'],
    ['What it is', 'The kind of customer worth winning', 'One person in one moment, with a belief in the way'],
    ['It answers', 'Who should we spend money on?', 'What do we say to them?'],
    ['Built from', 'Orders, repeat purchases, margins', 'Reviews, comments, surveys, conversations'],
    ['Decides', 'Budget, market and product', 'Angle, hook and proof'])}
  <p>Age and gender only make the page when they’d change the message.</p>
  <h2>The buyer sheet</h2><p>Three buyers per brand. If a line is a guess, I write “guess” next to it.</p>
  ${tb(['Line', 'Why it’s there'],
    ['Trigger', 'What just happened that made them look. It gives me the moment to describe'],
    ['Failed alternative', 'What they tried before. It’s what I’m really compared with'],
    ['<b>Belief in the way</b>', '<b>What they think now that stops them buying. The most important line</b>'],
    ['Their own words', 'Becomes the headline, or sets its tone'],
    ['What would convince them', 'Stops me promising something the brand can’t prove'],
    ['Awareness stage', 'Decides <a data-page="awareness">what to say first</a>'])}
  <h2>Three real examples</h2><p>From public reviews. Brand names left out. The beliefs are my reading, not a survey.</p>
  ${tg('Refillable shampoo, $33', `<p>The ads were about the planet. Many of the reviews were about hair.</p>${tb(['', 'Frizzy, reads labels', 'Likes it, not the price', 'Gave up on “natural”'],
    ['Trigger', 'Another clean shampoo made it worse', 'Sees $33', 'Running out'],
    ['Belief now', '“Clean can’t handle my frizz”', '“$33 is crazy for shampoo”', '“It won’t lather”'],
    ['Belief after', '“This one does both”', '“It’s about $8 a month”', '“I only risk the trial size”'])}<p><b>What it taught me:</b> people come for the planet and stay for their hair.</p>`)}
  ${tg('Online dress boutique', `<p>1,947 reviews mentioned a wedding. Neither of the two live ads did.</p>${tb(['', 'Nervous online', 'Already overspent', 'Left it late'],
    ['Trigger', 'A wedding invite arrives', 'Gift, travel and hotel are paid', 'The wedding is Saturday'],
    ['Belief now', '“An online boutique, for a wedding?”', '“I’ve spent enough on this”', '“It won’t arrive in time”'],
    ['Belief after', '“A real guest did, and it worked”', '“The dress is the easy part”', '“It can be here tomorrow”'])}<p><b>What it taught me:</b> they thought they sold dresses. Their customers were buying for one occasion.</p>`)}
  ${tg('Creatine drink sticks', `<p>60 of 786 reviews were three stars or less, and 39 of those were about taste. Five of the 60 said more water fixed it.</p>${tb(['', 'Travels and trains', 'Quits every January'],
    ['Belief now', '“Creatine is a pain to pack”', '“I never stick with it” (a guess)'],
    ['Belief after', '“It’s one stick”', '“It was the tub, not me”'])}<p><b>What it taught me:</b> some of the bad taste was a mixing problem. “Tastes salty? Your bottle’s too small.”</p>`)}
  <h2>Before I use a persona</h2>
  ${ck('There’s a trigger, not only a description', 'A real person would say the belief out loud', 'At least one line comes from a real customer', 'Guesses are marked as guesses', 'The proof exists and can be linked', 'A competitor couldn’t use the same sheet')}`,
},

{ id: 'awareness', icon: '🪜', title: 'The five stages of awareness', group: 'Understand', html: `
  ${co('💡', 'The same person needs a different message on Monday than on Friday. Eugene Schwartz described the stages in <i>Breakthrough Advertising</i>, and I still use them on every brief.')}
  ${tb(['Stage', 'What they know', 'What the ad has to do', 'Common mistake'],
    ['Unaware', 'Not that there’s a problem', 'Earn attention with a story or curiosity', 'Opening with the logo'],
    ['Problem-aware', 'The pain, not the fix', 'Describe the moment so well they feel seen', 'Naming the category, not the moment'],
    ['Solution-aware', 'Fixes exist, not yours', 'Show why this way is better', 'Listing features with no contrast'],
    ['Product-aware', 'You, but not convinced', 'Remove the last doubt with proof', 'Repeating what they already know'],
    ['Most aware', 'Everything. They’re waiting', 'Make the offer clear and instant', 'Hiding the number'])}
  <h2>One product, five messages</h2><p>Say it’s activewear, and the desire is winning.</p>
  ${li('<b>Unaware:</b> why your personal best stalled, and it isn’t your training plan', '<b>Problem-aware:</b> chafing at mile 10', '<b>Solution-aware:</b> why seamless beats compression shorts', '<b>Product-aware:</b> what marathon runners say in the reviews', '<b>Most aware:</b> the race-week bundle')}
  <h2>The button should match too</h2>
  ${tb(['Stage', 'Weak', 'Better'], ['Problem-aware', 'Learn more', 'See why it happens'], ['Solution-aware', 'Discover more', 'See how it works'], ['Product-aware', 'Shop now', 'Find your length'], ['Most aware', 'Buy now', 'Get the kit for $29'])}
  <p>A verb, plus what they get. If the line fits any other brand, I rewrite it.</p>`,
},

{ id: 'psychology', icon: '🧠', title: 'Why people buy', group: 'Understand', html: `
  ${co('💡', 'People don’t buy because something in their head says no. An ad’s job is to move one person from one belief to the next.')}
  ${tb(['Before', 'After'], ['“I’ll waste $197 again”', '“If it fails, I send one email”'], ['“$33 is crazy for shampoo”', '“It’s about $8 a month”'], ['“I never stick with creatine”', '“It was the tub, not me”'])}
  <h2>Point at desire. Don’t try to create it</h2>
  ${ol('What do they already want?', 'What do they believe is stopping them?', 'What don’t they realise about it yet?')}
  <p>Strong angles often give an old frustration a new explanation. “It’s not your skincare routine, it’s your pillowcase.”</p>
  <h2>Every product does three jobs</h2>
  ${tb(['Job', 'Trail running shoes'], ['Functional', 'Keep my feet dry'], ['Emotional', 'Not feel like an amateur'], ['Social', 'Look like I know what I’m doing'])}
  <h2>Levers, and when they break</h2><p>This is the part people skip. Every lever fails somewhere.</p>
  ${tb(['Lever', 'Use it when', 'It breaks when'],
    ['<b>Honest objection</b><br>Say the doubt first, then answer it', 'The category is crowded or doubted', 'The answer is weaker than the doubt'],
    ['<b>Risk reversal</b><br>Remove the fear before the pitch', 'The buyer fears cost or change', 'There are hidden conditions'],
    ['<b>Open loop</b><br>Start a story the brain wants to finish', 'There’s a real story', 'There’s no news in it, so it feels like a trick'],
    ['<b>Pattern borrowing</b><br>Look like a note, a post or a chat', 'People don’t know the brand yet', 'It’s half right'],
    ['<b>Loss or ending</b><br>Something is about to pass', 'The date is true', 'The sale never ends'],
    ['<b>Mental rehearsal</b><br>Let them picture using it', 'It’s a routine or a range', 'The steps feel like work'],
    ['<b>Familiar price</b><br>Turn it into a coffee or a candle', 'It feels like an extra cost', 'The comparison is unfair'],
    ['<b>Shared secret</b><br>The polite answer beside the true one', 'It’s a problem people hide', 'It’s only a joke, with no next step'])}
  <h2>Price is psychology too</h2>
  ${tb(['How the price feels', 'What the buyer needs'], ['Impulse, roughly under $30', 'The hook and the offer can share one ad'], ['Considered, roughly $30 to $100', 'One doubt answered at a time'], ['Expensive, or monthly', 'Explain, prove and lower the risk before asking'])}
  <p class="fine">Those bands are my starting point, not research. They move by category.</p>
  <p>Then I choose what sits next to the number: its old price, its cost per use, what it replaces, or everything that’s included.</p>
  ${co('🚫', 'Only real scarcity, real reviews, real numbers and real old prices. Fake proof loses trust, and it’s a legal risk.')}`,
},

{ id: 'gap', icon: '🕳️', title: 'Finding the gap', group: 'Decide', html: `
  ${co('💡', 'Reviews and ads usually talk about different things. The new ideas live in between.')}
  <h2>Seven questions I ask about any brand</h2>
  ${ol('What do customers praise that the ads never mention?', 'What do low reviews keep repeating, and has any ad answered it?', 'Which product or buyer gets no ads at all?', 'What’s the best proof they own, and is it in the ads?', 'Which awareness stage is missing?', 'Is there one occasion that keeps coming up?', 'What would a sceptic say, and is it true?')}
  <h2>What I tend to find</h2>
  ${tb(['What the research shows', 'The angle it opens'],
    ['Ads repeat the benefit, reviews repeat one doubt', 'Answer the doubt'],
    ['Ads show one product, the brand sells four', 'Bring in the buyers nobody talks to'],
    ['The best proof is buried on the website', 'Lead with the proof'],
    ['Reviews all mention one occasion', 'Own the occasion'],
    ['Customers are funnier than the brand', 'Let the customer write the ad'],
    ['Ads are about values, reviews are about results', 'Sell the result, keep the values as a reason to feel good'])}
  <h2>Auditing a brand from the outside</h2>
  ${ck('How many ads are live, and which has run longest?', 'What’s the mix of formats?', 'How many different ideas are there, really?', 'Which awareness stages are covered?', 'Do the ads say what the product is, and who it’s for?', 'Does the landing page keep the ad’s promise?')}
  <p>I say what I can’t see, too. From outside there’s no spend, no return and no results, so an audit gives good questions. Answers need the account.</p>`,
},

{ id: 'angles', icon: '🎯', title: 'Angles and messaging', group: 'Decide', html: `
  ${co('💡', 'An angle is the reason someone would buy, aimed at one person at one stage. A new hook on the same reason is a new ad, not a new angle.')}
  <h2>The one-sentence test</h2>
  ${li('If I can’t tell two ads apart in one sentence, they’re the same idea.', 'If the message needs the word “and”, it’s two ads.', 'If a competitor’s logo fits on it, it isn’t specific enough.')}
  <h2>Where angles come from</h2>
  ${tb(['Start with', 'For example'], ['A persona', 'New mum, gym beginner, gift buyer'], ['An objection', 'Price, does it work, sizing, returns'], ['An occasion', 'Travel, office, wedding season'], ['A trigger', 'What just happened to them'], ['A new explanation', 'Why the old way failed'])}
  <h2>When everyone makes the same claim</h2>
  <p>“Better sleep” stops working once a buyer has heard it fifty times. Then you need one of three things:</p>
  ${ol('<b>A mechanism.</b> How it works differently', '<b>Specific proof.</b> “Fits 14 lb of gear” beats “spacious”', '<b>A new identity.</b> Who it’s for')}
  <h2>Choosing the voice</h2>
  ${tb(['Who’s speaking', 'Good for'], ['Brand', 'Offers and clear facts'], ['Customer', 'Doubts the brand can’t answer about itself'], ['Founder', 'Story, trust, why it exists'], ['Expert', 'Sceptical buyers. Real experts only'], ['Creator or friend', 'People who don’t trust brands'])}
  <p>One voice per ad.</p>
  <h2>And check it travels</h2>
  <p>In Manto’s 2025 Azadi sale, a line that won at home returned about a seventh of another line in the UK’s last two days.</p>`,
},

{ id: 'hooks', icon: '🪝', title: 'Hooks', group: 'Decide', html: `
  ${co('💡', 'A hook has two jobs: stop the right person, and lose everyone who will never buy.')}
  <h2>Why losing people is good</h2><p>The platform learns from whoever takes action. If the wrong people click, it goes looking for more of them. Made-up numbers, to show the idea:</p>
  ${tb(['', 'Ad A', 'Ad B'], ['Clicks', '1,000', '100'], ['Sales', '5', '<b>30</b>'])}
  <h2>Hooks that filter</h2>
  ${tb(['Move', 'Example'], ['Name the situation', '“Runners with wide feet”'], ['A moment only they know', '“Jeans fit in the morning but not after lunch”'], ['Say the doubt out loud', '“Yes, there’s oil in it”'], ['A number nobody else can claim', '“I make $0 if you buy this”'], ['Sound wrong, then explain', '“Yes, she wore white to a wedding”'])}
  <h2>Hooks I throw away</h2><p>“This will change your life.” “Made to move.” They could belong to anyone, so they speak to no one.</p>
  <h2>The odd-thing test</h2><p>An unexpected idea only earns attention if the odd part <b>is</b> the message. Take the odd thing away. If the ad still says the same, it was decoration.</p>`,
},

{ id: 'brief', icon: '📝', title: 'The brief', group: 'Make', html: `
  ${co('💡', 'A good brief tells everyone whose mind the ad has to change.')}
  <h2>The template</h2><p>Filled in before anyone designs or films. Take it.</p>
  <div class="tpl"><button class="cp">Copy</button><pre>Brand and product:
Angle, in one sentence:
Buyer and trigger moment:
Awareness stage:
Belief to move:   from "..." to "..."
Psychology lever:
Main message:
Proof, with its source:
Voice (who is speaking):
Objection it answers:
Role of price (none / a fact / a sale / the idea):
Next step:
Compliance notes:
Why this is missing from the account today:</pre></div>
  <h2>A filled-in one: travel trousers</h2>
  ${tb(['', ''], ['Who', 'Travels for work with one bag'], ['Moment', 'Packing the night before'], ['Belief', 'From “comfortable trousers look like gym wear” to “one pair can do the flight, the meeting and the rain”'], ['Lever', 'Mental rehearsal, plus customer proof'], ['Proof', 'A verified buyer who wore them across Europe'], ['Next step', 'See them in your colour'])}
  <p>Now compare that with “The pant that keeps up with your day.” Any brand, any person, any day.</p>
  <h2>Before it leaves my desk</h2>
  ${ck('One person, one moment, one belief', 'Every claim can be traced to a source', 'A set of five ideas moves five different beliefs', 'Nothing suggests we know the viewer’s health, age or money', 'If I have to explain the idea, it has failed')}`,
},

{ id: 'testing', icon: '🧪', title: 'Variations and testing', group: 'Make', html: `
  ${co('💡', 'Fifty versions of one idea is close to one shot. Five different ideas is five shots.')}
  <h2>What counts as different</h2>
  ${tb(['Different', 'Not different'], ['A new angle', 'A new headline colour'], ['A new buyer', 'A swapped background'], ['A new format or story', 'The same structure with other words'])}
  <h2>Two tests, two questions</h2>
  ${tb(['', 'Angle test', 'Variation test'], ['It asks', 'Does this reason to buy work at all?', 'Which version of a proven reason wins?'], ['Set-up', 'One angle per ad set, 3 to 5 versions, equal budgets', 'Several ads inside the winning angle'], ['When', 'First', 'Only after an angle has won'])}
  <h2>House rules</h2>
  ${li('Decide when to stop and when to scale <b>before</b> spending anything.', 'Don’t put a new ad beside an old winner in the same ad set. The old one has a head start.', 'A common rule of thumb is to let an angle spend 2 to 3 times the target cost per purchase before judging it. It’s practice, not a Meta rule.', 'Match the number of ideas to the budget. A small account can’t fairly test thirty.', 'Expect most new angles to lose. One winner can pay for the batch.')}
  <h2>A lesson that stuck</h2>
  <p>During a Manto sale, a winning static was reused with only its end date changed, and its sales collapsed. A new date isn’t a new idea.</p>
  <h2>What I write down</h2><p>“The refund promise beat the ingredient story” is useful next month. “Ad 14 won” isn’t.</p>`,
},

{ id: 'numbers', icon: '📊', title: 'Reading the numbers', group: 'Learn', html: `
  ${co('💡', 'No single number tells you if an ad worked. Each one answers a different question, so I read them in order.')}
  <h2>The order I read them in</h2>
  ${tb(['Question', 'Number', 'If it’s weak, look at'],
    ['Did they stop?', 'Thumbstop, or 3-second views ÷ impressions', 'The first frame'],
    ['Did they stay?', 'Hold rate, average watch time', 'The story, the pace'],
    ['Did they want more?', 'Link CTR', 'The angle and the next step'],
    ['Did they buy?', 'CVR, cost per purchase', 'The page, the price, or the wrong people clicking'],
    ['Was it worth it?', 'ROAS against break-even, then profit', 'Offer, margin, basket size'],
    ['Did the business grow?', 'MER, new customers', 'Whether ads are only finding people who’d buy anyway'])}
  <p>The top rows explain <b>why</b>. The bottom rows decide <b>whether</b>. <button class="ln" data-open="show" data-ep="1">Try it on two real ads</button></p>
  <h2>Work out your break-even</h2>
  <div class="calc"><label>Margin after product and shipping <output id="mo">50%</output><input type="range" id="mg" min="15" max="85" value="50"></label>
    <label>ROAS you’re getting <output id="ro">2.5</output><input type="range" id="rs" min="0.5" max="6" step="0.1" value="2.5"></label>
    <p id="cr" aria-live="polite"></p></div>
  <p>Break-even ROAS is 1 ÷ margin. ROAS is revenue, not profit, and this leaves out salaries, rent and everything else.</p>
  <h2>Is it really fatigue?</h2>
  ${tb(['What you see', 'What it probably means'], ['Frequency climbs, click rate falls', 'Real fatigue. Bring a new idea, not a new colour'], ['Cost per 1,000 views rises, click rate holds', 'The auction got pricier. The ad may be fine'], ['Lots of add to carts, few purchases', 'Look after the click: price, shipping, or broken tracking'])}
  <h2>How I capture them</h2>
  ${ol('Name every ad so the angle, buyer and format can be read from the name.', 'Pull results by angle, not only by ad.', 'Put the number of purchases next to every return. Five sales isn’t a trend.', 'Write one line on what it says about the customer, and one on what to make next.')}
  ${tg('The abbreviations, in plain words', tb(['Metric', 'Meaning'], ['CPM', 'Cost per 1,000 impressions'], ['CTR', 'Share of impressions that became a link click'], ['CPC', 'Cost per click'], ['CVR', 'Share of visitors who buy'], ['CPA', 'Cost per purchase'], ['AOV', 'Average order value'], ['ROAS', 'Ad revenue ÷ ad spend'], ['MER', 'Total revenue ÷ total ad spend'], ['Frequency', 'Average times one person saw the ad']))}`,
},

{ id: 'beliefs', icon: '💭', title: 'What I believe', group: 'Learn', html: `
  ${ol('An ad moves one belief. If it moves none, it’s decoration.', 'Low reviews show what’s stopping people. High reviews show why they stay.', 'Your biggest competitor is often the last thing that let your customer down.', 'The person who buys isn’t always the person who uses it.', 'A click can mislead. Follow it to the sale.', 'Write down the belief that won, not the ad that won.')}
  <h2>The books behind this</h2>
  ${li('Eugene Schwartz, <i>Breakthrough Advertising</i>', 'Claude Hopkins, <i>Scientific Advertising</i>', 'Robert Cialdini, <i>Influence</i>', 'Drew Eric Whitman, <i>Cashvertising</i>', 'Gary Halbert, <i>The Boron Letters</i>')}`,
}
];
