// Content Generation System - Creates millions of unique content pieces

const ContentGenerator = {
    // Fun Content Templates
    jokeSetups: [
        "Why don't scientists trust atoms?",
        "What do you call a bear with no teeth?",
        "Why did the scarecrow win an award?",
        "What do you call a fake noodle?",
        "Why don't eggs tell jokes?",
        "What did the ocean say to the beach?",
        "Why did the bicycle fall over?",
        "What do you call cheese that isn't yours?",
        "Why couldn't the leopard play hide and seek?",
        "What do you call a sleeping bull?",
        "Why did the math book look sad?",
        "What did one wall say to the other wall?",
        "Why don't skeletons fight each other?",
        "What do you call a dinosaur that crashes cars?",
        "Why was six afraid of seven?"
    ],
    
    jokePunchlines: [
        "Because they make up everything!",
        "A gummy bear!",
        "Because he was outstanding in his field!",
        "An impasta!",
        "They'd crack each other up!",
        "Nothing, it just waved!",
        "Because it was two tired!",
        "Nacho cheese!",
        "Because he was always spotted!",
        "A bulldozer!",
        "Because it had too many problems!",
        "I'll meet you at the corner!",
        "They don't have the guts!",
        "Tyrannosaurus Wrecks!",
        "Because seven eight nine!"
    ],

    funScenarios: [
        "You wake up and discover you can only speak in movie quotes for the entire day. Which movie would make your life easiest?",
        "Your pet suddenly learns to talk but only wants to roast you. What's the first thing they say?",
        "You're stuck in an elevator with your younger self. What advice do you give that they definitely won't listen to?",
        "Everything you touch turns to your favorite food for 24 hours. What chaos ensues?",
        "You can only communicate through interpretive dance for a week. How does your next meeting go?",
        "Your dream job interview is going perfectly until you realize you're wearing pajamas. Do you own it or panic?",
        "You've been chosen to represent Earth in an intergalactic talent show. What's your act?",
        "Your phone autocorrect is possessed and keeps changing your texts to random song lyrics. Who gets the weirdest message?",
        "You find a remote control that pauses real life. What's the first thing you do?",
        "Your Spotify playlist becomes the soundtrack to your life and everyone can hear it. How embarrassed are you?"
    ],

    genZContent: [
        "POV: You're trying to explain your screen time to your screen time.",
        "Not me romanticizing my future while my present is literally right here waiting.",
        "Main character energy but make it background character reality.",
        "My bank account said 'it's giving broke' and honestly it's not wrong.",
        "Currently in my 'no thoughts, just vibes' era and it's actually going well.",
        "The way I gaslight myself into thinking I'm productive by making lists I never complete.",
        "Tell me you're chronically online without telling me you're chronically online.",
        "Hot take: Thinking about doing something productive counts as being productive.",
        "My sleep schedule is giving 'trust issues' and I'm the one causing them.",
        "Not my brain playing the same 3 songs on repeat while I have a 500+ song playlist."
    ],

    // Creative Content Templates
    creativePrompts: [
        "Design a city where emotions control the weather. Describe a typical day.",
        "Write about a library where books come alive at night and debate their stories.",
        "Create a character who collects forgotten dreams. What's their most precious find?",
        "Imagine a world where colors have sounds. Describe a sunset.",
        "Write about the last person on Earth who remembers how to tell jokes.",
        "Create a museum of impossible things. What's the main exhibit?",
        "Describe a conversation between coffee and tea about who's more essential.",
        "Write about a painter who can only paint the future, never the present.",
        "Imagine a world where memories are currency. What's your richest memory?",
        "Create a character whose superpower is making people forget their anxieties."
    ],

    artPrompts: [
        "Paint the sound of laughter using only geometric shapes.",
        "Sketch what hope looks like on a rainy Tuesday morning.",
        "Create a color palette for the feeling of nostalgia.",
        "Design a logo for a company that sells bottled silence.",
        "Illustrate the moment before inspiration strikes.",
        "Draw what your favorite song tastes like.",
        "Create a visual representation of a comfortable silence between friends.",
        "Design a poster for a festival celebrating forgotten words.",
        "Sketch the architecture of a daydream.",
        "Illustrate the space between wake and sleep."
    ],

    // Chill Content Templates
    chillQuotes: [
        "The universe is under no obligation to make sense to you.",
        "Sometimes the most productive thing you can do is rest.",
        "You are exactly where you need to be right now.",
        "Breathe. You are not your thoughts.",
        "Peace comes from within. Don't seek it without.",
        "The quieter you become, the more you can hear.",
        "Let it be. Let it flow. Let it go.",
        "In the end, we only regret the chances we didn't take.",
        "Your vibe attracts your tribe.",
        "Progress is impossible without change."
    ],

    // Inspirational Quotes
    inspirationalQuotes: [
        "Your limitation—it's only your imagination.",
        "Great things never come from comfort zones.",
        "Dream it. Wish it. Do it.",
        "Success doesn't just find you. You have to go out and get it.",
        "The harder you work for something, the greater you'll feel when you achieve it.",
        "Dream bigger. Do bigger.",
        "Don't stop when you're tired. Stop when you're done.",
        "Wake up with determination. Go to bed with satisfaction.",
        "Do something today that your future self will thank you for.",
        "Little things make big days.",
        "It's going to be hard, but hard does not mean impossible.",
        "Don't wait for opportunity. Create it.",
        "Sometimes we're tested not to show our weaknesses, but to discover our strengths.",
        "The key to success is to focus on goals, not obstacles.",
        "Dream it. Believe it. Build it.",
        "Stars can't shine without darkness.",
        "You are stronger than you think.",
        "Believe in yourself and you will be unstoppable.",
        "Your only limit is your mind.",
        "Push yourself, because no one else is going to do it for you."
    ],

    // Motivational Quotes
    motivationalQuotes: [
        "The only way to do great work is to love what you do.",
        "Believe you can and you're halfway there.",
        "Don't watch the clock; do what it does. Keep going.",
        "You don't have to be great to start, but you have to start to be great.",
        "The future belongs to those who believe in the beauty of their dreams.",
        "It always seems impossible until it's done.",
        "What you get by achieving your goals is not as important as what you become by achieving your goals.",
        "You are never too old to set another goal or to dream a new dream.",
        "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        "The only impossible journey is the one you never begin.",
        "Everything you've ever wanted is on the other side of fear.",
        "Don't be pushed around by the fears in your mind. Be led by the dreams in your heart.",
        "Hardships often prepare ordinary people for an extraordinary destiny.",
        "Believe in yourself. You are braver than you think, more talented than you know, and capable of more than you imagine.",
        "I learned that courage was not the absence of fear, but the triumph over it.",
        "You don't need to see the whole staircase, just take the first step.",
        "Life is 10% what happens to you and 90% how you react to it.",
        "Don't limit your challenges. Challenge your limits.",
        "Fall seven times and stand up eight.",
        "A journey of a thousand miles begins with a single step."
    ],

    // Success Quotes
    successQuotes: [
        "Success is not how high you have climbed, but how you make a positive difference to the world.",
        "Success usually comes to those who are too busy to be looking for it.",
        "The road to success and the road to failure are almost exactly the same.",
        "Success is walking from failure to failure with no loss of enthusiasm.",
        "The secret of success is to do the common thing uncommonly well.",
        "I find that the harder I work, the more luck I seem to have.",
        "Success is not the key to happiness. Happiness is the key to success.",
        "Don't be afraid to give up the good to go for the great.",
        "Opportunities don't happen. You create them.",
        "Success is liking yourself, liking what you do, and liking how you do it.",
        "If you really look closely, most overnight successes took a long time.",
        "The way to get started is to quit talking and begin doing.",
        "The successful warrior is the average man, with laser-like focus.",
        "Success seems to be connected with action. Successful people keep moving.",
        "Don't aim for success if you want it; just do what you love and believe in.",
        "Success is doing ordinary things extraordinarily well.",
        "The only place where success comes before work is in the dictionary.",
        "Your positive action combined with positive thinking results in success.",
        "Success is a journey, not a destination.",
        "The difference between who you are and who you want to be is what you do."
    ],

    // Wisdom Quotes
    wisdomQuotes: [
        "The only true wisdom is in knowing you know nothing.",
        "In the end, we will remember not the words of our enemies, but the silence of our friends.",
        "The best time to plant a tree was 20 years ago. The second best time is now.",
        "A smooth sea never made a skilled sailor.",
        "You cannot shake hands with a clenched fist.",
        "The greatest glory in living lies not in never falling, but in rising every time we fall.",
        "Turn your wounds into wisdom.",
        "The mind is everything. What you think you become.",
        "We can easily forgive a child who is afraid of the dark; the real tragedy of life is when men are afraid of the light.",
        "Wisdom is not a product of schooling but of the lifelong attempt to acquire it.",
        "The unexamined life is not worth living.",
        "Count your age by friends, not years. Count your life by smiles, not tears.",
        "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.",
        "The only way to make sense out of change is to plunge into it, move with it, and join the dance.",
        "Knowledge speaks, but wisdom listens.",
        "The fool doth think he is wise, but the wise man knows himself to be a fool.",
        "In three words I can sum up everything I've learned about life: it goes on.",
        "Be kind, for everyone you meet is fighting a hard battle.",
        "The purpose of our lives is to be happy.",
        "Life is what happens when you're busy making other plans."
    ],

    // Courage Quotes
    courageQuotes: [
        "Courage is resistance to fear, mastery of fear, not absence of fear.",
        "You gain strength, courage, and confidence by every experience in which you really stop to look fear in the face.",
        "Courage doesn't always roar. Sometimes courage is the quiet voice at the end of the day saying I will try again tomorrow.",
        "It takes courage to grow up and become who you really are.",
        "Have the courage to follow your heart and intuition.",
        "Courage is grace under pressure.",
        "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.",
        "All our dreams can come true if we have the courage to pursue them.",
        "Courage is being scared to death but saddling up anyway.",
        "Life shrinks or expands in proportion to one's courage.",
        "The brave man is not he who does not feel afraid, but he who conquers that fear.",
        "Without fear there cannot be courage.",
        "Courage is found in unlikely places.",
        "He who is not courageous enough to take risks will accomplish nothing in life.",
        "Courage is the most important of all the virtues because without courage, you can't practice any other virtue consistently.",
        "You will never do anything in this world without courage. It is the greatest quality of the mind next to honor.",
        "Courage is what it takes to stand up and speak; courage is also what it takes to sit down and listen.",
        "With courage you will dare to take risks, have the strength to be compassionate, and the wisdom to be humble.",
        "Fear is only as deep as the mind allows.",
        "Do the thing you fear and the death of fear is certain."
    ],

    // Growth & Change Quotes
    growthQuotes: [
        "Growth is painful. Change is painful. But nothing is as painful as staying stuck somewhere you don't belong.",
        "If you want something you've never had, you must be willing to do something you've never done.",
        "Be not afraid of growing slowly; be afraid only of standing still.",
        "The only person you are destined to become is the person you decide to be.",
        "Change is hard at first, messy in the middle, and gorgeous at the end.",
        "Life begins at the end of your comfort zone.",
        "You can't go back and change the beginning, but you can start where you are and change the ending.",
        "Your life does not get better by chance, it gets better by change.",
        "If you don't like something, change it. If you can't change it, change your attitude.",
        "The secret of change is to focus all of your energy not on fighting the old, but on building the new.",
        "Don't be afraid to start over. It's a brand new opportunity to rebuild what you truly want.",
        "Sometimes the smallest step in the right direction ends up being the biggest step of your life.",
        "Growth and comfort do not coexist.",
        "Every next level of your life will demand a different you.",
        "You are confined only by the walls you build yourself.",
        "Change the way you look at things and the things you look at change.",
        "If you want to fly, you have to give up what weighs you down.",
        "The greatest discovery of all time is that a person can change their future by merely changing their attitude.",
        "Change will not come if we wait for some other person or some other time. We are the ones we've been waiting for.",
        "Progress is impossible without change, and those who cannot change their minds cannot change anything."
    ],

    reflectionPrompts: [
        "What small moment from today made you smile?",
        "If you could send a message to your past self, what would you say?",
        "What are three things you're grateful for right now?",
        "What does your ideal day look like?",
        "What belief about yourself would you like to change?",
        "What's a compliment you wish someone would give you?",
        "What's one thing you've been avoiding that you need to face?",
        "How do you want people to remember you?",
        "What would you do if you knew you couldn't fail?",
        "What does happiness mean to you today?"
    ],

    // Brain Content Templates
    riddleSetups: [
        "I speak without a mouth and hear without ears. I have no body, but come alive with wind. What am I?",
        "The more you take, the more you leave behind. What am I?",
        "I have cities but no houses, forests but no trees, and water but no fish. What am I?",
        "What can travel around the world while staying in a corner?",
        "I'm light as a feather, yet the strongest person can't hold me for long. What am I?",
        "What gets wetter the more it dries?",
        "What has hands but cannot clap?",
        "What has a neck but no head?",
        "What comes once in a minute, twice in a moment, but never in a thousand years?",
        "What has many keys but can't open a single lock?"
    ],

    riddleAnswers: [
        "An echo",
        "Footsteps",
        "A map",
        "A stamp",
        "Your breath",
        "A towel",
        "A clock",
        "A bottle",
        "The letter 'M'",
        "A piano"
    ],

    brainTeasers: [
        "If you have me, you want to share me. If you share me, you don't have me. What am I? (Answer: A secret)",
        "A man pushes his car to a hotel and tells the owner he's bankrupt. Why? (Answer: He's playing Monopoly)",
        "What disappears the moment you say its name? (Answer: Silence)",
        "I am taken from a mine and shut up in a wooden case. Yet I am used by everyone. What am I? (Answer: Pencil lead)",
        "What belongs to you but others use it more than you? (Answer: Your name)",
        "The more of this there is, the less you see. What is it? (Answer: Darkness)",
        "What runs but never walks, has a mouth but never talks? (Answer: A river)",
        "I have branches but no fruit, trunk, or leaves. What am I? (Answer: A bank)",
        "What can you break without touching it? (Answer: A promise)",
        "What goes up but never comes down? (Answer: Your age)"
    ],

    // Story Templates
    storyStarters: [
        "The last message from Earth arrived 100 years late, and it changed everything we knew about our colony.",
        "She found her grandmother's diary and realized they had lived the exact same life, 50 years apart.",
        "The antique shop sold memories instead of objects, and today there was a blue-light special.",
        "Every night at 3:33 AM, his alarm would go off with a different message from his future self.",
        "The city had been abandoned for decades, but someone was still turning on the lights every evening.",
        "Her paintings predicted the future, but only tragedies. She stopped painting for 5 years, until today.",
        "The café at the end of the universe served the best coffee and the worst truths about your life.",
        "He could hear what plants were thinking, and the garden had a lot of opinions about his lifestyle.",
        "The last library on Earth was run by ghosts who refused to let their stories be forgotten.",
        "She woke up with someone else's memories and had to decide whether to return them."
    ],

    mysteryStories: [
        "The detective knew the painting was a forgery, but not because of the art - because of what was painted in the reflection.",
        "Every tenant in apartment 404 disappeared on their 40th day of residency. She moved in yesterday.",
        "The time capsule from 1985 contained a smartphone with one video file. It was recorded tomorrow.",
        "His shadow started moving independently three days ago. Today, it waved at him.",
        "The town's population sign changed every morning, but the number of people never did.",
        "She received a thank you note for saving someone's life. She had never saved anyone's life. Yet.",
        "The ancient tree in the park whispered secrets, but only to those about to make a life-changing decision.",
        "Every mirror in the house showed a different version of the room, and in one of them, someone was watching.",
        "The radio played songs from the future, but they were all about her life.",
        "His dreams were being broadcast on an old TV channel that supposedly went off air in 1997."
    ],

    // Helper method to get random item
    random(array) {
        return array[Math.floor(Math.random() * array.length)];
    },

    // Daily Quotes - One quote per day
    dailyQuotes: [
        "The best way to predict the future is to create it.",
        "Your life is your message to the world. Make it inspiring.",
        "Every day is a new beginning. Take a deep breath and start again.",
        "The only limit to our realization of tomorrow is our doubts of today.",
        "Believe in yourself and all that you are.",
        "Don't count the days, make the days count.",
        "You are capable of amazing things.",
        "Today is full of possibilities.",
        "Make today so awesome that yesterday gets jealous.",
        "Your potential is endless.",
        "Be the reason someone smiles today.",
        "Every accomplishment starts with the decision to try.",
        "You are braver than you believe, stronger than you seem.",
        "Create the life you can't wait to wake up to.",
        "Your vibe attracts your tribe.",
        "Do something today that your future self will thank you for.",
        "The difference between ordinary and extraordinary is that little extra.",
        "You didn't come this far to only come this far.",
        "Make yourself proud today.",
        "Your story is not over yet.",
        "Progress, not perfection.",
        "You are exactly where you need to be.",
        "Trust the timing of your life.",
        "Small steps every day lead to big changes.",
        "You are writing your own story. Make it a good one.",
        "Difficult roads often lead to beautiful destinations.",
        "Your attitude determines your direction.",
        "Be a voice, not an echo.",
        "Life is tough, but so are you.",
        "You deserve the love you keep trying to give everyone else.",
        "The magic happens outside your comfort zone."
    ],

    // Get daily quote (same quote for the entire day)
    getDailyQuote() {
        const today = new Date().toDateString();
        const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
        const quoteIndex = dayOfYear % this.dailyQuotes.length;
        return this.dailyQuotes[quoteIndex];
    },

    // Generate unique fun content
    generateFun() {
        const types = ['joke', 'scenario', 'genz'];
        const type = this.random(types);
        
        if (type === 'joke') {
            const index = Math.floor(Math.random() * this.jokeSetups.length);
            return `<div class="joke-card">
                <h3>😄 Here's one for you:</h3>
                <p class="joke-setup">${this.jokeSetups[index]}</p>
                <p class="joke-punchline">${this.jokePunchlines[index]}</p>
            </div>`;
        } else if (type === 'scenario') {
            return `<div class="scenario-card">
                <h3>🎭 Funny Scenario</h3>
                <p>${this.random(this.funScenarios)}</p>
            </div>`;
        } else {
            return `<div class="genz-card">
                <h3>✨ Mood</h3>
                <p>${this.random(this.genZContent)}</p>
            </div>`;
        }
    },

    // Generate creative content
    generateCreative() {
        const types = ['prompt', 'art'];
        const type = this.random(types);
        
        if (type === 'prompt') {
            return `<div class="prompt-card">
                <h3>🎨 Creative Prompt</h3>
                <p>${this.random(this.creativePrompts)}</p>
                <small style="opacity: 0.7; margin-top: 1rem; display: block;">Take 5 minutes and let your imagination run wild.</small>
            </div>`;
        } else {
            return `<div class="art-card">
                <h3>🖌️ Art Challenge</h3>
                <p>${this.random(this.artPrompts)}</p>
                <small style="opacity: 0.7; margin-top: 1rem; display: block;">No rules, just create.</small>
            </div>`;
        }
    },

    // Generate chill content
    generateChill() {
        const types = ['quote', 'reflection', 'inspirational', 'motivational', 'success', 'wisdom', 'courage', 'growth'];
        const type = this.random(types);
        
        if (type === 'quote') {
            return `<div class="quote-card">
                <h3>🌙 Take a breath</h3>
                <p style="font-style: italic; font-size: 1.3rem; line-height: 2;">"${this.random(this.chillQuotes)}"</p>
            </div>`;
        } else if (type === 'reflection') {
            return `<div class="reflection-card">
                <h3>💭 Reflection Moment</h3>
                <p>${this.random(this.reflectionPrompts)}</p>
                <small style="opacity: 0.7; margin-top: 1rem; display: block;">There's no right answer. Just think.</small>
            </div>`;
        } else if (type === 'inspirational') {
            return `<div class="quote-card">
                <h3>✨ Inspiration</h3>
                <p style="font-style: italic; font-size: 1.3rem; line-height: 2;">"${this.random(this.inspirationalQuotes)}"</p>
            </div>`;
        } else if (type === 'motivational') {
            return `<div class="quote-card">
                <h3>💪 Motivation</h3>
                <p style="font-style: italic; font-size: 1.3rem; line-height: 2;">"${this.random(this.motivationalQuotes)}"</p>
            </div>`;
        } else if (type === 'success') {
            return `<div class="quote-card">
                <h3>🏆 Success Mindset</h3>
                <p style="font-style: italic; font-size: 1.3rem; line-height: 2;">"${this.random(this.successQuotes)}"</p>
            </div>`;
        } else if (type === 'wisdom') {
            return `<div class="quote-card">
                <h3>🦉 Wisdom</h3>
                <p style="font-style: italic; font-size: 1.3rem; line-height: 2;">"${this.random(this.wisdomQuotes)}"</p>
            </div>`;
        } else if (type === 'courage') {
            return `<div class="quote-card">
                <h3>🔥 Courage</h3>
                <p style="font-style: italic; font-size: 1.3rem; line-height: 2;">"${this.random(this.courageQuotes)}"</p>
            </div>`;
        } else {
            return `<div class="quote-card">
                <h3>🌱 Growth</h3>
                <p style="font-style: italic; font-size: 1.3rem; line-height: 2;">"${this.random(this.growthQuotes)}"</p>
            </div>`;
        }
    },

    // Generate brain content
    generateBrain() {
        const types = ['riddle', 'teaser'];
        const type = this.random(types);
        
        if (type === 'riddle') {
            const index = Math.floor(Math.random() * this.riddleSetups.length);
            return `<div class="riddle-card">
                <h3>🧩 Riddle Time</h3>
                <p class="riddle-question">${this.riddleSetups[index]}</p>
                <details style="margin-top: 1.5rem; cursor: pointer;">
                    <summary style="color: var(--accent-primary); font-weight: 500;">Show Answer</summary>
                    <p style="margin-top: 1rem; color: var(--success);">${this.riddleAnswers[index]}</p>
                </details>
            </div>`;
        } else {
            return `<div class="teaser-card">
                <h3>🧠 Brain Teaser</h3>
                <p>${this.random(this.brainTeasers)}</p>
            </div>`;
        }
    },

    // Generate story content
    generateStory() {
        const types = ['starter', 'mystery'];
        const type = this.random(types);
        
        if (type === 'starter') {
            return `<div class="story-card">
                <h3>📖 Story Starter</h3>
                <p>${this.random(this.storyStarters)}</p>
                <small style="opacity: 0.7; margin-top: 1rem; display: block;">Where does the story go from here?</small>
            </div>`;
        } else {
            return `<div class="mystery-card">
                <h3>🔍 Mystery Fragment</h3>
                <p>${this.random(this.mysteryStories)}</p>
                <small style="opacity: 0.7; margin-top: 1rem; display: block;">What happens next?</small>
            </div>`;
        }
    }
};

// Complete Storybook Collection by Ememzyvisuals
const Storybook = {
    stories: [
        {
            id: 1,
            title: "The Last Signal",
            genre: "Sci-Fi Thriller",
            description: "In 2087, humanity receives its final transmission from Earth. Deep space colony Nexus-7 must unravel the mystery before time runs out.",
            coverColor: "#6366f1",
            chapters: [
                {
                    number: 1,
                    title: "The Silent World",
                    content: `The observation deck of Nexus-7 hummed with the soft whir of life support systems, a sound that had become as natural as breathing to Commander Sarah Chen. She stood before the massive viewport, watching the distant blue marble that was Earth, now just a pale dot against the cosmic void. Forty-seven years had passed since the colony ship left home, carrying fifteen thousand souls to establish humanity's first deep-space settlement.

Sarah's reflection stared back at her from the reinforced glass—gray streaks in her black hair, lines etched around her eyes from years of commanding in the unforgiving darkness of space. At fifty-two, she was among the original colonists who had left Earth as young adults, full of hope and dreams of building a new world.

The transmission from Earth changed everything. Static filled the speakers, then a voice emerged—fractured, desperate, barely recognizable. The message dissolved into white noise, leaving Sarah and her crew to face a terrifying reality: they might be all that remained of humanity.

As the team dispersed to their tasks, Sarah returned to the observation deck. Earth was still there, a faint glimmer in the endless night. But for the first time in forty-seven years, she felt completely and utterly alone in the universe.`
                },
                {
                    number: 2,
                    title: "Emergency Council",
                    content: `The colony's emergency council convened in the central dome. Twenty-five of Nexus-7's most critical personnel gathered around the holographic table, their faces illuminated by the soft blue glow showing Earth's last known status.

Sarah stood at the head of the table. Every major broadcast station was offline. Satellite networks were dark. Even the automated deep-space beacons had stopped transmitting. This level of failure suggested either catastrophic technological collapse or something far worse.

The debate continued for hours. By the time the council adjourned, they had established protocols: continue attempting contact with Earth, begin inventory of all critical resources, upgrade colony defenses discreetly, and maintain radio silence with other colonies until they understood the situation better.

Sarah remained alone in the chamber, surrounded by the silent universe, carrying the weight of fifteen thousand lives and perhaps the entire future of the human race on her shoulders.`
                },
                {
                    number: 3,
                    title: "The Hidden Message",
                    content: `Three days of relentless work had left Elizabeth Harrison exhausted. The encrypted data packet from Earth's final transmission had become an obsession. Lines of code scrolled across multiple screens, each representing a different decryption approach.

Then suddenly, text appeared. Real, readable text. The message was from Dr. Adrian Thorne, revealing a horrifying truth: Earth wasn't destroyed—it was under occupation by an alien alliance called the Sovereignty.

They hadn't attacked with weapons. They attacked with technology, seizing control of Earth's entire digital infrastructure within hours. Humanity was imprisoned in its own world, cut off from the colonies, with no hope of resistance.

The Sovereignty didn't know about the deep-space colonies yet. The message was clear: stay hidden, don't respond, and whatever you do, don't let them find you. Humanity's future was now in the hands of the scattered colonies.`
                },
                {
                    number: 4,
                    title: "Echoes in the Dark",
                    content: `Lieutenant Marcus Webb had been scanning the depths of space for whispers from other human settlements. The monitoring station was cold, but tonight, he heard something—a signal, structured, artificial, human.

A voice emerged, distorted and fragmented: "Sanctuary Station... supplies critical... anyone receiving... respond on..."

Over the next seventy-two hours, Marcus cataloged eleven distinct signals. Some were automated distress beacons, others desperate messages cast into the void. But one was different—organized, methodical, from a station called New Prometheus.

Then came the transmission that changed everything: "Under attack... they found us... Meridian Station requesting assistance... they're breaching... don't respond, they're tracing—"

The transmission ended in screaming and static. The Sovereignty wasn't just on Earth. They were hunting. And Nexus-7 was about to join the fight.`
                },
                {
                    number: 5,
                    title: "Alliance of the Scattered",
                    content: `The response from New Prometheus arrived with coordinates for a secret conference. Sarah knew this was the moment that would define Nexus-7's future.

Ships arrived at the unmarked point in space, each maintaining distance. Then a massive Titan-class mobile platform decloaked at the center. Director Katherine Walsh welcomed them to the first Free Humanity Conference.

Around the table sat representatives from six other colonies. Walsh's holographic display showed the grim reality: eighteen confirmed free human settlements, approximately 127,000 people. That's all of free humanity.

The Sovereignty was working outward from Earth, systematically absorbing or eliminating colonies. They had eighteen months, maybe two years, before they found all of them.

One by one, hands rose in agreement. The Free Colonies Coalition was born. For the first time since Earth went silent, humanity's scattered children weren't alone anymore.`
                },
                {
                    number: 6,
                    title: "The Technology of Chains",
                    content: `Elizabeth Harrison's laboratory became command central for the Coalition's scientific initiative. The Sovereignty's control technology was elegant in its brutality—quantum entanglement communicators that turned humanity's own systems into chains.

Marcus made the breakthrough: they could generate a resonance cascade through the quantum network, temporarily disrupting the Sovereignty's surveillance. Minutes, maybe hours of blindness—enough for colonies to evacuate or launch coordinated strikes.

Over three months, the quantum disruptor took shape. Each colony contributed rare materials, specialized components, and brilliant minds. The device was massive, covered in quantum field generators that would make Earth's best scientists weep with envy.

But Dr. Chen discovered something terrifying in the biological data: the Sovereignty was performing neural modifications, not just for control, but preparing humanity for something called "the Integration." Whatever the Sovereignty's ultimate goal was, enslaving humanity was just phase one.

The countdown to the Meridian operation began. Humanity's scattered colonies were about to strike their first blow.`
                },
                {
                    number: 7,
                    title: "Operation Broken Chain",
                    content: `The rescue fleet assembled in dark space. Seven ships prepared for Operation Broken Chain. The quantum disruptor activated, creating massive disruption in Sovereignty networks. They were blind.

The fleet jumped to Meridian Station. What they found was horrifying—the station barely recognizable, grafted with Sovereignty structures. Inside, hundreds of humans sat in geometric pods, neural cables extracting and modifying their consciousness.

Sarah and Elizabeth freed the survivors, but alarms shrieked. Sovereignty enforcers poured in. The evacuation became a running battle through twisted corridors, humans fighting with desperation against mechanical precision.

They rescued 3,847 people—less than a third of Meridian's population, but 3,847 souls who would have been lost forever. As they jumped to safety, Elizabeth revealed data from the station: the Great Integration was real, scheduled for eighteen months from now.

They'd won today's battle, but the war for humanity's survival was just beginning. And the clock was ticking.`
                },
                {
                    number: 8,
                    title: "The Cost of Victory",
                    content: `Nexus-7 welcomed the Meridian survivors with prepared medical facilities. Dr. Chen worked around the clock treating effects of prolonged neural interface connection. The Sovereignty's modifications had been thorough, designed to erase identity and replace it with compliance.

Sarah called a colony-wide assembly. She explained the situation honestly: the Sovereignty was planning the Great Integration in eighteen months. But she also shared hope—the Coalition network, new technologies, the possibility of fighting back.

After the assembly, Elizabeth approached with news: Director Walsh wanted an emergency council session. Intelligence had detected Sovereignty ships conducting systematic searches. They had weeks, maybe months, before being found.

The Coalition debated solutions: evacuate, scatter, or establish a hidden base in the Veil nebula. Hard decisions were made about survival versus abandonment of decades of work.

Then came a message from Admiral Reeves about Earth's hidden contingency plan—weapons, ships, resources waiting to be activated. A liberation of Earth seemed insane, suicidal, impossible.

And exactly the kind of impossible humanity specialized in making possible.`
                },
                {
                    number: 9,
                    title: "The Hidden Arsenal",
                    content: `Admiral Reeves's coordinates led to the Bastion—a secret military installation the size of a small moon, completely automated and waiting for activation. Fifty years in construction, it was humanity's last line of defense.

The AI accepted their emergency but wouldn't grant command without proper Earth Defense Force credentials. They needed to find surviving EDF personnel, specifically General Katherine Mallory, who had command authority.

Among the Meridian survivors was Commander Park, whose damaged memories revealed an underground resistance on Earth. Reeves confirmed: if Mallory was alive and part of the resistance, she could activate the Bastion.

Sarah volunteered to lead the infiltration mission. They would have four hours once planetside before their masking technology failed. Four hours to find the resistance, locate Mallory, and get out.

The strike team assembled. As they prepared for launch, Elizabeth handed Sarah an intelligence package. Sarah watched Earth grow larger in the viewscreen—a blue marble that looked peaceful from space.

But she knew the truth. And she had four hours to start changing it.`
                },
                {
                    number: 10,
                    title: "Homecoming",
                    content: `Earth looked wrong from orbit. Cities were dimmed, restructured into geometric patterns. Sarah's team descended to San Francisco, now Integration Zone 7, landing in overgrown Golden Gate Park.

Commander Park led them through old BART tunnels to the resistance base. They met General Katherine Mallory—former Supreme Commander of Earth Defense Force, now leader of three hundred survivors hiding underground.

Mallory confirmed the Great Integration was real. In eighteen months, every human under Sovereignty control would undergo simultaneous neural modification. They'd still look human but wouldn't be anymore.

Sarah offered the Bastion in exchange for extracting all three hundred resistance members. The logistics were impossible, but Sarah insisted: "We don't leave people behind."

The extraction began smoothly until their masking technology failed early. Sovereignty forces converged. What followed was a desperate last stand—resistance fighters holding the line while shuttles evacuated everyone.

They escaped through a hail of weapons fire, the Coalition fleet covering their extraction. All 327 personnel accounted for.

Mallory settled into the co-pilot's seat: "Course for the Bastion. We have a weapon system to activate and a war to win."

The fleet jumped to hyperspace, carrying Earth's resistance and humanity's hope. Behind them, Earth hung in space, still occupied, still waiting.

But not for much longer. The war for Earth was about to begin.`
                }
            ]
        },
        {
            id: 2,
            title: "Whispers of the Forgotten City",
            genre: "Mystery Fantasy",
            description: "Archaeologist Maya discovers a city that exists between memories and reality. But some secrets were buried for a reason.",
            coverColor: "#8b5cf6",
            chapters: [
                {
                    number: 1,
                    title: "The Map in the Attic",
                    content: `The old house smelled of dust and forgotten time. Maya Sullivan stood in her grandmother's attic, surrounded by decades of memories. Her grandmother Eleanor had passed away three weeks ago, taking with her a lifetime of stories Maya had never recorded.

The map was hidden in a leather case at the bottom of a steamer trunk. The parchment shimmered faintly, covered in symbols belonging to no known writing system. But it was the city depicted that made Maya's breath catch—buildings that twisted into impossible dimensions, streets that curved in ways that defied geometry.

Beneath was a letter from her grandmother revealing the truth: the map was real, the city was real. It was called Mnemosia, the City of Forgotten Memories, existing in the space between what we remember and what actually happened.

Maya became obsessed, spending a week decoding the symbols using her grandmother's research on memorial languages. The path led not to a physical location but to a specific state of mind.

She drove to coordinates in an old growth forest. Sitting on a fallen log, she felt it—a shimmer in the air, barely perceptible. The sensation of almost remembering something important.

Maya stepped into the shimmer and left the ordinary world behind. The forest was wrong now. The light fell differently. And ahead, visible through the trees, were buildings. Impossible buildings.

Maya had found Mnemosia. And somewhere in its twisted streets lay the answer to why her grandmother had spent seventy years trying to return.`
                }
            ]
        }
    ],
    
    getStory(storyId) {
        return this.stories.find(s => s.id === storyId);
    },
    
    getChapter(storyId, chapterNumber) {
        const story = this.getStory(storyId);
        if (!story) return null;
        return story.chapters.find(c => c.number === chapterNumber);
    }
};
