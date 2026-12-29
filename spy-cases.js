// Your Call: Spies. One real operation a day, pass holders only.
// Same format as cases.js: option "a" is what really happened. Never reorder; append with window.YC_CASES.push(...).
window.YC_CASES = [
  {
    id: "mincemeat1943", codename: "Pocket Litter", brief: "A briefcase, a body and a very big lie.",
    stake: { label: "Deception holding", start: 100, unit: "%", headline: "The lie held at {v}%." },
    story: "The Allies are about to invade Sicily, and everyone knows it, the enemy included. You need to convince them the real target is somewhere else entirely.",
    steps: [
      { when: "Early 1943: The messenger", setup: "Fake plans need to reach the enemy in a way they'll believe.",
        opts: [
          { id: "a", t: "Plant them on a dead man dressed as an officer", s: "A 'courier' who washed up after a plane crash", cost: 0, r: "A body that can't be questioned, and a briefcase full of lies." },
          { id: "b", t: "Leak them through a double agent", s: "Tried and tested", cost: 30, r: "the enemy expects leaks like that and checks hard." },
          { id: "c", t: "Broadcast them on a code they can break", s: "Let them overhear", cost: 40, r: "it's too convenient, and they smell a trap." } ],
        truth: "British intelligence decided to plant fake invasion plans on a dead body disguised as a Royal Marines officer." },
      { when: "Spring: The details", setup: "Enemy officers will search everything on him.",
        opts: [
          { id: "a", t: "Fill his pockets with a whole fake life", s: "Love letters, theatre stubs, an overdraft notice", cost: 0, r: "He reads like a real man with a real life." },
          { id: "b", t: "Just the papers", s: "Keep it clean", cost: 25, r: "a man with nothing but secret papers looks planted." },
          { id: "c", t: "Make him a famous senior officer", s: "More important, more believed", cost: 30, r: "they check, and he doesn't exist." } ],
        truth: "His pockets were filled with 'pocket litter': a photo of a fiancée, love letters, theatre ticket stubs and a letter from his bank." },
      { when: "April: The drop", setup: "The body has to wash up somewhere the papers will be passed on.",
        opts: [
          { id: "a", t: "Off the coast of Spain, near an enemy agent", s: "Neutral country, friendly to the enemy", cost: 0, r: "A submarine slips him into the sea off Spain at dawn." },
          { id: "b", t: "On a British beach", s: "Then let the news leak", cost: 40, r: "the enemy never gets to touch the briefcase." },
          { id: "c", t: "Drop him over enemy land from a plane", s: "Straight into their hands", cost: 20, r: "a fall leaves the wrong kind of injuries." } ],
        truth: "A British submarine released the body off the coast of Huelva in Spain, where a German agent was known to be active." },
      { when: "May: Getting it back", setup: "The Spanish hand the briefcase back. Was it opened?",
        opts: [
          { id: "a", t: "Check the letters for signs, and act desperate to get them back", s: "Make it look like they matter", cost: 5, r: "The letters had been opened and resealed. The enemy has read every word." },
          { id: "b", t: "Act like it doesn't matter", s: "Play it cool", cost: 20, r: "if it doesn't matter to you, why would it to them?" },
          { id: "c", t: "Demand an investigation", s: "Make a big fuss", cost: 15, r: "the fuss is so loud it looks staged." } ],
        truth: "The British made urgent requests for the papers. When they came back, tests showed the letters had been opened and carefully resealed." },
      { when: "Summer: Holding the line", setup: "The enemy is moving troops, but not all of them.",
        opts: [
          { id: "a", t: "Keep the story going with more fake signals", s: "Reinforce the lie", cost: 0, r: "Troops and ships head to Greece and Sardinia. The landings in Sicily face far less than they might have." },
          { id: "b", t: "Go now while they're confused", s: "Strike early", cost: 20, r: "the invasion isn't ready." },
          { id: "c", t: "Admit nothing and wait", s: "Let it run itself", cost: 10, r: "doubts creep in on the other side." } ],
        truth: "German commanders sent forces to defend Greece and Sardinia. When the Allies landed in Sicily in July 1943, they faced far less resistance than expected." }
    ],
    identify: { options: ["Operation Mincemeat (1943)", "Operation Fortitude (1944)", "The Cicero affair (1943)", "Operation Bodyguard (1944)"],
      clues: ["The fake papers washed up in Spain in 1943.", "The 'courier' was already dead."] },
    bonus: { pre: "...the fake officer's papers named him Major William", post: "...", answer: "Martin", accept: ["martin"] },
    ending: "In April 1943 British intelligence floated a dead man dressed as 'Major William Martin' off Spain with fake invasion plans. The enemy believed them and moved forces away from Sicily, which the Allies invaded that July."
  },
  {
    id: "garbo1944", codename: "Imaginary Friends", brief: "One man. Twenty-seven agents. None of them real.",
    stake: { label: "Deception holding", start: 100, unit: "%", headline: "Your lie held at {v}%." },
    story: "You're a Spanish double agent. The enemy thinks you run a whole network of spies in Britain. In fact you made them all up, with British intelligence helping.",
    steps: [
      { when: "1942: The network", setup: "The enemy wants more and more reports. You can only be in one place.",
        opts: [
          { id: "a", t: "Invent more agents", s: "Each with a name, a job and a personality", cost: 0, r: "Your fake network grows to two dozen people." },
          { id: "b", t: "Report less", s: "Keep it believable", cost: 20, r: "they start wondering why you're slowing down." },
          { id: "c", t: "Recruit real people", s: "Actual sub-agents", cost: 30, r: "real people can be caught, and talk." } ],
        truth: "With British help, the double agent invented a network of about two dozen fictional sub-agents, each with a backstory." },
      { when: "1944: The big lie", setup: "The Allies are about to land in Normandy.",
        opts: [
          { id: "a", t: "Tell them Normandy is a fake and the real attack comes later at Calais", s: "Back it up with fake armies", cost: 0, r: "The enemy keeps its strongest forces waiting at Calais." },
          { id: "b", t: "Say nothing about the landings", s: "Don't risk it", cost: 40, r: "they move everything to Normandy." },
          { id: "c", t: "Point them at Norway", s: "As far away as possible", cost: 20, r: "they don't believe the Allies would go that far." } ],
        truth: "His reports backed the Allied deception that Normandy was a feint and the main invasion would come at Calais." },
      { when: "5 June: The warning", setup: "To stay trusted, you need to warn them about D-Day. But you can't let it help them.",
        opts: [
          { id: "a", t: "Send the warning, timed to arrive too late", s: "Real, accurate and useless", cost: 0, r: "The message comes in hours before the landings, when it can't change a thing." },
          { id: "b", t: "Don't warn them at all", s: "Safer", cost: 30, r: "after the landings, they wonder why their best spy said nothing." },
          { id: "c", t: "Warn them days early", s: "Make yourself a hero", cost: 50, r: "they have time to act on it." } ],
        truth: "With British approval, he sent a warning that the invasion was coming, timed to arrive too late to make any difference." },
      { when: "After the landings: Holding them back", setup: "Enemy commanders want to rush their reserves to Normandy.",
        opts: [
          { id: "a", t: "Insist Normandy is a trick and Calais is still coming", s: "Your most important message", cost: 5, r: "Armoured divisions wait at Calais for weeks for an attack that never comes." },
          { id: "b", t: "Admit you were wrong", s: "Keep your credibility", cost: 40, r: "they send everything to Normandy." },
          { id: "c", t: "Go quiet", s: "Let them decide", cost: 25, r: "silence makes them think for themselves." } ],
        truth: "Days after D-Day he insisted Normandy was a diversion. Enemy forces were held back near Calais for weeks." },
      { when: "Later in 1944: The medal", setup: "The enemy wants to thank you.",
        opts: [
          { id: "a", t: "Accept it gracefully", s: "Stay in character", cost: 0, r: "The enemy awards you the Iron Cross. The British award you an MBE." },
          { id: "b", t: "Refuse it", s: "Too risky", cost: 10, r: "refusing a medal looks odd." },
          { id: "c", t: "Ask for money instead", s: "Cash in", cost: 5, r: "they pay, but it looks greedy." } ],
        truth: "He was awarded the Iron Cross by Germany and an MBE by Britain, possibly the only person to receive both in the war." }
    ],
    identify: { options: ["The Garbo double-cross and Operation Fortitude (1944)", "Operation Mincemeat (1943)", "The Cicero affair (1943)", "The Cambridge Five (1930s–1950s)"],
      clues: ["He worked from London as a double agent in the Second World War.", "He was decorated by both sides."] },
    bonus: { pre: "...the Germans knew him by the codename", post: "...", answer: "Arabel", accept: ["arabel"] },
    ending: "Juan Pujol García, codenamed Garbo by the British and Arabel by the Germans, ran a network of fictional agents that helped convince the enemy the D-Day landings in Normandy were a feint."
  },
  {
    id: "caper1980", codename: "Location Scout", brief: "Lights, camera, get us out of here.",
    stake: { label: "Diplomats home", start: 6, unit: "people", headline: "{v} of 6 diplomats got home." },
    story: "The American embassy in Tehran has been taken over. Six American diplomats slipped out and are hiding in the homes of Canadian diplomats. You have to get them out of the country.",
    steps: [
      { when: "Winter: The cover story", setup: "Six Americans need a reason to be in Iran that nobody will question.",
        opts: [
          { id: "a", t: "A film crew scouting locations for a sci-fi film", s: "Hollywood, desert, spaceships", cost: 0, r: "A film crew wanting exotic locations. Odd, but believable." },
          { id: "b", t: "Teachers at an international school", s: "Quiet and ordinary", cost: 2, r: "the school's closed, and anyone can check." },
          { id: "c", t: "Agricultural experts", s: "Boring is safe", cost: 2, r: "nobody can explain why experts would visit now." } ],
        truth: "The CIA's plan was to disguise them as a Canadian film crew scouting locations for a science-fiction film." },
      { when: "Back in America: Making it real", setup: "If anyone checks, the film has to exist.",
        opts: [
          { id: "a", t: "Set up a fake studio with an office and adverts", s: "With a script and posters", cost: 0, r: "A Hollywood office answers the phone, and the trade papers run adverts." },
          { id: "b", t: "Just print some business cards", s: "Who's going to check?", cost: 3, r: "someone calls the number." },
          { id: "c", t: "Use a real studio's name", s: "Borrow their reputation", cost: 2, r: "the real studio knows nothing about it." } ],
        truth: "The CIA set up a fake production company in Hollywood, with an office, a script and adverts in the trade press." },
      { when: "January: Papers", setup: "The diplomats need passports that will pass inspection.",
        opts: [
          { id: "a", t: "Real Canadian passports in new names", s: "Canada agrees to help", cost: 0, r: "Canada issues real passports under false names." },
          { id: "b", t: "Forged American ones", s: "In false names", cost: 4, r: "American passports draw the most attention of all." },
          { id: "c", t: "No passports, smuggle them over the border", s: "Overland", cost: 3, r: "the border is hundreds of miles of mountains." } ],
        truth: "Canada secretly issued them Canadian passports in false names." },
      { when: "The final days: Rehearsal", setup: "The diplomats are terrified. They have to act like a film crew.",
        opts: [
          { id: "a", t: "Drill every one of them on their new identity", s: "Jobs, backstories, film jargon", cost: 0, r: "By the end they could pass for a crew in their sleep." },
          { id: "b", t: "Keep it simple, let them wing it", s: "Less to remember", cost: 3, r: "one hesitation at the airport is all it takes." },
          { id: "c", t: "Have only one of them do the talking", s: "The rest stay silent", cost: 2, r: "five silent crew members look stranger than none." } ],
        truth: "Each of the six learned a new identity and a film job, and rehearsed their stories." },
      { when: "28 January 1980: The airport", setup: "You have to get through passport control and onto a plane.",
        opts: [
          { id: "a", t: "Early morning flight, calm and confident", s: "Walk through like you belong", cost: 0, r: "Passports stamped. The plane takes off. Everyone breathes out." },
          { id: "b", t: "Bribe a border officer", s: "Speed things up", cost: 6, r: "bribes draw questions." },
          { id: "c", t: "Split up across several flights", s: "Spread the risk", cost: 2, r: "two get stopped on their own." } ],
        truth: "On 28 January 1980 the six passed through Tehran airport and flew out safely. Canada took public credit to protect the CIA's role." }
    ],
    identify: { options: ["The Canadian Caper (1980)", "Operation Eagle Claw (1980)", "Operation Entebbe (1976)", "The Gordievsky escape (1985)"],
      clues: ["It happened in Tehran in January 1980.", "The cover story was a science-fiction film."] },
    bonus: { pre: "...the fake film they were scouting was called", post: "...", answer: "Argo", accept: ["argo"] },
    ending: "In January 1980 the CIA, with Canada's help, smuggled six American diplomats out of Tehran disguised as a Canadian crew scouting the fake film Argo. All six got home."
  },
  {
    id: "gordievsky1985", codename: "Shopping Bag", brief: "Under surveillance. Getting out. Bring snacks.",
    stake: { label: "Chance of getting out", start: 100, unit: "%", headline: "Your chances ended at {v}%." },
    story: "You're a senior KGB officer who has secretly worked for British intelligence for years. You've been called back to Moscow, and you think they know.",
    steps: [
      { when: "May 1985: The recall", setup: "You're told to come to Moscow for a promotion. It doesn't feel right.",
        opts: [
          { id: "a", t: "Go anyway", s: "Refusing would prove you're a traitor", cost: 20, r: "In Moscow they drug and question you. You give nothing away, but you're watched day and night." },
          { id: "b", t: "Defect straight away", s: "Stay in London", cost: 0, r: "you're safe, but your family is stuck in Moscow." },
          { id: "c", t: "Claim you're ill", s: "Buy time", cost: 10, r: "they send a doctor, and it buys a week." } ],
        truth: "He flew to Moscow, where he was drugged and questioned by the KGB. He gave nothing away but was put under constant watch." },
      { when: "July: The signal", setup: "Years ago, the British gave you an escape plan. It starts with a signal.",
        opts: [
          { id: "a", t: "Stand on a certain corner holding a particular shopping bag", s: "Wait for a British officer to walk past eating a chocolate bar", cost: 0, r: "A man walks by eating a Mars bar. Message received." },
          { id: "b", t: "Phone the embassy", s: "Quicker", cost: 40, r: "every call is recorded." },
          { id: "c", t: "Go to the embassy in person", s: "Ask for help", cost: 60, r: "you never make it to the door." } ],
        truth: "He stood on a street corner holding a supermarket bag. A British officer walked past eating a chocolate bar to show the signal had been seen." },
      { when: "19 July: Losing the watchers", setup: "You're followed everywhere.",
        opts: [
          { id: "a", t: "Go out jogging like always", s: "Then slip away", cost: 0, r: "The watchers are used to your runs. This time you don't come back." },
          { id: "b", t: "Leave in the middle of the night", s: "When they're asleep", cost: 20, r: "they don't sleep." },
          { id: "c", t: "Take a taxi", s: "Fast", cost: 30, r: "the taxi driver works for them." } ],
        truth: "He used his regular jogging routine to lose the KGB watchers." },
      { when: "Same day: Heading north", setup: "The meeting point is near the Finnish border.",
        opts: [
          { id: "a", t: "Trains and buses, alone", s: "Blend in with the travellers", cost: 0, r: "Hours of trains and buses, and nobody looks twice." },
          { id: "b", t: "Wait for the British to collect you in Moscow", s: "Let them do the work", cost: 40, r: "their cars are followed too." },
          { id: "c", t: "Hitchhike", s: "No tickets, no records", cost: 15, r: "a driver asks too many questions." } ],
        truth: "He travelled alone by train and bus towards the border." },
      { when: "The border: Getting through", setup: "British diplomats pull into the lay-by in their cars. They're being followed too.",
        opts: [
          { id: "a", t: "Hide in the boot of a diplomatic car", s: "Diplomats' cars aren't searched", cost: 0, r: "Five border checks. A sniffer dog. Music playing loudly. Then you're in Finland." },
          { id: "b", t: "Cross the forest on foot", s: "Avoid the checkpoints", cost: 30, r: "the border has fences and patrols." },
          { id: "c", t: "Show your own papers", s: "Bluff your way across", cost: 60, r: "your name is on every list." } ],
        truth: "He hid in the boot of a British diplomat's car and was driven across the border into Finland." }
    ],
    identify: { options: ["The Gordievsky escape, Operation Pimlico (1985)", "Kim Philby's defection (1963)", "The Canadian Caper (1980)", "The Penkovsky affair (1962)"],
      clues: ["It happened in July 1985.", "He crossed the border into Finland in a car boot."] },
    bonus: { pre: "...the signal was a carrier bag from the British supermarket", post: "...", answer: "Safeway", accept: ["safeway"] },
    ending: "On 19 July 1985 KGB colonel and British agent Oleg Gordievsky escaped Moscow, signalling with a Safeway bag and crossing into Finland in the boot of a diplomatic car. The escape was called Operation Pimlico."
  },
  {
    id: "berlintunnel1955", codename: "Underground", brief: "Dig. Tap. Listen. Hope nobody already knows.",
    stake: { label: "Intelligence value", start: 100, unit: "%", headline: "The operation ended at {v}% of its value." },
    story: "In divided Berlin, the enemy's military phone lines run under a road just across the border. You want to listen in.",
    steps: [
      { when: "1954: The cover", setup: "You need a reason for a big building and lots of digging near the border.",
        opts: [
          { id: "a", t: "Build a fake radar station", s: "Military buildings are normal there", cost: 0, r: "A warehouse with radar on the roof, and a tunnel inside." },
          { id: "b", t: "Build a 'farm'", s: "Hide the soil in fields", cost: 20, r: "a farm on the border with no crops looks odd." },
          { id: "c", t: "Dig from a house", s: "Smaller and quieter", cost: 30, r: "where does all the soil go?" } ],
        truth: "The Americans and British built what looked like a radar station in the American sector and dug from inside it." },
      { when: "1954–55: The dig", setup: "You need to go hundreds of metres under the border.",
        opts: [
          { id: "a", t: "Dig a long tunnel and hide all the soil inside the building", s: "Thousands of tonnes", cost: 0, r: "A tunnel nearly half a kilometre long, and no tell-tale soil piles." },
          { id: "b", t: "Dig at night and dump the soil", s: "Spread it around", cost: 25, r: "the soil is a different colour." },
          { id: "c", t: "Go shallow", s: "Faster", cost: 20, r: "snow melts over the warm tunnel." } ],
        truth: "They dug a tunnel of almost 450 metres and stored the soil inside the building." },
      { when: "1955: The tap", setup: "The cables are right overhead.",
        opts: [
          { id: "a", t: "Tap the lines and record everything", s: "Hundreds of thousands of calls", cost: 0, r: "Calls pour in. Teams of translators work for months." },
          { id: "b", t: "Only listen to the most senior lines", s: "Quality over quantity", cost: 20, r: "you miss the useful gossip." },
          { id: "c", t: "Cut the cables and splice in", s: "Better sound", cost: 40, r: "cut lines go dead, and someone notices." } ],
        truth: "They tapped the cables and recorded hundreds of thousands of calls." },
      { when: "The secret: The mole", setup: "Someone at the planning meetings works for the other side, and you don't know it.",
        opts: [
          { id: "a", t: "Carry on as planned", s: "You have no reason to suspect anyone", cost: 50, r: "The enemy knew from the very start. They let it run to protect their spy." },
          { id: "b", t: "Keep the plan to a tiny group", s: "Nobody else", cost: 20, r: "the mole is already in the tiny group." },
          { id: "c", t: "Feed false details to each person", s: "See what leaks", cost: 0, r: "the leak gives the mole away." } ],
        truth: "A British intelligence officer who was secretly a Soviet spy had told Moscow about the tunnel before digging began." },
      { when: "April 1956: Discovery", setup: "Enemy soldiers break into the tunnel.",
        opts: [
          { id: "a", t: "Leave it", s: "They're already in", cost: 10, r: "The enemy hold a press tour and call it a scandal, but much of the world is impressed." },
          { id: "b", t: "Blow it up", s: "Leave nothing", cost: 30, r: "it makes it a bigger story." },
          { id: "c", t: "Deny everything", s: "It's not ours", cost: 15, r: "the equipment says otherwise." } ],
        truth: "After almost a year the Soviets 'discovered' the tunnel and showed it to the press, protecting their spy. He was only unmasked in 1961." }
    ],
    identify: { options: ["The Berlin Tunnel, Operation Gold (1955)", "Operation Ivy Bells (1971)", "The Great Seal bug (1945)", "The Berlin Airlift (1948)"],
      clues: ["It happened under divided Berlin in the 1950s.", "A Soviet mole had told Moscow about it from the start."] },
    bonus: { pre: "...the spy who betrayed it was George", post: "...", answer: "Blake", accept: ["blake"] },
    ending: "In 1955 the CIA and MI6 dug a tunnel under Berlin to tap Soviet phone lines in Operation Gold. Moscow had known all along thanks to their spy George Blake, and 'discovered' it in April 1956."
  },
  {
    id: "eichmann1960", codename: "Garibaldi Street", brief: "Find him. Take him. Get him out. Quietly.",
    stake: { label: "Chance of success", start: 100, unit: "%", headline: "The mission ended at {v}%." },
    story: "One of the main organisers of the Holocaust is living under a false name in Argentina. Argentina won't hand him over. Your team wants to bring him to trial.",
    steps: [
      { when: "1960: Confirming it's him", setup: "You think you've found him. If you're wrong, it's a disaster.",
        opts: [
          { id: "a", t: "Watch him for weeks", s: "Confirm his habits and his face", cost: 0, r: "You notice him bringing flowers home on his wedding anniversary. It's him." },
          { id: "b", t: "Grab him now", s: "Before he runs", cost: 40, r: "you're not sure, and neither is anyone else." },
          { id: "c", t: "Ask the neighbours", s: "Quick answers", cost: 30, r: "word gets back to him." } ],
        truth: "The team watched him for weeks. A key confirmation came when he brought flowers home on his wedding anniversary." },
      { when: "11 May: The capture", setup: "He takes the same bus home every evening.",
        opts: [
          { id: "a", t: "Grab him on the walk home from the bus stop", s: "Fake breakdown, two cars", cost: 0, r: "A car with its bonnet up. A few seconds, and he's in the back seat." },
          { id: "b", t: "Break into his house at night", s: "No witnesses", cost: 30, r: "his family raises the alarm." },
          { id: "c", t: "Take him at work", s: "Busy place, quick in and out", cost: 40, r: "far too many witnesses." } ],
        truth: "On 11 May 1960 the team seized him as he walked home from his bus stop on Garibaldi Street, using a car pretending to have broken down." },
      { when: "The next days: The safe house", setup: "There's no flight out for over a week.",
        opts: [
          { id: "a", t: "Hold him secretly in a rented house", s: "Wait for the flight", cost: 0, r: "Nine tense days with the curtains closed." },
          { id: "b", t: "Drive him across the border", s: "To a neighbouring country", cost: 30, r: "every border post has been alerted." },
          { id: "c", t: "Hide him on a cargo ship", s: "Slow but quiet", cost: 20, r: "it's weeks at sea and a port search away." } ],
        truth: "He was held for nine days in a safe house in Buenos Aires." },
      { when: "20 May: The plane", setup: "A plane has flown in for Argentina's national celebrations. It's going home.",
        opts: [
          { id: "a", t: "Sedate him and dress him as airline crew", s: "A tired crewman, home after a long trip", cost: 0, r: "He's walked aboard as a drowsy member of the crew." },
          { id: "b", t: "Hide him in a crate", s: "Cargo", cost: 25, r: "cargo gets searched." },
          { id: "c", t: "Put him on as a passenger with fake papers", s: "Hide in plain sight", cost: 20, r: "a passenger can make a scene." } ],
        truth: "Sedated and dressed in an airline uniform, he was taken aboard the national airline's plane as a crew member." },
      { when: "May: Telling the world", setup: "Argentina will be furious.",
        opts: [
          { id: "a", t: "Announce he's been captured and will stand trial", s: "Out in the open", cost: 5, r: "There's a diplomatic row, but the trial goes ahead." },
          { id: "b", t: "Keep it secret", s: "Avoid the row", cost: 30, r: "a secret trial means nothing." },
          { id: "c", t: "Say he came willingly", s: "A cover story", cost: 15, r: "nobody believes it." } ],
        truth: "The capture was announced and caused a diplomatic row with Argentina. He was tried in Jerusalem the following year." }
    ],
    identify: { options: ["The capture of Adolf Eichmann (1960)", "Operation Entebbe (1976)", "The Canadian Caper (1980)", "Operation Diamond (1966)"],
      clues: ["It happened in Buenos Aires in May 1960.", "He was flown out on an Israeli plane."] },
    bonus: { pre: "...in Argentina he lived under the name Ricardo", post: "...", answer: "Klement", accept: ["klement", "clement"] },
    ending: "On 11 May 1960 an Israeli team captured Adolf Eichmann, living as Ricardo Klement in Buenos Aires, and flew him out disguised as airline crew. He was tried in Jerusalem."
  },
  {
    id: "burgessmaclean1951", codename: "Friday Night", brief: "Long weekend. Not coming back.",
    stake: { label: "Chance of getting away", start: 100, unit: "%", headline: "Your chances ended at {v}%." },
    story: "You're a senior British diplomat who has been passing secrets to Moscow for years. Investigators are closing in, and the questioning starts on Monday.",
    steps: [
      { when: "May 1951: The tip-off", setup: "A friend inside British intelligence finds out you're about to be questioned.",
        opts: [
          { id: "a", t: "Get word to you through a fellow spy", s: "Never call you directly", cost: 0, r: "You get the message with days to spare." },
          { id: "b", t: "He phones you himself", s: "Fast", cost: 40, r: "your phone is tapped." },
          { id: "c", t: "Nobody warns you", s: "You're on your own", cost: 60, r: "you find out on Monday morning." } ],
        truth: "A British intelligence officer secretly working for Moscow passed the warning through another member of the spy ring." },
      { when: "Friday: The timing", setup: "You're being followed, but only in London, and only on weekdays.",
        opts: [
          { id: "a", t: "Go on Friday evening", s: "The watchers go home for the weekend", cost: 0, r: "Nobody notices until Monday." },
          { id: "b", t: "Go right now, mid-week", s: "Don't wait", cost: 30, r: "the watchers are right there." },
          { id: "c", t: "Wait for a holiday", s: "More time off", cost: 40, r: "Monday comes first." } ],
        truth: "They left on the evening of Friday 25 May 1951, when surveillance stopped for the weekend. It was his birthday." },
      { when: "Friday night: The car", setup: "Your friend drives to your house. You have a family dinner going on.",
        opts: [
          { id: "a", t: "Leave from your own front door with him", s: "Say it's a work friend", cost: 0, r: "You kiss your wife goodbye and get in the car." },
          { id: "b", t: "Sneak out the back", s: "So the family can't be blamed", cost: 10, r: "the neighbours notice the odd exit." },
          { id: "c", t: "Meet him miles away", s: "Fewer people see you together", cost: 10, r: "you lose an hour you needed." } ],
        truth: "The second man came to the house, was introduced to the family under a false name, and the two left by car." },
      { when: "Midnight: The ferry", setup: "You need to leave the country tonight, with no passport checks.",
        opts: [
          { id: "a", t: "A weekend cruise ferry to France", s: "No passports needed for short trips", cost: 0, r: "You race to the docks and make it aboard just in time." },
          { id: "b", t: "Fly from London", s: "Faster", cost: 40, r: "your name is on the airport lists." },
          { id: "c", t: "A fishing boat", s: "Off the books", cost: 20, r: "you can't find one at midnight." } ],
        truth: "They drove to Southampton and caught a late ferry to France, leaving the car on the dockside." },
      { when: "Saturday: Disappearing", setup: "You're in France. You need to vanish before Monday.",
        opts: [
          { id: "a", t: "Leave the ship and travel on quietly to the Soviet side", s: "With help waiting", cost: 0, r: "You vanish. Five years later, you turn up in Moscow." },
          { id: "b", t: "Stay in Paris for a few days", s: "Catch your breath", cost: 40, r: "the British embassy finds you." },
          { id: "c", t: "Send a letter to say you're safe", s: "Calm your family", cost: 20, r: "the postmark gives your route away." } ],
        truth: "They left the ferry in France and disappeared. Five years later they reappeared at a press conference in Moscow." }
    ],
    identify: { options: ["The defection of Burgess and Maclean (1951)", "Kim Philby's defection (1963)", "The Gordievsky escape (1985)", "The Profumo affair (1963)"],
      clues: ["They fled Britain in May 1951.", "They were part of the Cambridge spy ring."] },
    bonus: { pre: "...they sailed from Southampton on a ferry called the", post: "...", answer: "Falaise", accept: ["falaise"] },
    ending: "On 25 May 1951 diplomat Donald Maclean and Guy Burgess, both Soviet spies tipped off by a colleague, fled Britain on the ferry Falaise. They surfaced in Moscow in 1956."
  },
  {
    id: "u110_1941", codename: "Boarding Party", brief: "Grab the box. Tell nobody. Ever.",
    stake: { label: "Secret kept", start: 100, unit: "%", headline: "The secret held at {v}%." },
    story: "It's 1941. Enemy submarines are sinking Allied ships faster than they can be built. You've just forced one of them to the surface.",
    steps: [
      { when: "9 May: Surfaced", setup: "The submarine's crew are abandoning ship. Your first instinct is to ram it.",
        opts: [
          { id: "a", t: "Don't ram it. Try to capture it", s: "What's inside matters more", cost: 0, r: "You swing away at the last moment." },
          { id: "b", t: "Ram it and sink it", s: "One less threat", cost: 60, r: "it goes down with everything inside." },
          { id: "c", t: "Shell it from a distance", s: "Safer for your crew", cost: 50, r: "it sinks before anyone can get aboard." } ],
        truth: "The destroyer's captain turned away from ramming the submarine and decided to try to capture it." },
      { when: "Minutes later: The boarding", setup: "The submarine could sink, or be rigged to blow.",
        opts: [
          { id: "a", t: "Send a small boarding party", s: "Volunteers, in a rowing boat", cost: 0, r: "A young officer and a handful of men climb down the hatch." },
          { id: "b", t: "Wait to see if it sinks", s: "Don't risk your men", cost: 30, r: "the chance passes." },
          { id: "c", t: "Tow it straight away", s: "Board it at port", cost: 20, r: "it could sink on the way." } ],
        truth: "A boarding party in a small boat climbed into the abandoned submarine." },
      { when: "Inside: The prize", setup: "There's an odd typewriter-like machine still plugged in, and books of codes.",
        opts: [
          { id: "a", t: "Take everything, carefully", s: "Machine, codebooks, settings", cost: 0, r: "A human chain passes it all up through the hatch." },
          { id: "b", t: "Just the books", s: "Paper's light", cost: 30, r: "the books are useless without the machine." },
          { id: "c", t: "Photograph it and leave it", s: "Quicker", cost: 40, r: "photos aren't enough to read the codes." } ],
        truth: "The boarding party removed the coding machine, its settings and the codebooks." },
      { when: "The next day: The submarine", setup: "You're towing the submarine home. If the enemy learns it was captured, they'll change every code.",
        opts: [
          { id: "a", t: "Let it sink", s: "The enemy will think it went down with everything", cost: 0, r: "It slips under the waves. As far as they know, it sank." },
          { id: "b", t: "Bring it all the way home", s: "A trophy", cost: 50, r: "a captured sub is impossible to keep quiet." },
          { id: "c", t: "Tell the prisoners it sank at once", s: "Spin a story", cost: 10, r: "some of them saw you board it." } ],
        truth: "The submarine sank while under tow, so the enemy believed it had gone down with its secrets." },
      { when: "Afterwards: The crew", setup: "Hundreds of sailors saw what happened.",
        opts: [
          { id: "a", t: "Swear everyone to total secrecy", s: "For decades", cost: 0, r: "The story stays secret for the rest of the war, and long after." },
          { id: "b", t: "Celebrate it publicly", s: "Morale needs a boost", cost: 70, r: "the enemy changes everything." },
          { id: "c", t: "Tell only senior officers", s: "Keep it tight", cost: 10, r: "the crew talks anyway." } ],
        truth: "Everyone involved was sworn to secrecy, and the capture stayed secret for decades, helping the codebreakers at Bletchley Park." }
    ],
    identify: { options: ["The capture of U-110's Enigma (1941)", "Operation Mincemeat (1943)", "The Zimmermann Telegram (1917)", "Operation Ivy Bells (1971)"],
      clues: ["It happened in the North Atlantic in May 1941.", "The prize was a coding machine."] },
    bonus: { pre: "...the destroyer that captured it was HMS", post: "...", answer: "Bulldog", accept: ["bulldog"] },
    ending: "On 9 May 1941 a boarding party from HMS Bulldog seized an Enigma machine and codebooks from the German submarine U-110. The sub sank under tow, and the capture stayed secret for decades."
  },
  {
    id: "powers1960", codename: "High Flyer", brief: "The plane's gone down. The story's next.",
    stake: { label: "Cover story intact", start: 100, unit: "%", headline: "Your cover story held at {v}%." },
    story: "A top-secret American spy plane has gone missing deep inside the Soviet Union. A big summit with the Soviet leader is two weeks away. You have to decide what to tell the world.",
    steps: [
      { when: "1 May 1960: The first story", setup: "The plane is missing. You don't know if the pilot is alive.",
        opts: [
          { id: "a", t: "Say it was a weather plane that strayed off course", s: "The prepared cover story", cost: 40, r: "You've told your story. Now the other side tells theirs." },
          { id: "b", t: "Say nothing yet", s: "Wait to see what they know", cost: 0, r: "silence buys you time to find out." },
          { id: "c", t: "Admit it was spying", s: "Get ahead of it", cost: 10, r: "an embarrassing day, but not a lie." } ],
        truth: "The US announced that a weather research plane had gone missing and might have strayed off course." },
      { when: "Days later: The reveal", setup: "The Soviet leader says the plane was shot down, but doesn't say what happened to the pilot.",
        opts: [
          { id: "a", t: "Stick to the weather story", s: "He's bluffing", cost: 30, r: "He then reveals the pilot is alive, along with the wreck and the camera." },
          { id: "b", t: "Admit it now", s: "Before he shows more", cost: 0, r: "it's embarrassing, but it's over quickly." },
          { id: "c", t: "Say the pilot must have been lost", s: "Keep it vague", cost: 15, r: "the pilot then appears on Soviet television." } ],
        truth: "The US kept to its story. The Soviet leader then revealed the pilot was alive and in custody, along with the spy cameras." },
      { when: "The next week: The President", setup: "You've been caught out. The President has to say something.",
        opts: [
          { id: "a", t: "Take responsibility for the flights", s: "No more denials", cost: 10, r: "The President admits it, and refuses to apologise." },
          { id: "b", t: "Blame a rogue unit", s: "Protect the President", cost: 20, r: "it makes him look weak or dishonest." },
          { id: "c", t: "Say nothing at all", s: "Let it blow over", cost: 20, r: "it doesn't blow over." } ],
        truth: "President Eisenhower took personal responsibility for the spy flights." },
      { when: "May: The summit", setup: "The Soviet leader demands an apology at the summit in Paris.",
        opts: [
          { id: "a", t: "Refuse to apologise", s: "Suspend the flights instead", cost: 20, r: "The summit collapses on its first day." },
          { id: "b", t: "Apologise", s: "Save the summit", cost: 0, r: "the summit goes on, but at home you're called weak." },
          { id: "c", t: "Cancel the summit yourself", s: "Get in first", cost: 10, r: "you're blamed for it." } ],
        truth: "Eisenhower refused to apologise and the Paris summit collapsed." },
      { when: "1962: The pilot", setup: "The pilot is serving a 10-year sentence in Soviet prison.",
        opts: [
          { id: "a", t: "Swap him for a captured Soviet spy", s: "On a bridge in Berlin", cost: 0, r: "On a cold February morning, two men walk past each other across a bridge." },
          { id: "b", t: "Leave him there", s: "No deals", cost: 0, r: "he serves the full ten years." },
          { id: "c", t: "Pay to get him out", s: "Quiet money", cost: 0, r: "the Soviets don't want money." } ],
        truth: "In February 1962 the pilot was exchanged for a Soviet spy on a bridge between East and West Berlin." }
    ],
    identify: { options: ["The U-2 incident (1960)", "The Cuban Missile Crisis (1962)", "The Berlin Tunnel (1955)", "The Bay of Pigs invasion (1961)"],
      clues: ["The plane came down in the Soviet Union on 1 May 1960.", "The pilot was later swapped for a Soviet spy."] },
    bonus: { pre: "...the pilot was swapped on Berlin's", post: " Bridge...", answer: "Glienicke", accept: ["glienicke"] },
    ending: "On 1 May 1960 pilot Francis Gary Powers was shot down in a U-2 spy plane over the Soviet Union. The US cover story fell apart and the Paris summit collapsed. In 1962 he was swapped for Soviet spy Rudolf Abel on the Glienicke Bridge."
  },
  {
    id: "hollownickel1953", codename: "Small Change", brief: "It starts with a dropped coin. Honestly.",
    stake: { label: "Chance of catching him", start: 100, unit: "%", headline: "Your chances ended at {v}%." },
    story: "You're an FBI agent in New York. A newspaper boy has just handed in a coin that split open when he dropped it. Inside is a tiny photograph covered in numbers.",
    steps: [
      { when: "1953: The coin", setup: "The numbers are in a code that nobody can crack.",
        opts: [
          { id: "a", t: "Keep it on file and keep trying", s: "It's all you've got", cost: 30, r: "Years go by. Nobody cracks it." },
          { id: "b", t: "Go public and ask for help", s: "Somebody must know something", cost: 40, r: "whoever made it goes deep underground." },
          { id: "c", t: "Watch the place it was found", s: "Someone might come looking", cost: 20, r: "nobody comes back for a coin." } ],
        truth: "The FBI couldn't crack the code, and the case stayed open for four years." },
      { when: "1957: The walk-in", setup: "A drunken Soviet spy turns up at the American embassy in Paris and asks to defect.",
        opts: [
          { id: "a", t: "Take him seriously and bring him to the US", s: "Even if he's a mess", cost: 0, r: "He's chaotic, but he knows things." },
          { id: "b", t: "Send him away", s: "He's unreliable", cost: 50, r: "the chance walks out the door." },
          { id: "c", t: "Hand him to the French", s: "Not your problem", cost: 30, r: "the French keep him." } ],
        truth: "In 1957 a Soviet spy who was in trouble with his bosses defected at the American embassy in Paris." },
      { when: "Questioning: The code", setup: "He explains how his network sends messages.",
        opts: [
          { id: "a", t: "Get him to explain the cipher", s: "Then try it on the old coin", cost: 0, r: "The old coin's message suddenly makes sense." },
          { id: "b", t: "Focus on names only", s: "Forget the code", cost: 20, r: "you miss how the network works." },
          { id: "c", t: "Let him rest first", s: "He's exhausted", cost: 10, r: "he sobers up and gets cagey." } ],
        truth: "He explained the cipher, which finally unlocked the message in the hollow coin." },
      { when: "Spring: The boss", setup: "He doesn't know his boss's real name, but he knows where he kept a storeroom.",
        opts: [
          { id: "a", t: "Watch the building and follow the man", s: "Wait for him to lead you home", cost: 0, r: "A quiet artist with a studio in Brooklyn." },
          { id: "b", t: "Raid the storeroom straight away", s: "Grab the evidence", cost: 30, r: "the boss sees the raid and runs." },
          { id: "c", t: "Put his description on TV", s: "Get the public to help", cost: 40, r: "he sees it too." } ],
        truth: "Agents watched the building and traced the man to a hotel and an artist's studio in Brooklyn." },
      { when: "June: The arrest", setup: "You can arrest him, but you want the evidence too.",
        opts: [
          { id: "a", t: "Arrest him at his hotel and search everything", s: "Hollow pencils, cufflinks, a radio", cost: 0, r: "Spy gear everywhere. He gives a false name and nothing else." },
          { id: "b", t: "Wait for him to meet someone", s: "Catch two at once", cost: 30, r: "he spots the tail." },
          { id: "c", t: "Offer him a deal first", s: "Turn him", cost: 20, r: "he says nothing at all." } ],
        truth: "Arrested in a New York hotel, he was found with hollow objects and spy equipment. He was later swapped for an American pilot." }
    ],
    identify: { options: ["The Hollow Nickel case (1953–57)", "The Rosenberg case (1950)", "The Hanssen case (2001)", "The Ames case (1994)"],
      clues: ["It began in Brooklyn in 1953.", "A newspaper boy found the first clue."] },
    bonus: { pre: "...the quiet Brooklyn artist called himself Emil", post: "...", answer: "Goldfus", accept: ["goldfus"] },
    ending: "In 1953 a Brooklyn newspaper boy found a hollow nickel holding coded microfilm. Four years later a defector helped the FBI catch Soviet spy Rudolf Abel, who had been living as an artist called Emil Goldfus."
  }
];
window.YC_CASES.push(
  {
    id: "virginiahall1942", codename: "Over the Mountains", brief: "The enemy's looking for a woman with a limp. That's you.",
    stake: { label: "Chance of escape", start: 100, unit: "%", headline: "Your chances ended at {v}%." },
    story: "You're an American working undercover for British intelligence in occupied France, running a network of resistance agents. You walk on an artificial leg. The secret police have a poster out for 'the limping lady'.",
    steps: [
      { when: "1941: The cover", setup: "You need a reason to be in France and to move around.",
        opts: [
          { id: "a", t: "Pose as a newspaper reporter", s: "From a neutral country", cost: 0, r: "A reporter can ask questions and travel." },
          { id: "b", t: "Pose as a nurse", s: "Hospitals are everywhere", cost: 10, r: "a nurse has to be at the hospital." },
          { id: "c", t: "Pose as a tourist", s: "Nobody suspects a tourist", cost: 30, r: "there are no tourists in a war." } ],
        truth: "She worked under cover as a reporter for an American newspaper." },
      { when: "November 1942: The invasion", setup: "Enemy troops are about to take over the whole of France. You'll be caught within days.",
        opts: [
          { id: "a", t: "Leave now, over the mountains on foot", s: "Into Spain, in winter", cost: 0, r: "You leave on the last train south, then start walking." },
          { id: "b", t: "Stay and hide", s: "Your network needs you", cost: 50, r: "the posters go up in every town." },
          { id: "c", t: "Try to get a boat out", s: "Easier on the leg", cost: 30, r: "the ports are the first places they lock down." } ],
        truth: "As the enemy occupied the rest of France, she fled to escape over the Pyrenees mountains into Spain." },
      { when: "The mountains: The guide", setup: "You need someone who knows the passes.",
        opts: [
          { id: "a", t: "Pay a local mountain guide", s: "He's done it before", cost: 0, r: "He takes you up through snow, over passes nearly 2,500 metres high." },
          { id: "b", t: "Go alone with a map", s: "Trust nobody", cost: 40, r: "the snow covers the paths." },
          { id: "c", t: "Wait for spring", s: "Safer weather", cost: 50, r: "the enemy gets there before the spring does." } ],
        truth: "She crossed the mountains on foot in winter with a paid guide." },
      { when: "On the way: The message", setup: "You radio London. Your leg is causing you agony.",
        opts: [
          { id: "a", t: "Make a joke about it in code", s: "Call the leg by its nickname", cost: 0, r: "London doesn't get it and tells you to 'eliminate' the problem." },
          { id: "b", t: "Ask for medical help", s: "Be honest", cost: 10, r: "nobody can reach you up there anyway." },
          { id: "c", t: "Keep radio silence", s: "Don't risk being traced", cost: 0, r: "London has no idea if you're alive." } ],
        truth: "She radioed that her leg, which she'd nicknamed, was giving her trouble. London, not getting the joke, replied that she should eliminate it." },
      { when: "1944: Going back", setup: "You've made it out. Now there's a chance to go back for the big invasion.",
        opts: [
          { id: "a", t: "Go back in disguise as an old farm woman", s: "Hide the limp with a shuffle", cost: 0, r: "You herd goats and sell cheese while running radio operations." },
          { id: "b", t: "Stay in London", s: "You've done enough", cost: 0, r: "you train others instead." },
          { id: "c", t: "Go back as yourself", s: "Your old network trusts you", cost: 40, r: "the posters are still up." } ],
        truth: "She returned to France in 1944 disguised as an elderly farm woman and helped organise the resistance before D-Day." }
    ],
    identify: { options: ["Virginia Hall's escape from France (1942)", "Noor Inayat Khan's mission (1943)", "Operation Gunnerside (1943)", "The Garbo double-cross (1944)"],
      clues: ["She escaped over the Pyrenees in November 1942.", "The enemy called her 'the limping lady'."] },
    bonus: { pre: "...she called her artificial leg", post: "...", answer: "Cuthbert", accept: ["cuthbert"] },
    ending: "In November 1942 American agent Virginia Hall escaped France over the Pyrenees on an artificial leg she called Cuthbert. She returned in 1944 disguised as a farm woman to help the resistance."
  },
  {
    id: "ames1994", codename: "Big Spender", brief: "Somebody's selling us out. Follow the money.",
    stake: { label: "Agents saved", start: 100, unit: "%", headline: "You protected {v}% of the network." },
    story: "You work on a secret team inside the CIA. In 1985 your best agents in the Soviet Union started vanishing, one after another. Someone on the inside is betraying them.",
    steps: [
      { when: "1985: The losses", setup: "Agents are being arrested. You don't know why.",
        opts: [
          { id: "a", t: "Assume it might be a broken code or a bugged office", s: "Not an insider", cost: 40, r: "You spend years chasing technical leaks." },
          { id: "b", t: "Assume it's a mole straight away", s: "Look at our own people", cost: 10, r: "the search starts years earlier." },
          { id: "c", t: "Pull out every remaining agent", s: "Save who you can", cost: 20, r: "you lose the network, but save some lives." } ],
        truth: "For years investigators looked at other explanations, including bugs and broken codes, before focusing on a mole." },
      { when: "Early 1990s: The list", setup: "You draw up a list of everyone who knew about the lost agents.",
        opts: [
          { id: "a", t: "Look at how each of them lives", s: "Who's spending more than they earn?", cost: 0, r: "One officer has paid cash for a big house and drives a luxury car." },
          { id: "b", t: "Give them all lie-detector tests", s: "Fast and simple", cost: 20, r: "he passes the test." },
          { id: "c", t: "Interview each one", s: "Look for nerves", cost: 15, r: "a good liar doesn't look nervous." } ],
        truth: "Investigators noticed one officer living far beyond his salary, with a house bought for cash and an expensive car." },
      { when: "1993: The bank", setup: "You have his bank records.",
        opts: [
          { id: "a", t: "Match his deposits to his meetings with Soviet officials", s: "Day by day", cost: 0, r: "Big cash deposits, right after meetings he said were official." },
          { id: "b", t: "Confront him with the money", s: "See how he reacts", cost: 30, r: "he has a story ready." },
          { id: "c", t: "Ask his wife", s: "She must know", cost: 30, r: "she tells him." } ],
        truth: "Investigators matched large cash deposits to the dates of his meetings with Soviet officials." },
      { when: "Late 1993: Proof", setup: "You're sure, but you need evidence for a court.",
        opts: [
          { id: "a", t: "Watch him and search his rubbish", s: "Quietly", cost: 0, r: "A torn-up note in his bin, and a chalk mark on a postbox." },
          { id: "b", t: "Arrest him now", s: "Stop the damage", cost: 20, r: "without proof, the case is weak." },
          { id: "c", t: "Feed him fake secrets", s: "See where they go", cost: 10, r: "it takes months longer." } ],
        truth: "The FBI searched his rubbish and watched him, finding notes and a chalk signal on a postbox." },
      { when: "February 1994: The arrest", setup: "He's due to travel abroad for work.",
        opts: [
          { id: "a", t: "Arrest him before he flies", s: "Stop him in his car", cost: 0, r: "He's pulled over near his home. It's over." },
          { id: "b", t: "Let him go and follow him", s: "Catch him meeting his handlers", cost: 30, r: "he doesn't come back." },
          { id: "c", t: "Arrest him at the office", s: "In front of everyone", cost: 0, r: "dramatic, but it works." } ],
        truth: "He was arrested in February 1994, just before a planned trip abroad, and later sentenced to life in prison." }
    ],
    identify: { options: ["The Aldrich Ames case (1994)", "The Robert Hanssen case (2001)", "The Hollow Nickel case (1957)", "The Gordievsky escape (1985)"],
      clues: ["He was a CIA officer arrested in 1994.", "His spending gave him away."] },
    bonus: { pre: "...on a modest salary, he drove a brand new", post: "...", answer: "Jaguar", accept: ["jaguar"] },
    ending: "In February 1994 CIA officer Aldrich Ames was arrested for spying for Moscow. His betrayals had led to the loss of many agents, and his spending, including a Jaguar and a house bought for cash, gave him away."
  },
  {
    id: "hanssen2001", codename: "The Footbridge", brief: "The mole's in your own building. Act normal.",
    stake: { label: "Case strength", start: 100, unit: "%", headline: "Your case ended at {v}%." },
    story: "There's a spy deep inside the FBI who has been selling secrets to Moscow for years. Nobody knows who it is, not even his handlers.",
    steps: [
      { when: "2000: The file", setup: "A former KGB officer says he can get you the spy's actual file.",
        opts: [
          { id: "a", t: "Pay millions for it", s: "Whatever it takes", cost: 0, r: "The file arrives with a recording of the spy's voice and a bag he'd touched." },
          { id: "b", t: "Refuse", s: "It could be a trick", cost: 60, r: "the search goes on for years." },
          { id: "c", t: "Offer a small amount", s: "Test him first", cost: 20, r: "he takes it to someone else." } ],
        truth: "The FBI paid about $7 million for the spy's file, which included a tape of his voice and a bag with his fingerprints." },
      { when: "Late 2000: The voice", setup: "You play the tape to colleagues.",
        opts: [
          { id: "a", t: "Recognise the voice and the fingerprints", s: "It's one of your own senior agents", cost: 0, r: "The voice belongs to a respected agent who's worked there for 25 years." },
          { id: "b", t: "Get a voice expert", s: "Be scientific", cost: 5, r: "it takes weeks." },
          { id: "c", t: "Assume it's someone at the CIA", s: "It always is", cost: 40, r: "you look in the wrong building." } ],
        truth: "Agents recognised the voice of a long-serving FBI counter-intelligence officer, and the fingerprints matched." },
      { when: "January 2001: Watching him", setup: "He's experienced. He'll spot normal surveillance.",
        opts: [
          { id: "a", t: "Give him a new job at headquarters", s: "Where you can watch him all day", cost: 0, r: "He's 'promoted' to an office next to the people watching him." },
          { id: "b", t: "Follow him", s: "The usual way", cost: 30, r: "he notices a car." },
          { id: "c", t: "Bug his house", s: "Listen in", cost: 10, r: "he checks for bugs." } ],
        truth: "He was given a new job at FBI headquarters so investigators could watch him closely." },
      { when: "February: The drop", setup: "He's going to leave secrets at a hiding place in a park.",
        opts: [
          { id: "a", t: "Wait for him to make the drop", s: "Catch him in the act", cost: 0, r: "He tapes a package under a wooden footbridge." },
          { id: "b", t: "Arrest him on the way", s: "Don't risk losing him", cost: 30, r: "no package, weaker case." },
          { id: "c", t: "Swap the package for a fake", s: "Keep him going", cost: 10, r: "he notices his handler's response is wrong." } ],
        truth: "Agents watched him leave a package of secrets under a footbridge in a park." },
      { when: "18 February 2001: The arrest", setup: "He's walking back to his car.",
        opts: [
          { id: "a", t: "Arrest him there and then", s: "With the evidence still under the bridge", cost: 0, r: "'What took you so long?' he asks." },
          { id: "b", t: "Let him go home first", s: "Search the house too", cost: 10, r: "he could destroy evidence." },
          { id: "c", t: "Wait for the handler to collect", s: "Catch both", cost: 20, r: "the handler never comes." } ],
        truth: "He was arrested at the park. He later pleaded guilty and was sentenced to life in prison." }
    ],
    identify: { options: ["The Robert Hanssen case (2001)", "The Aldrich Ames case (1994)", "The Hollow Nickel case (1957)", "The Cambridge Five (1951)"],
      clues: ["He was an FBI agent arrested in February 2001.", "He'd spied for Moscow on and off for 22 years."] },
    bonus: { pre: "...he was caught at a drop site in", post: " Park...", answer: "Foxstone", accept: ["foxstone"] },
    ending: "On 18 February 2001 FBI agent Robert Hanssen was arrested after leaving secrets under a footbridge in Foxstone Park, Virginia. He had spied for Moscow on and off for 22 years."
  },
  {
    id: "zimmermann1917", codename: "Room 40", brief: "You've read their secret. Now how do you tell anyone?",
    stake: { label: "Secret kept", start: 100, unit: "%", headline: "Your secret held at {v}%." },
    story: "It's 1917. Your team of British codebreakers has decoded a German telegram offering Mexico a deal to attack the United States. America is still neutral.",
    steps: [
      { when: "January: The telegram", setup: "If you reveal it, Germany will know you can read its codes, and America will know you've been reading its cables.",
        opts: [
          { id: "a", t: "Keep it quiet while you work out a cover story", s: "Protect the codebreaking", cost: 0, r: "You sit on the biggest secret of the war." },
          { id: "b", t: "Tell America immediately", s: "It's too important to wait", cost: 50, r: "everyone works out how you got it." },
          { id: "c", t: "Leak it to a newspaper", s: "Untraceable", cost: 40, r: "nobody believes an anonymous leak." } ],
        truth: "The codebreakers held on to the telegram while they worked out how to reveal it without exposing their methods." },
      { when: "February: The cover story", setup: "A copy of the telegram was also sent on from the German embassy in America to Mexico.",
        opts: [
          { id: "a", t: "Get that copy from the Mexico telegraph office", s: "Then say it was stolen there", cost: 0, r: "A British agent gets a copy from the telegraph office in Mexico." },
          { id: "b", t: "Say a spy stole it in Berlin", s: "Blame a traitor", cost: 20, r: "Germany starts a hunt and finds no traitor." },
          { id: "c", t: "Say nothing about where it came from", s: "Let them guess", cost: 30, r: "they guess right." } ],
        truth: "A British agent got a copy from the telegraph office in Mexico City, so the British could say it had been stolen there." },
      { when: "Late February: Handing it over", setup: "America has to believe it's genuine.",
        opts: [
          { id: "a", t: "Hand it to the American ambassador in London", s: "Let him check it himself", cost: 0, r: "The Americans check it against their own records. It's real." },
          { id: "b", t: "Have the King tell the President", s: "Maximum weight", cost: 10, r: "it looks like a British plot." },
          { id: "c", t: "Send it through a spy", s: "Quietly", cost: 20, r: "spies aren't trusted with something this big." } ],
        truth: "It was given to the American ambassador in London, and the US government confirmed it was real." },
      { when: "March: Publication", setup: "American newspapers print the telegram. Some say it's a British forgery.",
        opts: [
          { id: "a", t: "Wait and say nothing", s: "Let Germany answer", cost: 0, r: "The German foreign minister admits he sent it." },
          { id: "b", t: "Publish more proof", s: "Shut them up", cost: 40, r: "the extra proof gives away your methods." },
          { id: "c", t: "Deny any British role", s: "Keep your hands clean", cost: 5, r: "nobody asked you yet." } ],
        truth: "Germany's foreign minister publicly admitted the telegram was genuine." },
      { when: "April: The result", setup: "American anger is boiling over.",
        opts: [
          { id: "a", t: "Keep the codebreakers secret for years", s: "Their work isn't done", cost: 0, r: "America declares war in April. Your methods stay hidden." },
          { id: "b", t: "Take the credit publicly", s: "You've earned it", cost: 50, r: "Germany changes its codes." },
          { id: "c", t: "Tell the Americans how you did it", s: "Allies now", cost: 20, r: "the secret starts to spread." } ],
        truth: "The US declared war on Germany in April 1917, and the codebreakers' role stayed secret for years." }
    ],
    identify: { options: ["The Zimmermann Telegram (1917)", "The capture of U-110's Enigma (1941)", "Operation Mincemeat (1943)", "The sinking of the Lusitania (1915)"],
      clues: ["It happened in early 1917.", "Germany offered Mexico a deal."] },
    bonus: { pre: "...Mexico was offered New Mexico, Arizona and", post: "...", answer: "Texas", accept: ["texas"] },
    ending: "In 1917 British codebreakers in Room 40 decoded the Zimmermann Telegram, in which Germany offered Mexico Texas, New Mexico and Arizona to join the war. Its publication helped bring America into the war."
  },
  {
    id: "greatseal1945", codename: "The Gift", brief: "A thoughtful present. Very, very thoughtful.",
    stake: { label: "Bug undiscovered", start: 100, unit: "%", headline: "Your bug stayed hidden at {v}%." },
    story: "It's 1945. You work for Soviet intelligence, and you want to listen to the American ambassador in Moscow, right inside his own study.",
    steps: [
      { when: "1945: The device", setup: "Ordinary bugs need batteries and wires. Those get found.",
        opts: [
          { id: "a", t: "A bug with no battery and no wires", s: "Powered by a radio beam from outside", cost: 0, r: "A tiny device that does nothing until you switch it on from across the street." },
          { id: "b", t: "A normal bug with a big battery", s: "Tried and tested", cost: 40, r: "it dies, or it's found when someone checks for wires." },
          { id: "c", t: "Recruit one of the staff", s: "A human ear", cost: 30, r: "staff get vetted." } ],
        truth: "A Soviet inventor designed a listening device with no battery or wires, powered by a radio beam aimed at it from outside." },
      { when: "August 1945: The delivery", setup: "It has to end up on the ambassador's wall.",
        opts: [
          { id: "a", t: "Have schoolchildren give him a carved wooden seal of the USA", s: "A gift of friendship", cost: 0, r: "He's touched. It goes up on the wall of his study." },
          { id: "b", t: "Hide it in the building during repairs", s: "Sneak it in", cost: 30, r: "the Americans watch their own builders." },
          { id: "c", t: "Post it as a gift from an admirer", s: "Anonymous", cost: 40, r: "anonymous gifts get checked." } ],
        truth: "A group of Soviet schoolchildren presented the American ambassador with a hand-carved wooden copy of the Great Seal of the United States." },
      { when: "The next years: Using it", setup: "Every time you switch it on, it could be detected.",
        opts: [
          { id: "a", t: "Only switch it on when you need to", s: "Keep it quiet", cost: 0, r: "Years of private conversations, and four ambassadors in a row." },
          { id: "b", t: "Run it all the time", s: "Don't miss anything", cost: 30, r: "the signal is always there to find." },
          { id: "c", t: "Use it once, then stop", s: "Minimum risk", cost: 0, r: "you waste the best bug ever made." } ],
        truth: "The device was only active when a beam was pointed at it, and it went unnoticed for about seven years." },
      { when: "1952: The sweep", setup: "A British radio operator nearby has overheard American voices on an odd frequency.",
        opts: [
          { id: "a", t: "Keep using it", s: "They'll never trace it", cost: 70, r: "American technicians search the study and find it inside the seal." },
          { id: "b", t: "Switch it off for good", s: "It's been heard", cost: 10, r: "they search but find a silent piece of wood." },
          { id: "c", t: "Switch it off for a month", s: "Let it cool down", cost: 30, r: "they're still searching when you switch it back on." } ],
        truth: "After the strange transmissions were overheard, American technicians searched the residence and found the bug inside the seal." },
      { when: "1960: Going public", setup: "The Americans have kept the find secret for years.",
        opts: [
          { id: "a", t: "Say nothing", s: "Let them show it", cost: 0, r: "In 1960, the Americans show the seal at the United Nations." },
          { id: "b", t: "Deny it", s: "It's a trick", cost: 0, r: "nobody believes you." },
          { id: "c", t: "Admit it and laugh it off", s: "Everyone spies", cost: 0, r: "it doesn't change much." } ],
        truth: "The US revealed the bugged seal at the United Nations in 1960, after a spy plane had been shot down over the Soviet Union." }
    ],
    identify: { options: ["The Great Seal bug, 'The Thing' (1945)", "The Berlin Tunnel (1955)", "The Zimmermann Telegram (1917)", "Operation Ivy Bells (1971)"],
      clues: ["It was given to the American ambassador in Moscow in 1945.", "It was hidden in a carved wooden gift."] },
    bonus: { pre: "...the bug was invented by Léon", post: ", famous for an electronic instrument...", answer: "Theremin", accept: ["theremin"] },
    ending: "In 1945 Soviet schoolchildren gave the US ambassador in Moscow a carved Great Seal containing a battery-free bug invented by Léon Theremin. It was found in 1952 and shown at the UN in 1960."
  },
  {
    id: "philby1963", codename: "Rainy Night", brief: "Your old friend has come to Beirut. Bad sign.",
    stake: { label: "Chance of getting away", start: 100, unit: "%", headline: "Your chances ended at {v}%." },
    story: "You're a former British intelligence officer working as a journalist in Beirut. You've secretly worked for Moscow for 30 years. Now an old friend from British intelligence wants a word.",
    steps: [
      { when: "January 1963: The meeting", setup: "Your friend says they have new evidence. He offers you immunity if you confess.",
        opts: [
          { id: "a", t: "Confess a bit, but not everything", s: "Buy time", cost: 0, r: "You admit some of it and say you stopped years ago." },
          { id: "b", t: "Deny it all", s: "Like you did before", cost: 30, r: "the new evidence is too strong." },
          { id: "c", t: "Confess everything and take the deal", s: "End it", cost: 0, r: "you'd be going home to London as a known traitor." } ],
        truth: "He made a partial confession and claimed his spying had ended long before." },
      { when: "The next days: London waits", setup: "Your friend goes home. London wants more answers.",
        opts: [
          { id: "a", t: "Contact your Soviet handlers", s: "Plan a way out", cost: 0, r: "Moscow starts making arrangements." },
          { id: "b", t: "Go to London as asked", s: "Play along", cost: 50, r: "you'd be walking into an interrogation." },
          { id: "c", t: "Go to the British embassy", s: "Negotiate", cost: 30, r: "the embassy is watching for you to run." } ],
        truth: "He got in touch with his Soviet contacts, who arranged his escape." },
      { when: "23 January: The evening", setup: "You and your wife are due at a dinner party tonight.",
        opts: [
          { id: "a", t: "Tell her you'll meet her there, then never arrive", s: "Act normal until the last moment", cost: 0, r: "She waits at the party. You never come." },
          { id: "b", t: "Tell her everything and take her", s: "Leave together", cost: 30, r: "two people vanishing is twice as noticeable." },
          { id: "c", t: "Skip the party and stay home", s: "Leave from there", cost: 10, r: "a no-show at home is noticed sooner." } ],
        truth: "On the evening of 23 January 1963 he said he would join his wife at a dinner party, and never arrived." },
      { when: "That night: The way out", setup: "It's a stormy night. A Soviet cargo ship is in port.",
        opts: [
          { id: "a", t: "Board the Soviet ship", s: "It sails tonight", cost: 0, r: "The ship leaves in a hurry, cargo half unloaded." },
          { id: "b", t: "Fly out", s: "Fastest", cost: 40, r: "airports are watched." },
          { id: "c", t: "Drive over the border to Syria", s: "Overland", cost: 30, r: "border guards keep records." } ],
        truth: "He is believed to have left Beirut that night aboard a Soviet freighter, which left port in a hurry." },
      { when: "July: Resurfacing", setup: "The world is asking where you went.",
        opts: [
          { id: "a", t: "Let Moscow announce it months later", s: "When you're safe", cost: 0, r: "In July, Moscow confirms you've been given asylum." },
          { id: "b", t: "Write to the papers yourself", s: "Tell your side", cost: 0, r: "it's a big story either way." },
          { id: "c", t: "Never confirm anything", s: "Stay a mystery", cost: 0, r: "everyone guesses anyway." } ],
        truth: "Months later the Soviet Union announced that he had been granted asylum. He lived in Moscow until his death in 1988." }
    ],
    identify: { options: ["Kim Philby's defection (1963)", "The defection of Burgess and Maclean (1951)", "The Gordievsky escape (1985)", "The Profumo affair (1963)"],
      clues: ["He vanished from Beirut in January 1963.", "He was the 'third man' of the Cambridge spy ring."] },
    bonus: { pre: "...he slipped away on the Soviet freighter", post: "...", answer: "Dolmatova", accept: ["dolmatova"] },
    ending: "On 23 January 1963 Kim Philby, long a Soviet spy inside British intelligence, vanished from Beirut, probably aboard the Soviet freighter Dolmatova. Moscow announced his asylum that July."
  },
  {
    id: "diamond1966", codename: "Test Flight", brief: "We don't want the pilot. We want the plane.",
    stake: { label: "Chance of success", start: 100, unit: "%", headline: "The mission ended at {v}%." },
    story: "It's 1966. The Soviets' newest fighter jet is the most feared plane in the Middle East, and nobody in the West has ever studied one up close. You work for Israeli intelligence.",
    steps: [
      { when: "1965: Finding a pilot", setup: "You need an enemy pilot willing to fly one to you.",
        opts: [
          { id: "a", t: "Find one who's unhappy and been passed over", s: "Approach him through a go-between", cost: 0, r: "An Iraqi pilot, blocked from promotion, is willing to talk." },
          { id: "b", t: "Offer huge money to any pilot", s: "Advertise quietly", cost: 40, r: "the word reaches the wrong people." },
          { id: "c", t: "Steal one on the ground", s: "Raid an airbase", cost: 60, r: "an airbase is the most guarded place there is." } ],
        truth: "Israeli intelligence found an Iraqi pilot who felt passed over for promotion, and approached him through a go-between." },
      { when: "1966: The meeting", setup: "He needs to believe you're for real.",
        opts: [
          { id: "a", t: "Meet him abroad and show him you can deliver", s: "Even fly him to Israel secretly", cost: 0, r: "He sees it's real, and agrees." },
          { id: "b", t: "Do it all through letters", s: "Stay hidden", cost: 30, r: "he doesn't trust a letter." },
          { id: "c", t: "Pay him up front", s: "Show good faith", cost: 20, r: "he might just keep the money." } ],
        truth: "He was met in Europe and secretly visited Israel, where he agreed to the plan." },
      { when: "Summer: The family", setup: "If he defects, his family will be in danger.",
        opts: [
          { id: "a", t: "Get his whole family out first", s: "Quietly, before the flight", cost: 0, r: "His family is smuggled out to safety." },
          { id: "b", t: "Get them out the same day", s: "All at once", cost: 30, r: "one delay and the whole thing falls apart." },
          { id: "c", t: "Leave them", s: "He'll have to accept it", cost: 50, r: "he won't fly." } ],
        truth: "His family was secretly moved out of Iraq before he made his flight." },
      { when: "16 August 1966: The flight", setup: "He'll be flying a normal training mission.",
        opts: [
          { id: "a", t: "Fly low and fast straight for Israel", s: "Long flight, little fuel", cost: 5, r: "He makes it across with the tanks nearly empty." },
          { id: "b", t: "Land in a nearby country first", s: "A shorter flight", cost: 40, r: "they'd hand the plane back." },
          { id: "c", t: "Fly high to save fuel", s: "Go the efficient way", cost: 20, r: "high up, the radar sees everything." } ],
        truth: "He took off on a training flight and flew the long, risky route to Israel, landing with little fuel to spare." },
      { when: "Afterwards: The jet", setup: "You've got the plane everyone wants to understand.",
        opts: [
          { id: "a", t: "Study it, test it, and share it with the Americans", s: "Your best ally", cost: 0, r: "Your pilots learn its weaknesses. So do American pilots." },
          { id: "b", t: "Keep it to yourself", s: "Your secret", cost: 0, r: "you lose a lot of goodwill." },
          { id: "c", t: "Show it off in public", s: "A propaganda win", cost: 10, r: "the enemy changes its tactics." } ],
        truth: "Israeli pilots tested the jet and later lent it to the United States for study." }
    ],
    identify: { options: ["Operation Diamond (1966)", "The U-2 incident (1960)", "The capture of Adolf Eichmann (1960)", "Operation Entebbe (1976)"],
      clues: ["It happened in August 1966.", "An Iraqi pilot flew a MiG-21 to Israel."] },
    bonus: { pre: "...the pilot who flew it out was Munir", post: "...", answer: "Redfa", accept: ["redfa", "redfa"] },
    ending: "On 16 August 1966 Iraqi pilot Munir Redfa flew a Soviet-built MiG-21 to Israel in Operation Diamond, after Israeli intelligence had moved his family to safety. The jet was later studied by the US."
  },
  {
    id: "cicero1943", codename: "The Valet", brief: "Lovely house. Lovely safe. Lovely camera.",
    stake: { label: "Real money kept", start: 300000, unit: "money", cur: "£", headline: "You kept {v} in real money." },
    story: "It's 1943, in neutral Turkey. You're the valet to the British ambassador. He keeps secret documents in a box at home, and the Germans pay well for secrets.",
    steps: [
      { when: "Autumn: The box", setup: "The ambassador keeps the key to his document box with him.",
        opts: [
          { id: "a", t: "Make a copy of the key", s: "From a wax impression while he sleeps", cost: 0, r: "Now you can open the box whenever he's out or asleep." },
          { id: "b", t: "Steal the documents", s: "Easier", cost: 0, r: "missing papers would be noticed in a day." },
          { id: "c", t: "Wait for him to leave it open", s: "Don't risk anything", cost: 0, r: "he never does." } ],
        truth: "The valet made a copy of the key to the ambassador's document box." },
      { when: "Night: The pictures", setup: "You need to get the documents to the Germans without them going missing.",
        opts: [
          { id: "a", t: "Photograph them and put them back", s: "While he's asleep or in the bath", cost: 0, r: "Roll after roll of film, and every page back in its place." },
          { id: "b", t: "Copy them out by hand", s: "No camera to find", cost: 0, r: "it takes hours a page." },
          { id: "c", t: "Take them to the Germans overnight", s: "Let them copy them", cost: 0, r: "if he wakes, the box is empty." } ],
        truth: "He photographed the secret documents and returned them to the box." },
      { when: "The deal: Payment", setup: "The Germans offer huge sums in British banknotes.",
        opts: [
          { id: "a", t: "Take the cash, no questions", s: "Hundreds of thousands of pounds", cost: 290000, r: "A fortune. Nearly all of it turns out to be forged." },
          { id: "b", t: "Demand gold", s: "Can't be faked", cost: 50000, r: "they pay less, but it's real." },
          { id: "c", t: "Demand Swiss bank transfers", s: "Safer than cash", cost: 30000, r: "it's slower, but it's real money." } ],
        truth: "He was paid around £300,000 in British banknotes. Almost all of them were forgeries made by the Germans themselves." },
      { when: "1944: Suspicion", setup: "The British have realised there's a leak at the embassy.",
        opts: [
          { id: "a", t: "Quit your job and disappear", s: "Before they look at you", cost: 0, r: "You walk out before anyone works out it was you." },
          { id: "b", t: "Keep going", s: "Just a few more films", cost: 0, r: "they're closing in." },
          { id: "c", t: "Blame another servant", s: "Point them elsewhere", cost: 0, r: "they check everyone anyway." } ],
        truth: "When the British began investigating a leak, he left his job and was never caught." },
      { when: "After the war: The money", setup: "You try to spend your fortune.",
        opts: [
          { id: "a", t: "Spend it on a new life", s: "A hotel, a business", cost: 10000, r: "The notes are recognised as fakes. You're left with almost nothing." },
          { id: "b", t: "Hide it for later", s: "Wait", cost: 10000, r: "fakes don't become real by waiting." },
          { id: "c", t: "Change it abroad", s: "Far from Britain", cost: 10000, r: "foreign banks catch the fakes too." } ],
        truth: "After the war he found his money was forged. He spent his later years poor, and even tried to sue the German government." }
    ],
    identify: { options: ["The Cicero affair, Ankara (1943–44)", "Operation Mincemeat (1943)", "The Garbo double-cross (1944)", "The Zimmermann Telegram (1917)"],
      clues: ["It happened at the British embassy in Turkey in 1943.", "The spy was paid in forged notes."] },
    bonus: { pre: "...the valet's real name was Elyesa", post: "...", answer: "Bazna", accept: ["bazna"] },
    ending: "In 1943–44 Elyesa Bazna, the British ambassador's valet in Ankara, photographed secret documents for Germany under the codename Cicero. He was paid about £300,000, almost all of it in forged British notes."
  },
  {
    id: "ivybells1971", codename: "Deep Line", brief: "Somewhere at the bottom of the sea, a phone line.",
    stake: { label: "Intelligence value", start: 100, unit: "%", headline: "The operation ended at {v}%." },
    story: "It's 1971. The Soviet navy thinks one of its seas is so well protected that it doesn't bother coding its military phone calls along an undersea cable. You command a US submarine.",
    steps: [
      { when: "1971: Finding the cable", setup: "The cable is somewhere on the sea floor, hundreds of miles long.",
        opts: [
          { id: "a", t: "Look for warning signs on the shore", s: "'No anchoring: cable here'", cost: 0, r: "Through the periscope, a sign on the beach tells you exactly where it comes ashore." },
          { id: "b", t: "Sweep the sea floor blind", s: "Thorough", cost: 30, r: "weeks of searching in Soviet waters." },
          { id: "c", t: "Ask a spy for the route", s: "Inside information", cost: 20, r: "the only spy who knows wants more than you can offer." } ],
        truth: "The submarine's crew spotted signs on the shore warning ships not to anchor, which showed where the cable ran." },
      { when: "The tap: No cutting", setup: "If you cut the cable, the Soviets will notice at once.",
        opts: [
          { id: "a", t: "Wrap a device around the cable that listens without touching the wires", s: "Picks up the signal through the casing", cost: 0, r: "Divers fit a device around the cable. Nothing on the Soviet side changes." },
          { id: "b", t: "Splice into the wires", s: "Clearer sound", cost: 50, r: "the line crackles, and engineers come looking." },
          { id: "c", t: "Listen from the submarine", s: "No device left behind", cost: 30, r: "you can't sit there for months." } ],
        truth: "Navy divers fitted a listening device that wrapped around the cable and picked up the calls without cutting it." },
      { when: "The years: Collecting", setup: "The device records onto tape. Someone has to fetch the tapes.",
        opts: [
          { id: "a", t: "Send a submarine back regularly to swap the tapes", s: "Slip in and out", cost: 0, r: "Every few weeks, a submarine sneaks back for the recordings." },
          { id: "b", t: "Run a cable back to a ship", s: "Live listening", cost: 40, r: "a ship sitting in Soviet waters gets noticed." },
          { id: "c", t: "Collect once a year", s: "Less risk", cost: 20, r: "the tapes run out long before." } ],
        truth: "Submarines returned regularly to collect the recordings, and the tap ran for about ten years." },
      { when: "1980: The traitor", setup: "A former intelligence employee who knows about it is in debt.",
        opts: [
          { id: "a", t: "Don't watch him", s: "He's left the agency", cost: 60, r: "He sells the secret to the Soviets for $35,000." },
          { id: "b", t: "Keep watching former staff", s: "Especially ones in money trouble", cost: 10, r: "you spot him before he sells." },
          { id: "c", t: "Shut the operation down when he leaves", s: "Better safe", cost: 30, r: "you lose it, but nobody learns of it." } ],
        truth: "A former intelligence employee in financial trouble sold details of the operation to the Soviets." },
      { when: "1981: The end", setup: "Satellite photos show Soviet ships gathered over the cable.",
        opts: [
          { id: "a", t: "Accept it's lost", s: "Don't send a sub into a trap", cost: 0, r: "The Soviets lift the device off the sea floor. It ends up in a museum in Moscow." },
          { id: "b", t: "Send a submarine to rescue it", s: "It's ours", cost: 10, r: "the sub is nearly caught." },
          { id: "c", t: "Pretend it's not American", s: "Deny everything", cost: 0, r: "it has American parts in it." } ],
        truth: "In 1981 the Soviets recovered the device. The traitor was caught in 1985 and jailed for life." }
    ],
    identify: { options: ["Operation Ivy Bells (1971–81)", "The Berlin Tunnel (1955)", "The Great Seal bug (1945)", "The capture of U-110's Enigma (1941)"],
      clues: ["It ran on the sea floor off the Soviet Pacific coast.", "A US submarine found the cable from signs on the shore."] },
    bonus: { pre: "...the cable lay at the bottom of the Sea of", post: "...", answer: "Okhotsk", accept: ["okhotsk"] },
    ending: "From 1971 US submarines tapped a Soviet military cable on the floor of the Sea of Okhotsk in Operation Ivy Bells. It ran for about ten years until a former NSA employee sold it to the Soviets."
  },
  {
    id: "gunnerside1943", codename: "Ski Team", brief: "Cold, quiet and very, very important.",
    stake: { label: "Raiders home", start: 9, unit: "people", headline: "{v} of 9 raiders made it home." },
    story: "It's 1943. In a remote Norwegian valley, the enemy is making a rare substance they need for their atomic research. A British glider raid has already failed. You lead a small team of Norwegian commandos.",
    steps: [
      { when: "February: Arriving", setup: "You've parachuted onto a frozen mountain plateau in winter.",
        opts: [
          { id: "a", t: "Ski across the plateau to meet the advance team", s: "They've survived there for months", cost: 0, r: "Days of blizzards, then you find them, starving but alive." },
          { id: "b", t: "Head straight down to the valley", s: "No time to waste", cost: 3, r: "you're spotted on the open road." },
          { id: "c", t: "Wait for the weather to clear", s: "Safer", cost: 2, r: "the enemy reinforces the plant." } ],
        truth: "The commandos parachuted onto the Hardangervidda plateau and skied through blizzards to meet the advance team." },
      { when: "27 February: The approach", setup: "The plant sits above a deep gorge. The only bridge is guarded.",
        opts: [
          { id: "a", t: "Climb down into the gorge and up the other side", s: "The guards think it can't be done", cost: 0, r: "A brutal climb in the dark, and you're at the fence without a shot fired." },
          { id: "b", t: "Fight your way over the bridge", s: "Fast", cost: 5, r: "the alarm goes up at once." },
          { id: "c", t: "Wait for a shift change", s: "Slip in with the workers", cost: 3, r: "the workers know each other." } ],
        truth: "Instead of the guarded bridge, they climbed down into the frozen gorge and up the cliff on the other side." },
      { when: "Midnight: Getting in", setup: "The main doors are locked.",
        opts: [
          { id: "a", t: "Crawl in through a cable tunnel", s: "A worker inside told you about it", cost: 0, r: "You squeeze through a narrow cable duct straight into the room you need." },
          { id: "b", t: "Break down the door", s: "Quickest", cost: 3, r: "the noise wakes the guards." },
          { id: "c", t: "Go in through the roof", s: "Unexpected", cost: 2, r: "the roof is covered in ice." } ],
        truth: "Two of the team crawled through a cable tunnel into the plant, using information from a Norwegian engineer." },
      { when: "Minutes later: The job", setup: "There's a night watchman in the room.",
        opts: [
          { id: "a", t: "Keep him calm and let him go before the charges go off", s: "He even asks for his glasses back", cost: 0, r: "The job's done. Nobody is hurt." },
          { id: "b", t: "Tie him up and leave him", s: "In the room", cost: 0, r: "you can't leave a man there." },
          { id: "c", t: "Abort because of the witness", s: "Too risky", cost: 0, r: "everything you came for is still there." } ],
        truth: "The team set their charges and let the watchman get clear first. The equipment was destroyed and nobody was killed." },
      { when: "The escape: The manhunt", setup: "Thousands of enemy soldiers are about to search the mountains.",
        opts: [
          { id: "a", t: "Split up. Some ski hundreds of miles to Sweden, some stay hidden", s: "Spread out", cost: 0, r: "Every one of you gets away." },
          { id: "b", t: "Stay together", s: "Strength in numbers", cost: 4, r: "a group of nine is easy to spot." },
          { id: "c", t: "Hide in the nearest village", s: "Locals will help", cost: 5, r: "the village is searched first." } ],
        truth: "All nine escaped. Five skied around 400 kilometres to Sweden, and others stayed hidden in the mountains." }
    ],
    identify: { options: ["Operation Gunnerside (1943)", "Operation Freshman (1942)", "Operation Mincemeat (1943)", "The capture of U-110's Enigma (1941)"],
      clues: ["It happened in Norway in February 1943.", "The team skied in and skied out."] },
    bonus: { pre: "...the heavy water plant was at", post: ", near Rjukan...", answer: "Vemork", accept: ["vemork"] },
    ending: "On the night of 27–28 February 1943 Norwegian commandos in Operation Gunnerside sabotaged the heavy water plant at Vemork without firing a shot. All nine escaped."
  }
);
