// Your Call: Heists. Real jobs, real money.
// Same shape as cases.js. "stake" counts the money the crew walk away with:
// start = the full haul, each cost = money lost (left behind, seized, recovered).
// The real crew's costs (option a) must add up to what was actually lost or recovered.
// Rules for writing these: the player plans and moves money. They never choose to hurt anyone.
window.YC_CASES = [
  {
    id: "fortaleza2005", codename: "Green Fingers", brief: "Big one. Bring a shovel.",
    stake: { label: "The take", start: 164800000, unit: "money", cur: "R$", headline: "You walked away with {v}." },
    story: "You've rented a house across the road from a bank vault in a hot, busy city. You've got a crew of diggers, three months, and a sign on the door saying you sell lawns.",
    steps: [
      { when: "Month 1: The cover", setup: "Lorry loads of earth are going to come out of this house. The neighbours are going to notice.",
        opts: [
          { id: "a", t: "Run a fake landscaping firm", s: "Soil and turf coming and going looks normal", cost: 0, r: "Nobody looks twice at a gardening firm moving dirt." },
          { id: "b", t: "Say you're renovating", s: "Builders make a mess", cost: 8000000, r: "a nosy neighbour asks why the renovation never seems to finish." },
          { id: "c", t: "Dig only at night", s: "Nobody's watching at 3am", cost: 12000000, r: "the noise at 3am gets the police knocking." } ],
        truth: "The gang set up a fake landscaping company in the house, so nobody questioned the earth and the comings and goings." },
      { when: "Month 2: The tunnel", setup: "It's about 80 metres to the vault, under a main road, through sandy soil, in serious heat.",
        opts: [
          { id: "a", t: "Build it properly", s: "Supports, lighting, air conditioning", cost: 0, r: "Slow, but it's the best-built tunnel in the city." },
          { id: "b", t: "Dig fast and narrow", s: "Speed beats comfort", cost: 20000000, r: "a section caves in and you lose two weeks digging it out." },
          { id: "c", t: "Go deeper", s: "Further from the road, less chance of a collapse", cost: 6000000, r: "you hit water and need pumps." } ],
        truth: "They dug a tunnel of about 78 metres, roughly 4 metres under a main road, and fitted it with lighting and air conditioning." },
      { when: "The weekend: The vault", setup: "You're up through the vault floor on a weekend. The bank won't open again until Monday morning.",
        opts: [
          { id: "a", t: "Take the containers of used R$50 notes", s: "Haul them back through the tunnel all weekend", cost: 0, r: "About three and a half tonnes of notes go back down the tunnel in tubs." },
          { id: "b", t: "Take every note you can find", s: "New notes too", cost: 25000000, r: "the new notes have recorded serial numbers, and a lot of it is too hot to spend." },
          { id: "c", t: "Grab what you can in one night", s: "Don't push your luck", cost: 60000000, r: "you leave most of it sitting there." } ],
        truth: "They emptied containers of used 50-real notes, about 3.5 tonnes of them, and dragged them back through the tunnel." },
      { when: "Monday: Getting it out of town", setup: "The bank finds the hole on Monday morning. By lunchtime every police officer in the city is looking for you.",
        opts: [
          { id: "a", t: "Hide cash inside cars on a car transporter", s: "Drive it out of the state", cost: 3000000, r: "Most of it gets away, but one transporter is stopped and the police find the cash inside the cars." },
          { id: "b", t: "Sit tight in the house", s: "Wait for it to calm down", cost: 40000000, r: "the police follow the tunnel straight into your living room." },
          { id: "c", t: "Split it up and scatter today", s: "Everyone takes a bag and goes", cost: 10000000, r: "a couple of bags get picked up at roadblocks." } ],
        truth: "Some of the money was hidden in cars loaded onto a car transporter. Police in another state stopped it days later and found millions inside." },
      { when: "The months after: The crew", setup: "Around twenty-five people know what happened, and they're all suddenly very rich.",
        opts: [
          { id: "a", t: "Everyone goes their own way", s: "Split it, scatter, keep your heads down", cost: 29000000, r: "People talk and people spend. The arrests pile up, and so does the money the police get back." },
          { id: "b", t: "One person looks after it all", s: "Keep it in one place", cost: 50000000, r: "one raid finds a third of the whole lot." },
          { id: "c", t: "Bury it and touch nothing for a year", s: "Boring, but safe", cost: 12000000, r: "the wait mostly works." } ],
        truth: "Police went on to make well over a hundred arrests and recovered about R$32 million. Some of the gang were later kidnapped by other criminals for their share." }
    ],
    identify: { options: ["The Banco Central burglary, Fortaleza (2005)", "The Banco Rio robbery, Buenos Aires (2006)", "The Baker Street robbery (1971)", "The Knightsbridge vault robbery (1987)"],
      clues: ["It happened in Brazil.", "The money came out through a tunnel of about 78 metres."] },
    bonus: { pre: "...the sign outside the house said Grama", post: ", which means Synthetic Grass...", answer: "Sintética", accept: ["sintetica", "sintética"] },
    ending: "In August 2005 a gang tunnelled into the Banco Central in Fortaleza, Brazil, and took about R$164.8 million in R$50 notes. About R$32 million was recovered. Most of the rest has never been found."
  },
  {
    id: "hattongarden2015", codename: "The Old Boys", brief: "This lot have a combined age of about four hundred. Don't underestimate them.",
    stake: { label: "The take", start: 14000000, unit: "money", cur: "£", headline: "You walked away with {v}." },
    story: "Most of your crew are well past sixty. The target is a safe-deposit vault under London's jewellery quarter, and there's a four-day bank holiday weekend coming up.",
    steps: [
      { when: "Thursday night: Getting in", setup: "You can get into the building and down to the basement. Between you and the boxes is a very thick concrete wall.",
        opts: [
          { id: "a", t: "Down the lift shaft, drill the wall", s: "A big diamond-tipped core drill, straight through", cost: 0, r: "Three overlapping holes, and you're looking at the back of a metal cabinet." },
          { id: "b", t: "Go for the vault door", s: "It's the obvious way in", cost: 7000000, r: "the door's alarms bring company far too quickly." },
          { id: "c", t: "Tunnel in from next door", s: "Rent the building beside it", cost: 3000000, r: "it takes months, and somebody notices the digging." } ],
        truth: "They disabled the lift, climbed down the shaft to the basement and bored through about 50cm of concrete with a heavy diamond-tipped core drill." },
      { when: "Thursday night: The alarm", setup: "An alert goes out to the owner and the security company. A guard turns up and checks the front doors.",
        opts: [
          { id: "a", t: "Keep working", s: "If he hasn't come in, he's not coming in", cost: 0, r: "The guard sees locked doors and goes home." },
          { id: "b", t: "Abandon the job for good", s: "Walk away while you still can", cost: 14000000, r: "you walk away with nothing at all." },
          { id: "c", t: "Freeze and wait an hour", s: "Let things settle", cost: 500000, r: "nothing happens, but you've lost an hour you needed." } ],
        truth: "An alarm alert was sent and a guard checked the outside of the building, but nobody came down to the vault and the police didn't attend." },
      { when: "Thursday night: The cabinet", setup: "You're through the wall, but the cabinet behind it is bolted to the floor and ceiling. Your hydraulic pump won't budge it.",
        opts: [
          { id: "a", t: "Go home and come back with better kit", s: "Return on Saturday night", cost: 0, r: "On Saturday night the new pump knocks the cabinet clean over." },
          { id: "b", t: "Keep forcing it all night", s: "It'll give eventually", cost: 6000000, r: "the pump gives out before the cabinet does." },
          { id: "c", t: "Go round it through the ceiling", s: "Find another way", cost: 9000000, r: "you're still cutting when the weekend runs out." } ],
        truth: "On the first night they couldn't move the cabinet and went home. They came back on Saturday night with new equipment and got in. One of the gang didn't come back with them." },
      { when: "Saturday night: The boxes", setup: "You're finally in. There are rows of safe-deposit boxes and you don't know what's in any of them.",
        opts: [
          { id: "a", t: "Open as many as you can", s: "Tip everything into wheelie bins", cost: 0, r: "About seventy boxes, emptied into wheelie bins." },
          { id: "b", t: "Only the ones that look promising", s: "Be choosy, save time", cost: 5000000, r: "you skip the dull-looking box with the gold in it." },
          { id: "c", t: "Every single box, whatever it takes", s: "Leave nothing", cost: 3000000, r: "you're still there when the building starts waking up, and you have to bolt." } ],
        truth: "They broke open around 70 boxes and carried the haul out in wheelie bins." },
      { when: "The weeks after: Staying quiet", setup: "Now you need to meet up, move the gear and sell it without anyone noticing.",
        opts: [
          { id: "a", t: "Carry on as normal", s: "Your own cars, your usual pub", cost: 4300000, r: "Detectives spot a car on CCTV, bug the gang's conversations, and the arrests follow." },
          { id: "b", t: "Ditch the cars, phones and pub", s: "Go completely quiet", cost: 1500000, r: "it's much harder for the police, but not impossible." },
          { id: "c", t: "Sell it all, fast", s: "Turn it into cash this week", cost: 7000000, r: "a dealer gets nervous and calls someone." } ],
        truth: "Police traced one of the gang's cars on CCTV and secretly recorded their conversations. Several were arrested and about £4.3 million was recovered." }
    ],
    identify: { options: ["The Hatton Garden heist (2015)", "The Graff Diamonds robbery (2009)", "The Knightsbridge vault robbery (1987)", "The Baker Street robbery (1971)"],
      clues: ["It happened over a bank holiday weekend in 2015.", "It was in London's jewellery quarter."] },
    bonus: { pre: "...they bored through the vault wall with a Hilti", post: " core drill...", answer: "DD350", accept: ["dd350", "dd 350"] },
    ending: "Over Easter 2015 a crew of mostly older men broke into the Hatton Garden Safe Deposit vault in London. The haul was put at up to £14 million, and about £4.3 million has been recovered."
  },
  {
    id: "trainrobbery1963", codename: "Night Mail", brief: "Old-school, this one. Very old-school.",
    stake: { label: "The take", start: 2600000, unit: "money", cur: "£", headline: "You walked away with {v}." },
    story: "You've got a big crew and a tip from someone on the inside. Tonight, after a bank holiday weekend, a delivery is coming through the countryside with far more used notes on board than usual.",
    steps: [
      { when: "3am: Stopping it", setup: "The money is on a mail train heading for London. You need it to stop in the middle of nowhere.",
        opts: [
          { id: "a", t: "Rig the signal", s: "Cover the green light, wire up the red", cost: 0, r: "The train stops at a red light that shouldn't be red." },
          { id: "b", t: "Block the line", s: "Park a lorry on the track", cost: 1500000, r: "it hits the lorry, and there are mailbags and police everywhere." },
          { id: "c", t: "Board it at a station", s: "Get on, then take over", cost: 800000, r: "too many witnesses on the platform." } ],
        truth: "The gang covered the green signal and wired the red one to a battery, so the train stopped at a fake red light." },
      { when: "3am: The engine", setup: "You've got the cab, but your own driver can't work this kind of engine. You need the train moved to a bridge where the vans are waiting.",
        opts: [
          { id: "a", t: "Make the train's own driver move it", s: "He knows how", cost: 0, r: "The train creeps down the line to the bridge." },
          { id: "b", t: "Unload it where it stands", s: "Carry the sacks across the fields", cost: 600000, r: "it takes hours to drag the sacks across the fields." },
          { id: "c", t: "Leave it and go home", s: "Too risky now", cost: 2600000, r: "you go home with nothing." } ],
        truth: "Their replacement driver couldn't work the engine, so the train's own driver, who'd been hit over the head, was made to move it down to the bridge." },
      { when: "3:15am: The sacks", setup: "You're unloading sacks of cash into a lorry. The plan said thirty minutes, and there are still a few sacks left on the train.",
        opts: [
          { id: "a", t: "Stick to the time and go", s: "Leave the last few sacks", cost: 0, r: "You pull away with about 120 sacks." },
          { id: "b", t: "Get every last sack", s: "You'll never be back here", cost: 900000, r: "the extra minutes cost you a clean getaway." },
          { id: "c", t: "Go now, half-loaded", s: "Something feels wrong", cost: 1200000, r: "half a lorry of cash stays on the train." } ],
        truth: "They kept to their time limit and drove off with about 120 sacks of used notes." },
      { when: "Dawn: Hiding", setup: "There's a run-down farm 27 miles away. You can listen in on police radio from there.",
        opts: [
          { id: "a", t: "Hole up at the farm", s: "Lie low together for a few days", cost: 0, r: "You count it, split it and pass the time with a board game." },
          { id: "b", t: "Split up straight away", s: "Everyone goes their own way tonight", cost: 300000, r: "a few of you get stopped on the road with cash in the boot." },
          { id: "c", t: "Head straight for London", s: "Hide in plain sight", cost: 500000, r: "roadblocks catch a car going in." } ],
        truth: "The gang drove to Leatherslade Farm, their hideout, listening to police radio on the way, and stayed there while they shared out the money." },
      { when: "Days later: Leaving the farm", setup: "The police are searching farms in the area. You have to leave, but the place is covered in your fingerprints.",
        opts: [
          { id: "a", t: "Pay someone to clean it up", s: "Get out now, he'll sort it", cost: 400000, r: "He never does. Police find prints on a ketchup bottle and a board game, and most of the gang are caught." },
          { id: "b", t: "Burn it down yourselves", s: "Takes an hour, leaves nothing", cost: 60000, r: "smoke in the sky, but no fingerprints." },
          { id: "c", t: "Wipe it down quickly", s: "Do your best and go", cost: 250000, r: "you miss a few things." } ],
        truth: "The gang left the farm expecting someone else to clean it up or burn it. That didn't happen, and fingerprints found there led to most of them being caught. Most of the money was never recovered." }
    ],
    identify: { options: ["The Great Train Robbery (1963)", "The Brink's-Mat robbery (1983)", "The Baker Street robbery (1971)", "The Securitas depot robbery (2006)"],
      clues: ["It happened in Buckinghamshire in August 1963.", "The gang killed time at their hideout playing a board game."] },
    bonus: { pre: "...police found fingerprints on a ketchup bottle and a", post: " board...", answer: "Monopoly", accept: ["monopoly"] },
    ending: "On 8 August 1963 a gang stopped the Glasgow to London mail train in Buckinghamshire and took about £2.6 million. Fingerprints found at Leatherslade Farm, including on a Monopoly board, led to most of them being caught. Most of the money was never recovered."
  },
  {
    id: "bakerstreet1971", codename: "Two Doors Down", brief: "A bit of an underground one, this.",
    stake: { label: "The take", start: 1250000, unit: "money", cur: "£", headline: "You walked away with {v}." },
    story: "You've leased an empty shop two doors along from a bank. Under the bank is a vault full of safe-deposit boxes. Under the shop, if you get it right, there'll be your tunnel.",
    steps: [
      { when: "The summer: Digging", setup: "Digging makes noise, and the street is busy all week.",
        opts: [
          { id: "a", t: "Dig only at weekends", s: "When the street's quiet", cost: 0, r: "Slow going, but nobody hears a thing." },
          { id: "b", t: "Dig every night", s: "Get it done in half the time", cost: 300000, r: "the restaurant next door complains about the rumbling." },
          { id: "c", t: "Bring in a mechanical digger", s: "Do it properly", cost: 500000, r: "the machine's noise is impossible to explain." } ],
        truth: "The gang dug only at weekends and piled tonnes of earth at the back of the shop." },
      { when: "Saturday night: The lookout", setup: "You need eyes on the street while you break through.",
        opts: [
          { id: "a", t: "Put a man on a roof with a walkie-talkie", s: "Easy to stay in touch", cost: 0, r: "Easy to talk, easy to hear. Maybe too easy." },
          { id: "b", t: "No lookout, just stay quiet", s: "Fewer people, fewer risks", cost: 200000, r: "a patrol strolls past right as you set off a charge." },
          { id: "c", t: "Lookout in a car with a signal", s: "Flash the headlights if there's trouble", cost: 0, r: "crude, but nobody overhears a pair of headlights." } ],
        truth: "They posted a lookout on a nearby roof who kept in touch with the crew by walkie-talkie." },
      { when: "Saturday night: The floor", setup: "You're right under the vault. The floor above you is reinforced concrete.",
        opts: [
          { id: "a", t: "Blast it, then jack it", s: "Explosives, then a very big jack", cost: 0, r: "You're up through the floor and into the boxes." },
          { id: "b", t: "Burn through with a thermal lance", s: "Quieter than explosives", cost: 300000, r: "the smoke sets off a detector." },
          { id: "c", t: "Come back next weekend", s: "Better kit, fresh legs", cost: 400000, r: "someone at the bank spots a crack in the floor." } ],
        truth: "They broke up through the vault floor using explosives and a heavy jack." },
      { when: "Saturday night: On the radio", setup: "The lookout is nervous and keeps chatting. Every word goes out over the radio.",
        opts: [
          { id: "a", t: "Keep talking and keep working", s: "You need to know what's happening outside", cost: 0, r: "A radio ham a mile away is listening to every word, and calls the police." },
          { id: "b", t: "Radio silence from now on", s: "Only talk if there's trouble", cost: 0, r: "you work in silence. Nobody has anything to listen to." },
          { id: "c", t: "Switch to a phone line", s: "Run a cable to the roof", cost: 100000, r: "it takes an hour you didn't have." } ],
        truth: "A local amateur radio enthusiast overheard their walkie-talkie chatter and phoned the police, who didn't take him seriously at first." },
      { when: "Sunday: Police at the door", setup: "Police are checking banks all over the area. On Sunday afternoon some officers stop at your vault's door. It's locked and looks untouched.",
        opts: [
          { id: "a", t: "Stay completely still", s: "Wait for them to leave, then finish", cost: 231000, r: "They try the door, see nothing and move on. You get out with the loot, but arrests come weeks later." },
          { id: "b", t: "Make a run for it now", s: "Before they come back", cost: 600000, r: "you drop half of it in the rush." },
          { id: "c", t: "Leave the loot and get out", s: "It's not worth prison", cost: 1250000, r: "you're free and you're broke." } ],
        truth: "Officers checked the vault door, found it locked and moved on. The gang got away, but four men were later convicted, and about £231,000 was recovered." }
    ],
    identify: { options: ["The Baker Street robbery (1971)", "The Great Train Robbery (1963)", "The Hatton Garden heist (2015)", "The Security Express robbery (1983)"],
      clues: ["It happened in 1971, on the same street as a famous fictional detective.", "The gang were overheard on their walkie-talkies."] },
    bonus: { pre: "...they rented an empty leather goods shop called Le", post: ", two doors along from the bank...", answer: "Sac", accept: ["sac"] },
    ending: "In September 1971 a gang tunnelled from Le Sac, a shop on Baker Street in London, into the vault of a Lloyds Bank branch. A radio ham overheard them on their walkie-talkies. Four men were convicted, and only about £231,000 was ever recovered."
  },
  {
    id: "brinksmat1983", codename: "Heavy Metal", brief: "You'll need a bigger van.",
    stake: { label: "The take", start: 26000000, unit: "money", cur: "£", headline: "You walked away with {v}." },
    story: "Your inside man works security at a warehouse near one of London's airports. He says there's about £3 million in cash in the vault. Six of you are going in at dawn on a Saturday.",
    steps: [
      { when: "6:30am: The door", setup: "Your inside man can let you in quietly, but afterwards he'll be the obvious suspect.",
        opts: [
          { id: "a", t: "Have him let you in", s: "No forced entry, no fuss", cost: 0, r: "You're in before most of the staff have finished their tea." },
          { id: "b", t: "Break in without him", s: "Keep him clean", cost: 4000000, r: "the alarm gives the guards time to lock the vault." },
          { id: "c", t: "Hit the delivery on the road instead", s: "Skip the building", cost: 8000000, r: "you get one van, not the vault." } ],
        truth: "A security guard working with the gang let them into the warehouse." },
      { when: "Inside: The surprise", setup: "The vault isn't full of cash. It's full of grey boxes, and the boxes are full of gold bars. About three tonnes of them.",
        opts: [
          { id: "a", t: "Take the gold", s: "All of it", cost: 0, r: "Nearly 7,000 bars go into the van." },
          { id: "b", t: "Stick to the plan", s: "Cash only, gold is trouble", cost: 23000000, r: "you leave over £20 million in gold sitting there." },
          { id: "c", t: "Take half", s: "It's too heavy to move fast", cost: 13000000, r: "half the gold stays behind." } ],
        truth: "Instead of £3 million in cash they found about 6,800 gold bars worth £26 million, and they took the lot." },
      { when: "Days later: The inside man", setup: "Police already think it was an inside job, and they're questioning your man.",
        opts: [
          { id: "a", t: "Trust him to keep quiet", s: "He knows what's at stake", cost: 2000000, r: "He cracks within days and gives them names." },
          { id: "b", t: "Get him out of the country", s: "No witness, no names", cost: 0, r: "the trail goes cold at the airport." },
          { id: "c", t: "Move all the gold tonight", s: "In case he talks", cost: 1000000, r: "a rushed move gets noticed." } ],
        truth: "The guard soon confessed and named two of the robbers, who were arrested within about ten days." },
      { when: "Weeks later: Making it spendable", setup: "Nobody can spend a stamped gold bar. It has to be melted down and sold as clean gold.",
        opts: [
          { id: "a", t: "Melt it and sell it back through a network", s: "Smelt it, mix it, sell it on", cost: 8000000, r: "It works, mostly. But the money trail is long, and detectives start following it." },
          { id: "b", t: "Hide it and wait ten years", s: "Let everyone forget", cost: 6000000, r: "some of it is found, and some is never found by anyone." },
          { id: "c", t: "Sell bars abroad, as they are", s: "Quick and simple", cost: 15000000, r: "a dealer recognises the stamps." } ],
        truth: "The gold was melted down and sold back onto the market through a network of people. That money trail later led police to many of them." },
      { when: "Years later: The fallout", setup: "Courts are freezing assets, and the insurers want their money back.",
        opts: [
          { id: "a", t: "Fight it all in court", s: "Make them prove it", cost: 3000000, r: "Courts and insurers claw back millions more." },
          { id: "b", t: "Hand some back for a deal", s: "Cut your losses", cost: 10000000, r: "the deal costs more than you hoped." },
          { id: "c", t: "Disappear abroad", s: "Take what you can", cost: 1000000, r: "you lose a bit of it on the way out." } ],
        truth: "Over the years courts froze assets and insurers recovered millions. A large part of the gold is still thought never to have been found." }
    ],
    identify: { options: ["The Brink's-Mat robbery (1983)", "The Securitas depot robbery (2006)", "The Hatton Garden heist (2015)", "The Lufthansa heist (1978)"],
      clues: ["It happened near Heathrow Airport in 1983.", "The gang expected cash and found gold."] },
    bonus: { pre: "...the warehouse was Unit", post: " on a trading estate by the airport...", answer: "7", accept: ["7", "seven"] },
    ending: "On 26 November 1983 six men robbed the Brink's-Mat warehouse near Heathrow. They expected about £3 million in cash and found £26 million in gold. Much of it was melted down and sold on, and a large part has never been recovered."
  },
  {
    id: "lufthansa1978", codename: "Cargo", brief: "Quick job. Supposedly.",
    stake: { label: "The take", start: 5875000, unit: "money", cur: "$", headline: "You walked away with {v}." },
    story: "Someone who works at a big New York airport owes a bookie a lot of money. He says the airline's cargo vault holds cash flown in from Europe, and he can tell you exactly how to get to it.",
    steps: [
      { when: "December: The plan", setup: "Your inside man says the cash sits in the cargo vault before it's collected.",
        opts: [
          { id: "a", t: "Hit the cargo building", s: "Go straight for the vault", cost: 0, r: "A quiet building, in the dead of night." },
          { id: "b", t: "Hit the armoured truck instead", s: "After it leaves the airport", cost: 3000000, r: "the guards fight back and the van gets away." },
          { id: "c", t: "Wait for a bigger delivery", s: "Be patient", cost: 1000000, r: "your inside man gets moved to another shift." } ],
        truth: "An airline cargo worker who owed money to a bookmaker passed on everything he knew about the cargo vault." },
      { when: "3am: The vault", setup: "The vault has two doors. Open them in the wrong order and the alarm goes off.",
        opts: [
          { id: "a", t: "Make the supervisor open it", s: "He knows the right order", cost: 0, r: "In you go, with no alarm." },
          { id: "b", t: "Cut through the wall", s: "Don't rely on anyone", cost: 4000000, r: "the alarm goes and you leave with almost nothing." },
          { id: "c", t: "Take what's out on the dock", s: "Forget the vault", cost: 5000000, r: "it's mostly paperwork and luggage." } ],
        truth: "The robbers forced a supervisor to open the vault in the right order, so no alarm went off." },
      { when: "3:30am: The haul", setup: "You expected about $2 million. There's nearly three times that, in cash and jewellery.",
        opts: [
          { id: "a", t: "Take all of it", s: "You won't get another chance", cost: 0, r: "Dozens of heavy cartons go into the van." },
          { id: "b", t: "Stick to the $2 million", s: "Greed gets people caught", cost: 3875000, r: "you leave nearly $4 million on the shelves." },
          { id: "c", t: "Cash only, leave the jewels", s: "Jewels are hard to sell", cost: 875000, r: "the jewellery stays behind." } ],
        truth: "They took about $5 million in cash and $875,000 in jewellery, nearly three times what they'd expected." },
      { when: "4:21am: The van", setup: "The van has to disappear. The plan is to have it crushed at a scrapyard.",
        opts: [
          { id: "a", t: "Leave it to your driver", s: "He knows where to take it", cost: 0, r: "He doesn't take it. He leaves it parked on a street, and police find it two days later." },
          { id: "b", t: "Burn it yourselves tonight", s: "Don't trust anyone with it", cost: 0, r: "it's ashes by sunrise." },
          { id: "c", t: "Hide it in your own garage", s: "Out of sight", cost: 500000, r: "the police search the garage." } ],
        truth: "The man meant to get the van crushed left it parked in Brooklyn instead. Police found it two days later." },
      { when: "The weeks after: The money", setup: "Everyone involved knows too much, and the take is far bigger than anyone was promised.",
        opts: [
          { id: "a", t: "The boss keeps hold of it", s: "Nobody gets their full cut yet", cost: 0, r: "The money disappears, and so, one by one, do people who could talk." },
          { id: "b", t: "Split it up now", s: "Everyone gets paid", cost: 1500000, r: "someone buys a new car and the FBI follows the money." },
          { id: "c", t: "Hide it and do nothing for a year", s: "Let it cool off", cost: 0, r: "the money sits safe, and so does everybody else." } ],
        truth: "None of the money or jewellery was ever recovered. Many of the people linked to the heist were later murdered or disappeared." }
    ],
    identify: { options: ["The Lufthansa heist (1978)", "The Dunbar Armored robbery (1997)", "The Brink's-Mat robbery (1983)", "The Isabella Stewart Gardner Museum theft (1990)"],
      clues: ["It happened at JFK Airport in New York.", "It's part of the story of a famous 1990 gangster film."] },
    bonus: { pre: "...the van should have been crushed, but the driver they called", post: " left it parked in Brooklyn...", answer: "Stacks", accept: ["stacks"] },
    ending: "On 11 December 1978 robbers took about $5.875 million in cash and jewellery from the Lufthansa cargo building at JFK Airport in New York. None of it was ever recovered, and many of those linked to it were killed."
  }
];
window.YC_CASES.push(
  {
    id: "knightsbridge1987", codename: "Closed for Business", brief: "Posh part of town. Mind your manners.",
    stake: { label: "Clean getaway", start: 100, unit: "%", headline: "Your chance of a clean getaway ended at {v}%." },
    story: "Under one of London's wealthiest streets is a private vault full of safe-deposit boxes. The man who runs the place is deep in debt, and he's open to an offer.",
    steps: [
      { when: "Planning: The inside man", setup: "The managing director of the vault owes a lot of money and wants out of his debts.",
        opts: [
          { id: "a", t: "Bring him in", s: "He knows the routines and the guards", cost: 0, r: "He tells you everything about the place." },
          { id: "b", t: "Do it without him", s: "Insiders talk", cost: 30, r: "you don't know which boxes are worth opening." },
          { id: "c", t: "Pay him to look the other way only", s: "Keep him at arm's length", cost: 10, r: "he gets nervous and tells a friend." } ],
        truth: "The vault's managing director, who was heavily in debt, was in on the plan." },
      { when: "Sunday: Getting in", setup: "The vault is open to customers. Anyone can ask to rent a box.",
        opts: [
          { id: "a", t: "Walk in and ask to rent a box", s: "Get shown straight into the vault", cost: 0, r: "Staff show you down to the vault like any other customer." },
          { id: "b", t: "Break in at night", s: "No staff around", cost: 40, r: "the night alarms are the best part of the building." },
          { id: "c", t: "Tunnel in", s: "From a building nearby", cost: 30, r: "months of digging under a busy street gets noticed." } ],
        truth: "Two men walked in and asked to rent a safe-deposit box, and were shown down into the vault." },
      { when: "Inside: The front door", setup: "Customers will keep arriving while you're busy downstairs.",
        opts: [
          { id: "a", t: "Hang a 'temporarily closed' sign on the door", s: "Let your own people in, nobody else", cost: 0, r: "The street sees a closed sign. Your crew walk straight in." },
          { id: "b", t: "Leave it open", s: "A closed sign looks suspicious", cost: 20, r: "a customer walks in on you." },
          { id: "c", t: "Lock it and say nothing", s: "Quiet is best", cost: 10, r: "an angry customer calls the police about the locked door." } ],
        truth: "The gang hung a sign on the street door saying the centre was temporarily closed, and let in more of their crew." },
      { when: "Downstairs: The boxes", setup: "You're breaking open box after box. It's hard, sharp, fast work.",
        opts: [
          { id: "a", t: "Work fast, no gloves", s: "Speed matters more than care", cost: 70, r: "You cut your hand and leave a bloody fingerprint behind." },
          { id: "b", t: "Slow down and wear gloves", s: "Leave nothing", cost: 10, r: "you open fewer boxes, but you leave no trace." },
          { id: "c", t: "Only the biggest boxes", s: "Fewer boxes, less mess", cost: 15, r: "the small boxes held the diamonds." } ],
        truth: "They opened many boxes and left with a hoard estimated at £60 million. But the ringleader left a bloody fingerprint that police traced to him." },
      { when: "Afterwards: Lying low", setup: "Police have a print and are hunting for you.",
        opts: [
          { id: "a", t: "Leave the country for a while", s: "Then think about coming back", cost: 30, r: "You flee, but you can't stay away from your old life, and police catch up with you." },
          { id: "b", t: "Disappear for good", s: "New name, never come back", cost: 5, r: "it's lonely, but they never find you." },
          { id: "c", t: "Stay in London and act normal", s: "They'll never match the print", cost: 30, r: "they match the print." } ],
        truth: "The ringleader fled abroad for a time but was eventually arrested. He, the managing director and others were convicted." }
    ],
    identify: { options: ["The Knightsbridge Safe Deposit Centre robbery (1987)", "The Hatton Garden heist (2015)", "The Baker Street robbery (1971)", "The Graff Diamonds robbery (2009)"],
      clues: ["It happened in London in July 1987.", "A bloody fingerprint gave the ringleader away."] },
    bonus: { pre: "...the ringleader, Valerio", post: ", fled abroad after the job...", answer: "Viccei", accept: ["viccei"] },
    ending: "On 12 July 1987 a gang led by Valerio Viccei robbed the Knightsbridge Safe Deposit Centre in London of a hoard estimated at £60 million. A bloody fingerprint led police to him, and he and the centre's managing director were convicted."
  },
  {
    id: "bancorio2006", codename: "Only Money", brief: "Bring a rubber dinghy. Seriously.",
    stake: { label: "The take", start: 20000000, unit: "money", cur: "$", headline: "You walked away with {v}." },
    story: "You want to rob a bank in a wealthy suburb, with nobody getting hurt. You've got toy guns, a year of digging behind you and a very unusual way out.",
    steps: [
      { when: "The year before: The tunnel", setup: "You need a way out that the police won't be watching.",
        opts: [
          { id: "a", t: "Tunnel from the vault into the storm drains", s: "Your way out, not your way in", cost: 0, r: "An 18-metre tunnel from the vault down to the drains." },
          { id: "b", t: "Tunnel in from a nearby house", s: "The classic way", cost: 4000000, r: "the neighbours hear the digging." },
          { id: "c", t: "No tunnel, just a fast car", s: "Keep it simple", cost: 8000000, r: "the police block the street in minutes." } ],
        truth: "The gang dug an 18-metre tunnel from the bank's vault into the storm-drain system, to use as their escape route." },
      { when: "Friday midday: Going in", setup: "You go in through the front door. The police will soon surround the building.",
        opts: [
          { id: "a", t: "Keep the police talking at the front", s: "Drag out the stand-off while the boxes get emptied", cost: 0, r: "The negotiators settle in. You've bought hours." },
          { id: "b", t: "Get in and out before they arrive", s: "Ten minutes, tops", cost: 12000000, r: "you leave with one bag." },
          { id: "c", t: "Go in at night instead", s: "No people at all", cost: 6000000, r: "the vault is time-locked overnight." } ],
        truth: "The robbers kept police negotiating at the front of the bank for hours. The 23 hostages inside, held with replica guns, were unharmed." },
      { when: "Downstairs: The vault", setup: "There are 400-odd safe-deposit boxes in the vault.",
        opts: [
          { id: "a", t: "Open as many as you can", s: "You've got hours", cost: 0, r: "You get through 147 boxes." },
          { id: "b", t: "Only the big ones", s: "Save time", cost: 5000000, r: "you skip boxes full of cash." },
          { id: "c", t: "Grab what's easy and go", s: "Don't get greedy", cost: 9000000, r: "most of it stays behind." } ],
        truth: "They emptied 147 safe-deposit boxes." },
      { when: "Afternoon: The escape", setup: "The drains are shallow, and you need to move a lot of weight fast.",
        opts: [
          { id: "a", t: "Dam the drain and use inflatable boats", s: "Raise the water, float out", cost: 0, r: "Quiet boats, carrying you and the loot down the drain." },
          { id: "b", t: "Carry it all on foot", s: "No gadgets", cost: 7000000, r: "you can't carry half of it." },
          { id: "c", t: "Wait for dark", s: "Leave when it's quiet", cost: 6000000, r: "the police storm the bank first." } ],
        truth: "They built a small dam to raise the water in the drain and escaped in inflatable boats. When police stormed the bank hours later, the robbers were long gone." },
      { when: "The note: Signing off", setup: "When the police finally get in, they'll find the bank empty.",
        opts: [
          { id: "a", t: "Leave a cheeky note", s: "No guns, no grudges", cost: 3000000, r: "The note makes you famous. It also makes everyone want to catch you, and they do." },
          { id: "b", t: "Leave nothing at all", s: "Pure mystery", cost: 2000000, r: "no headlines, slightly less heat." },
          { id: "c", t: "Leave a false trail", s: "Point them somewhere else", cost: 1000000, r: "it buys you weeks." } ],
        truth: "The gang left a note saying it was 'only money, not love'. All five were later convicted, but most of the money was never found." }
    ],
    identify: { options: ["The Banco Río robbery, Acassuso (2006)", "The Banco Central burglary, Fortaleza (2005)", "The Baker Street robbery (1971)", "The Knightsbridge vault robbery (1987)"],
      clues: ["It happened near Buenos Aires in January 2006.", "The robbers escaped through the drains in boats."] },
    bonus: { pre: "...the note in the vault ended: 'es sólo", post: " y no amores'...", answer: "plata", accept: ["plata"] },
    ending: "On 13 January 2006 a gang robbed the Banco Río in Acassuso, near Buenos Aires, of nearly US$20 million and escaped through the storm drains in inflatable boats. All five were later convicted, but most of the money has never been found."
  },
  {
    id: "dunbar1997", codename: "Safety First", brief: "He was the safety inspector. You couldn't make it up.",
    stake: { label: "The take", start: 18900000, unit: "money", cur: "$", headline: "You walked away with {v}." },
    story: "You work as a safety inspector for a company that stores armoured-truck cash. You've photographed every inch of its Los Angeles depot.",
    steps: [
      { when: "Planning: The cameras", setup: "You know where every camera points and when the guards take breaks.",
        opts: [
          { id: "a", t: "Plan a route the cameras can't see", s: "Timed to the second", cost: 0, r: "You map a path the cameras miss." },
          { id: "b", t: "Wear masks and ignore the cameras", s: "They'll only see masks", cost: 4000000, r: "the cameras catch your build, your walk and your car." },
          { id: "c", t: "Cut the power", s: "Black out the building", cost: 6000000, r: "a power cut is an alarm all of its own." } ],
        truth: "The mastermind used what he'd learned on the job to plan a way through the depot that avoided the cameras." },
      { when: "The day before: Fired", setup: "Your bosses fire you. You're meant to hand in your keys tomorrow.",
        opts: [
          { id: "a", t: "Do it tonight", s: "Now or never", cost: 0, r: "The keys still work tonight." },
          { id: "b", t: "Call it off", s: "You'll be the first suspect", cost: 18900000, r: "you walk away with nothing." },
          { id: "c", t: "Copy the keys and wait a month", s: "Let things cool off", cost: 9000000, r: "they change the locks." } ],
        truth: "He was fired the day before the robbery, and carried it out that night." },
      { when: "Night: Inside", setup: "You're in with your keys. The vault area is full of cash.",
        opts: [
          { id: "a", t: "Load a rental truck", s: "Back it up and fill it", cost: 0, r: "The truck takes the lot." },
          { id: "b", t: "Use your own cars", s: "No paper trail", cost: 7000000, r: "you can't fit half of it." },
          { id: "c", t: "Grab one cart and go", s: "In and out in five minutes", cost: 12000000, r: "most of it stays." } ],
        truth: "The gang loaded about $18.9 million into a rented truck." },
      { when: "On the way out: The tapes", setup: "There's still recording equipment in the building.",
        opts: [
          { id: "a", t: "Take the recordings with you", s: "Leave no footage", cost: 0, r: "No tapes, no pictures." },
          { id: "b", t: "Leave them", s: "You avoided the cameras anyway", cost: 3000000, r: "one camera caught a face." },
          { id: "c", t: "Smash the cameras", s: "Quick and messy", cost: 1000000, r: "it tells them it's an inside job." } ],
        truth: "The robbers took the recording devices from the security system before leaving." },
      { when: "Months later: Spending it", setup: "You've all promised to sit on the money. Everyone's itching to spend it.",
        opts: [
          { id: "a", t: "Wait six months, then launder it", s: "Through property and businesses", cost: 5000000, r: "It works for a while. Then one of you is caught with a stack of banded cash, and it unravels." },
          { id: "b", t: "Wait ten years", s: "Touch nothing", cost: 1000000, r: "boring, but nobody gets caught spending." },
          { id: "c", t: "Spend it now", s: "Life's short", cost: 10000000, r: "new cars and gold chains get noticed fast." } ],
        truth: "The gang waited months before laundering the money, much of it through property. They were eventually caught, but only about $5 million was ever recovered." }
    ],
    identify: { options: ["The Dunbar Armored robbery, Los Angeles (1997)", "The Loomis Fargo robbery (1997)", "The Lufthansa heist (1978)", "The Great Brink's Robbery (1950)"],
      clues: ["It happened in Los Angeles in 1997.", "The mastermind was a former safety inspector."] },
    bonus: { pre: "...they loaded the cash into a rented", post: " truck...", answer: "U-Haul", accept: ["u haul", "uhaul"] },
    ending: "On 12 September 1997 a gang led by former safety inspector Allen Pace robbed the Dunbar Armored depot in Los Angeles of $18.9 million. They were caught, but only about $5 million was recovered."
  },
  {
    id: "brinks1950", codename: "Six Years", brief: "This one's all about patience. Have you got any?",
    stake: { label: "The take", start: 2775000, unit: "money", cur: "$", headline: "You walked away with {v}." },
    story: "There's a security company in Boston whose vault holds millions in cash and cheques. Your crew of eleven has been watching it for a very long time.",
    steps: [
      { when: "Months before: The alarm plans", setup: "You need to know how the alarms work, but you can't let anyone know you've seen the plans.",
        opts: [
          { id: "a", t: "Borrow the plans and put them back", s: "Copy them overnight", cost: 0, r: "Nobody ever notices they were gone." },
          { id: "b", t: "Steal them and keep them", s: "Simpler", cost: 600000, r: "the missing plans put the whole company on alert." },
          { id: "c", t: "Guess", s: "You've watched it for months", cost: 400000, r: "one alarm you didn't know about goes off." } ],
        truth: "The gang took the plans for the depot's alarm system and returned them before anyone noticed." },
      { when: "The night: Getting in", setup: "There are several locked doors between the street and the vault room.",
        opts: [
          { id: "a", t: "Use copies of the keys", s: "Made from locks you took and returned", cost: 0, r: "Door after door just opens." },
          { id: "b", t: "Force the doors", s: "Crowbars", cost: 800000, r: "the noise brings staff running." },
          { id: "c", t: "Climb in through a window", s: "Upstairs is less guarded", cost: 300000, r: "it takes too long." } ],
        truth: "The robbers had secretly copied keys and got through the doors without forcing them." },
      { when: "Inside: Masks and coats", setup: "There are staff counting money in the vault room.",
        opts: [
          { id: "a", t: "Everyone in identical disguises", s: "Same coats, same masks", cost: 0, r: "Witnesses can't tell any of you apart." },
          { id: "b", t: "Just pull your hats down", s: "Masks look suspicious in the street", cost: 500000, r: "a worker recognises a face." },
          { id: "c", t: "Wait for the room to empty", s: "No witnesses at all", cost: 400000, r: "the money gets locked away first." } ],
        truth: "The gang wore matching coats and masks, so witnesses couldn't tell them apart. They were out within about 30 minutes." },
      { when: "Afterwards: The pact", setup: "The law says you can only be charged for six years. After that, you're free.",
        opts: [
          { id: "a", t: "Agree to stay clean and sit on it for six years", s: "Nobody spends, nobody slips up", cost: 0, r: "Everyone swears to it." },
          { id: "b", t: "Split it and scatter", s: "Every man for himself", cost: 700000, r: "someone spends big within a month." },
          { id: "c", t: "Spend a little now", s: "Small amounts won't be noticed", cost: 300000, r: "small amounts add up." } ],
        truth: "The gang agreed to lie low and not touch the money until the six-year time limit on charges ran out." },
      { when: "Years later: The weak link", setup: "One of the crew is in prison for something else. He left his share with the others and thinks he's being cheated.",
        opts: [
          { id: "a", t: "Keep holding his share", s: "He'll get it when he's out", cost: 58000, r: "He's sure he's been cheated. Days before the deadline, he tells the FBI everything." },
          { id: "b", t: "Pay him his share now", s: "Keep him sweet", cost: 0, r: "he stays quiet, and the deadline passes." },
          { id: "c", t: "Cut him out completely", s: "He's in prison anyway", cost: 58000, r: "he goes straight to the FBI." } ],
        truth: "One gang member, angry about his share, confessed days before the time limit ran out. Eight men were convicted, but less than $60,000 was ever recovered." }
    ],
    identify: { options: ["The Great Brink's Robbery, Boston (1950)", "The Plymouth Mail robbery (1962)", "The Lufthansa heist (1978)", "The Dunbar Armored robbery (1997)"],
      clues: ["It happened in Boston in January 1950.", "The gang were caught just days before the time limit ran out."] },
    bonus: { pre: "...the man who finally talked was Joseph 'Specs'", post: "...", answer: "O'Keefe", accept: ["okeefe", "o keefe"] },
    ending: "On 17 January 1950 eleven men robbed the Brink's building in Boston of more than $2.7 million in cash and cheques. Specs O'Keefe confessed days before the time limit expired, but less than $60,000 was ever recovered."
  },
  {
    id: "dome2000", codename: "Bulldozer", brief: "Big plan. Very big plan. Very big digger.",
    stake: { label: "The take", start: 350000000, unit: "money", cur: "£", headline: "You walked away with {v}." },
    story: "There's a diamond exhibition inside a huge new tent-like building by the River Thames. The centrepiece is one of the most perfect diamonds in the world.",
    steps: [
      { when: "Summer: Scouting", setup: "You need to know the layout of the display and the vault around it.",
        opts: [
          { id: "a", t: "Visit again and again", s: "Study it like a tourist", cost: 0, r: "You get to know every inch of the room." },
          { id: "b", t: "Get a job there", s: "Cleaning or security", cost: 0, r: "you get an inside view." },
          { id: "c", t: "Just use photos online", s: "Don't show your face", cost: 0, r: "you miss the details that matter." } ],
        truth: "One gang member visited the exhibition repeatedly. Police were already watching him." },
      { when: "The plan: Getting in", setup: "The building's walls aren't built to stop anything heavy.",
        opts: [
          { id: "a", t: "Ram the wall with a digger", s: "Straight through", cost: 0, r: "The digger crashes through the side of the building." },
          { id: "b", t: "Go in disguised as staff", s: "Quieter", cost: 0, r: "the vault still needs breaking." },
          { id: "c", t: "Hide inside overnight", s: "Wait for it to close", cost: 0, r: "night security is the tightest of all." } ],
        truth: "The gang drove a digger through the wall of the building in the morning." },
      { when: "The plan: The getaway", setup: "London traffic will stop any car in minutes.",
        opts: [
          { id: "a", t: "A speedboat on the Thames", s: "The river's right outside", cost: 0, r: "The boat is waiting at the river's edge." },
          { id: "b", t: "Motorbikes", s: "Through the traffic", cost: 0, r: "they're easy to follow from a helicopter." },
          { id: "c", t: "A van with a false floor", s: "Blend into traffic", cost: 0, r: "the roads are already blocked." } ],
        truth: "A speedboat was waiting on the Thames to take them away." },
      { when: "The day before: The tide", setup: "You're ready to go, but the tide is wrong for the boat.",
        opts: [
          { id: "a", t: "Wait until tomorrow", s: "The tide will be right", cost: 0, r: "One more day." },
          { id: "b", t: "Go anyway", s: "Risk the shallow water", cost: 0, r: "the boat grounds on the mud." },
          { id: "c", t: "Go by road this time", s: "Forget the boat", cost: 0, r: "you've thrown away the plan." } ],
        truth: "The gang called off their first attempt because of the tide and came back the next day." },
      { when: "The morning: Smoke and glass", setup: "You're inside the vault, smashing at the glass around the big diamond.",
        opts: [
          { id: "a", t: "Keep smashing", s: "Seconds to go", cost: 350000000, r: "The diamonds are fakes. More than a hundred armed police were hiding in the building, waiting for you." },
          { id: "b", t: "Grab what's easy and run", s: "Something's off", cost: 350000000, r: "everything in there is fake, and so is the crowd." },
          { id: "c", t: "Abort and run for the boat", s: "It feels wrong", cost: 350000000, r: "the boat's surrounded too." } ],
        truth: "Police had been tipped off. The real diamonds had been swapped for fakes, and armed officers were hiding inside. The gang was caught in the act." }
    ],
    identify: { options: ["The Millennium Dome raid (2000)", "The Hatton Garden heist (2015)", "The Graff Diamonds robbery (2009)", "The Brink's-Mat robbery (1983)"],
      clues: ["It happened in London in November 2000.", "The target was a famous 203-carat diamond."] },
    bonus: { pre: "...they smashed in with a", post: " digger...", answer: "JCB", accept: ["jcb"] },
    ending: "On 7 November 2000 a gang rammed a digger into the Millennium Dome in London to steal diamonds worth about £350 million and escape by speedboat. Police had been tipped off, the gems had been swapped for fakes, and the gang were caught."
  },
  {
    id: "carlton2013", codename: "To Catch a Thief", brief: "One man. One bag. One minute. Simple.",
    stake: { label: "The take", start: 103000000, unit: "money", cur: "€", headline: "You walked away with {v}." },
    story: "A famous seafront hotel on the French Riviera is hosting a jewellery exhibition for a billionaire's diamond house. It's lunchtime in July.",
    steps: [
      { when: "Planning: The crew", setup: "Most jobs like this need a team.",
        opts: [
          { id: "a", t: "Go alone", s: "Nobody to talk, nobody to share with", cost: 0, r: "Just you, a bag and a cap." },
          { id: "b", t: "Bring a team of four", s: "Lookouts and a driver", cost: 20000000, r: "four people means four ways to get caught." },
          { id: "c", t: "Bring one driver", s: "Just in case", cost: 10000000, r: "the driver gets bored and talks." } ],
        truth: "The robbery was carried out by a single masked man." },
      { when: "Planning: The timing", setup: "The exhibition is quiet in the middle of the day, when the beach is full.",
        opts: [
          { id: "a", t: "Lunchtime", s: "Broad daylight, fewest people", cost: 0, r: "The room is almost empty." },
          { id: "b", t: "At night", s: "Darkness helps", cost: 30000000, r: "the jewels are locked away at night." },
          { id: "c", t: "Opening night", s: "In the crowd", cost: 25000000, r: "it's packed with security." } ],
        truth: "He struck around noon." },
      { when: "Planning: The security", setup: "The exhibition has been kept quiet. The local police haven't even been told it's happening.",
        opts: [
          { id: "a", t: "Use it", s: "No police on standby", cost: 0, r: "The only security is in the room." },
          { id: "b", t: "Assume there's lots of hidden security", s: "Plan for the worst", cost: 15000000, r: "you plan for an army and miss the window." },
          { id: "c", t: "Wait until it's announced", s: "Then you'll know", cost: 20000000, r: "announcing it brings the police." } ],
        truth: "Police in Cannes hadn't been told the exhibition was taking place." },
      { when: "Inside: The display", setup: "There are rings, earrings and watches covered in diamonds.",
        opts: [
          { id: "a", t: "Fill one bag and leave", s: "Under a minute", cost: 0, r: "One bag, stuffed full." },
          { id: "b", t: "Take every last piece", s: "There's time", cost: 20000000, r: "you're still filling bags when help arrives." },
          { id: "c", t: "Only the biggest stones", s: "Quality over quantity", cost: 10000000, r: "you leave the watches behind." } ],
        truth: "He filled a bag with gems and watches and walked out in moments. Nobody was hurt." },
      { when: "Afterwards: The getaway", setup: "You've got a bag of famous jewels on a busy seafront.",
        opts: [
          { id: "a", t: "Walk out and vanish", s: "Into the summer crowds", cost: 0, r: "You simply disappear." },
          { id: "b", t: "Sell some quickly", s: "Cash in before it gets hot", cost: 40000000, r: "a dealer recognises the stones." },
          { id: "c", t: "Drive along the coast", s: "Get out of the country", cost: 15000000, r: "every border crossing is watching." } ],
        truth: "He got away. The jewels, ultimately valued at about €103 million, have never been found." }
    ],
    identify: { options: ["The Carlton Hotel jewel robbery, Cannes (2013)", "The Harry Winston robbery, Paris (2008)", "The Graff Diamonds robbery (2009)", "The Antwerp Diamond Centre heist (2003)"],
      clues: ["It happened on the French Riviera in July 2013.", "The hotel appeared in a 1955 Hitchcock film."] },
    bonus: { pre: "...the hotel starred in Hitchcock's 'To Catch a", post: "'...", answer: "Thief", accept: ["thief"] },
    ending: "On 28 July 2013 a lone masked man stole jewels later valued at about €103 million from an exhibition at the Carlton Hotel in Cannes. They have never been recovered."
  },
  {
    id: "dresden2019", codename: "Blackout", brief: "Lights out. Literally.",
    stake: { label: "Clean getaway", start: 100, unit: "%", headline: "Your chance of a clean getaway ended at {v}%." },
    story: "In a royal palace in Germany there's a treasure room full of 18th-century jewels. Over 4,000 diamonds sit behind glass, and the room has a barred window.",
    steps: [
      { when: "Days before: The window", setup: "Iron bars cover the window you want to use.",
        opts: [
          { id: "a", t: "Cut the bars early and put them back", s: "Stick them in place so nobody notices", cost: 0, r: "The bars look fine from outside." },
          { id: "b", t: "Cut them on the night", s: "Less risk of discovery", cost: 30, r: "the cutting takes far too long on the night." },
          { id: "c", t: "Go in through the door", s: "No cutting at all", cost: 40, r: "the door is the most alarmed part of the building." } ],
        truth: "The gang cut through the window bars days beforehand and put them back in place so the damage wasn't noticed." },
      { when: "4am: The lights", setup: "The street outside is lit, and the alarms run on mains power.",
        opts: [
          { id: "a", t: "Set fire to a power box nearby", s: "Black out the street", cost: 0, r: "The streetlights go out. The cameras keep running, though." },
          { id: "b", t: "Work by torchlight", s: "Don't draw attention", cost: 20, r: "a passing car sees you on the wall." },
          { id: "c", t: "Wait for a cloudy night", s: "Natural cover", cost: 10, r: "you wait for weeks." } ],
        truth: "A small fire was started in a power distribution box nearby, plunging the area into darkness. The security cameras kept working." },
      { when: "Inside: The glass", setup: "The jewels are in a reinforced glass case.",
        opts: [
          { id: "a", t: "Smash it with an axe", s: "Brute force", cost: 0, r: "A few blows and you're through." },
          { id: "b", t: "Cut it carefully", s: "Quieter", cost: 20, r: "the glass is too thick to cut in time." },
          { id: "c", t: "Lift the whole case", s: "Take it with you", cost: 30, r: "it's bolted to the floor." } ],
        truth: "They smashed the display case with an axe." },
      { when: "Minutes later: The haul", setup: "Some pieces are sewn into the case and won't come free.",
        opts: [
          { id: "a", t: "Grab what comes loose and go", s: "In and out in minutes", cost: 0, r: "21 pieces, and you're gone." },
          { id: "b", t: "Cut the rest free", s: "Leave nothing", cost: 25, r: "the police arrive while you're cutting." },
          { id: "c", t: "Only the biggest diamond", s: "One perfect prize", cost: 10, r: "you leave the real fortune behind." } ],
        truth: "They grabbed 21 pieces set with more than 4,300 diamonds and escaped in minutes, back out through the window." },
      { when: "Afterwards: The car", setup: "The getaway car has been seen.",
        opts: [
          { id: "a", t: "Burn it in a car park", s: "Destroy the evidence", cost: 90, r: "It doesn't help. Police go through hours of camera footage and identify you." },
          { id: "b", t: "Leave it somewhere ordinary", s: "Just another car", cost: 60, r: "it's found with prints inside." },
          { id: "c", t: "Keep driving abroad", s: "Get far away", cost: 50, r: "every border has your description." } ],
        truth: "Police identified the gang from camera footage. Members of a Berlin crime family were convicted, and most of the jewels were returned as part of a plea deal." }
    ],
    identify: { options: ["The Dresden Green Vault burglary (2019)", "The Big Maple Leaf coin theft, Berlin (2017)", "The Antwerp Diamond Centre heist (2003)", "The Isabella Stewart Gardner Museum theft (1990)"],
      clues: ["It happened in a German royal palace in November 2019.", "The thieves blacked out the street with a fire."] },
    bonus: { pre: "...the most famous stone taken was the Dresden", post: " Diamond...", answer: "White", accept: ["white"] },
    ending: "On 25 November 2019 thieves broke into the Green Vault in Dresden and stole 21 pieces set with more than 4,300 diamonds. Members of a Berlin crime family were convicted, and most of the jewels were returned."
  },
  {
    id: "monalisa1911", codename: "The Handyman", brief: "Famous painting. Well, it is now.",
    stake: { label: "Clean getaway", start: 100, unit: "%", headline: "Your chance of a clean getaway ended at {v}%." },
    story: "You've done odd jobs at a huge art museum in Paris, including building the glass cases that protect its paintings. You know the place inside out.",
    steps: [
      { when: "Sunday night: Hiding", setup: "The museum is closed to visitors on Mondays, when workers move around freely.",
        opts: [
          { id: "a", t: "Hide in a store cupboard overnight", s: "Come out on Monday morning", cost: 0, r: "You spend the night among the art supplies." },
          { id: "b", t: "Break in at night", s: "Empty building", cost: 40, r: "the night guards walk right past the room." },
          { id: "c", t: "Take it during visiting hours", s: "In the crowd", cost: 60, r: "a hundred people see you." } ],
        truth: "The thief hid in a storage cupboard overnight and came out on Monday morning, when the museum was closed to visitors." },
      { when: "Monday morning: Blending in", setup: "Every worker in the museum wears the same white smock.",
        opts: [
          { id: "a", t: "Wear a white smock like everyone else", s: "Nobody looks twice at a worker", cost: 0, r: "You're just another workman." },
          { id: "b", t: "Wear your own clothes", s: "Smocks are for staff", cost: 30, r: "a guard asks who you are." },
          { id: "c", t: "Dress as a guard", s: "Even more authority", cost: 20, r: "the real guards know each other." } ],
        truth: "He wore one of the white smocks that the museum's workers wore." },
      { when: "In the gallery: The painting", setup: "The painting is in a heavy frame and glass case, which you helped install.",
        opts: [
          { id: "a", t: "Take it out of the frame", s: "Leave the heavy case behind", cost: 0, r: "Just the painting, on its wooden panel." },
          { id: "b", t: "Carry the whole thing", s: "Frame and all", cost: 40, r: "it's far too heavy to carry quietly." },
          { id: "c", t: "Cut the painting free", s: "Fastest way", cost: 20, r: "you damage it badly." } ],
        truth: "He took the painting off the wall and out of its frame and glass case." },
      { when: "Leaving: The door", setup: "You've got the painting wrapped up under your arm.",
        opts: [
          { id: "a", t: "Wrap it in your smock and walk out", s: "Through the workers' door", cost: 0, r: "You stroll out into a Paris heatwave." },
          { id: "b", t: "Hide it and come back later", s: "Inside the building", cost: 30, r: "the search starts the next day." },
          { id: "c", t: "Pass it out of a window", s: "To a friend outside", cost: 20, r: "someone sees the handover." } ],
        truth: "He wrapped the painting in his smock and walked out. Police later questioned him, but accepted his alibi." },
      { when: "Two years later: Selling it", setup: "You've kept it in a trunk with a false bottom for over two years. Now you want to take it to Italy.",
        opts: [
          { id: "a", t: "Offer it to an art dealer in Florence", s: "Take it 'home' to Italy", cost: 100, r: "The dealer checks it, says thank you, and calls the police." },
          { id: "b", t: "Keep it forever", s: "Never sell", cost: 10, r: "you die with the world's most famous secret." },
          { id: "c", t: "Leave it somewhere to be found", s: "Walk away clean", cost: 0, r: "it turns up, and nobody ever knows who took it." } ],
        truth: "After 28 months he took the painting to Florence and offered it to an art dealer, who called the police. It went back to Paris, now the most famous painting in the world." }
    ],
    identify: { options: ["The theft of the Mona Lisa (1911)", "The Isabella Stewart Gardner Museum theft (1990)", "The Musée d'Art Moderne theft, Paris (2010)", "The theft of The Scream (1994)"],
      clues: ["It happened in Paris in August 1911.", "The thief had built the painting's protective case."] },
    bonus: { pre: "...when he wrote to the dealer, he signed himself", post: "...", answer: "Leonardo", accept: ["leonardo"] },
    ending: "On 21 August 1911 Vincenzo Peruggia stole the Mona Lisa from the Louvre. He kept it for more than two years before trying to sell it to a dealer in Florence, who called the police. The theft made it the most famous painting in the world."
  },
  {
    id: "gardner1990", codename: "Police Call", brief: "Knock knock. It's the police. Allegedly.",
    stake: { label: "The take", start: 500000000, unit: "money", cur: "$", headline: "You walked away with {v}." },
    story: "There's a small private art museum in Boston full of masterpieces, guarded overnight by two young men. It's the night of a big city holiday.",
    steps: [
      { when: "1:24am: The door", setup: "The night guards aren't supposed to let anyone in.",
        opts: [
          { id: "a", t: "Turn up dressed as police officers", s: "Say you're responding to a disturbance", cost: 0, r: "The guard buzzes you straight in." },
          { id: "b", t: "Break in through a window", s: "No conversation", cost: 200000000, r: "the window alarms go straight to the police." },
          { id: "c", t: "Hide inside during visiting hours", s: "Wait until it shuts", cost: 150000000, r: "the evening sweep finds you." } ],
        truth: "Two men dressed as police officers were let in by a guard who believed they were answering a call about a disturbance." },
      { when: "1:30am: The guards", setup: "Both guards are now with you. One of them could hit an alarm button.",
        opts: [
          { id: "a", t: "Lead them well away from the alarm desk", s: "Keep them far from the panic button", cost: 0, r: "The guards are nowhere near the alarm." },
          { id: "b", t: "Let them watch the desk", s: "They think you're police", cost: 300000000, r: "one of them gets suspicious and presses the alarm." },
          { id: "c", t: "Send them home", s: "Tell them you'll take over", cost: 250000000, r: "they call their boss on the way out." } ],
        truth: "The fake officers told the guards they were under arrest, restrained them and left them in the basement." },
      { when: "The next hour: The art", setup: "There are hundreds of priceless works. You can't carry them all.",
        opts: [
          { id: "a", t: "Take 13 pieces, some cut from their frames", s: "Rembrandts, a Vermeer, Degas sketches", cost: 0, r: "Thirteen works, out of their frames and into the car." },
          { id: "b", t: "Only the single most valuable painting", s: "Less to carry", cost: 400000000, r: "you leave nearly everything behind." },
          { id: "c", t: "Take everything you can lift", s: "Fill the car", cost: 100000000, r: "you're still loading when the shift changes." } ],
        truth: "Over about 81 minutes, they took 13 works, including paintings by Rembrandt and Vermeer, some cut from their frames." },
      { when: "2:40am: The evidence", setup: "There's a security camera system recording on tape.",
        opts: [
          { id: "a", t: "Take the tapes with you", s: "No footage", cost: 0, r: "The recordings leave with you." },
          { id: "b", t: "Leave them", s: "You wore uniforms", cost: 100000000, r: "your faces are on tape." },
          { id: "c", t: "Wipe them", s: "Quicker", cost: 50000000, r: "you miss one." } ],
        truth: "Before leaving, they removed the recording tapes from the security system." },
      { when: "Years later: The paintings", setup: "Some of the most famous paintings in the world are impossible to sell.",
        opts: [
          { id: "a", t: "Keep them hidden", s: "Say nothing, ever", cost: 0, r: "Decades pass, and the frames stay empty." },
          { id: "b", t: "Try to sell one", s: "To a private collector", cost: 300000000, r: "the buyer is an undercover agent." },
          { id: "c", t: "Claim the reward", s: "Ten million dollars, no questions", cost: 490000000, r: "the reward is the only money you ever see." } ],
        truth: "The case has never been solved, and none of the 13 works has been recovered. The museum still displays the empty frames." }
    ],
    identify: { options: ["The Isabella Stewart Gardner Museum theft, Boston (1990)", "The theft of the Mona Lisa (1911)", "The Musée d'Art Moderne theft, Paris (2010)", "The Dresden Green Vault burglary (2019)"],
      clues: ["It happened in Boston in March 1990.", "The thieves were dressed as police officers."] },
    bonus: { pre: "...the most valuable painting taken was Vermeer's 'The", post: "'...", answer: "Concert", accept: ["concert"] },
    ending: "On 18 March 1990 two men dressed as police officers stole 13 works of art worth an estimated $500 million from the Isabella Stewart Gardner Museum in Boston. The case is unsolved and nothing has been recovered."
  },
  {
    id: "julesrimet1966", codename: "Silverware", brief: "Small job. National embarrassment.",
    stake: { label: "The take", start: 15000, unit: "money", cur: "£", headline: "You walked away with {v}." },
    story: "The most famous trophy in football is on display at a stamp exhibition in a London hall, four months before the tournament it's meant to be handed out at.",
    steps: [
      { when: "Sunday: The guards", setup: "The building hosts a church service on Sundays, and the security isn't there around the clock.",
        opts: [
          { id: "a", t: "Wait until the guards are away", s: "When nobody's watching the cabinet", cost: 0, r: "For a few minutes, nobody is watching the cup." },
          { id: "b", t: "Go in at night", s: "Empty hall", cost: 5000, r: "the building is locked tight." },
          { id: "c", t: "Grab it during the busy opening", s: "Lost in the crowd", cost: 10000, r: "too many eyes." } ],
        truth: "The trophy was taken from its glass cabinet on a Sunday afternoon while it wasn't being watched." },
      { when: "Minutes later: Getting out", setup: "It's small enough to carry.",
        opts: [
          { id: "a", t: "Tuck it under your coat and walk out", s: "Calm and casual", cost: 0, r: "You walk out into the London streets." },
          { id: "b", t: "Hide it in the building", s: "Collect it later", cost: 5000, r: "the search finds it in an hour." },
          { id: "c", t: "Run", s: "Get away fast", cost: 3000, r: "running people get noticed." } ],
        truth: "The thief walked out with it hidden on him." },
      { when: "Days later: Making money", setup: "You can't sell the most famous trophy in the world.",
        opts: [
          { id: "a", t: "Ask for a ransom", s: "£15,000, and send a piece as proof", cost: 0, r: "The football bosses receive a note and a piece of the trophy." },
          { id: "b", t: "Melt it down", s: "Sell the metal", cost: 12000, r: "it's worth a fraction of the ransom." },
          { id: "c", t: "Keep it", s: "Wait years", cost: 15000, r: "you can never show anyone." } ],
        truth: "A ransom note demanding £15,000 was sent, along with the removable lining from the top of the trophy." },
      { when: "The handover: The money", setup: "The other side has agreed to meet and pay.",
        opts: [
          { id: "a", t: "Send a middleman to collect", s: "Keep your own hands clean", cost: 15000, r: "The 'football official' is an undercover detective. The middleman is arrested." },
          { id: "b", t: "Make them leave it somewhere", s: "No meeting at all", cost: 5000, r: "the police watch the drop for days." },
          { id: "c", t: "Collect it yourself", s: "Don't trust anyone", cost: 15000, r: "you walk into a trap." } ],
        truth: "The man who turned up to collect the ransom met an undercover police officer and was arrested." },
      { when: "A week later: The trophy", setup: "The police are closing in. You've still got the cup.",
        opts: [
          { id: "a", t: "Dump it", s: "Wrap it in newspaper and leave it", cost: 0, r: "A dog out for a walk sniffs it out under a hedge." },
          { id: "b", t: "Bury it", s: "Somewhere deep", cost: 0, r: "they have to make a replica for the final." },
          { id: "c", t: "Hand it in anonymously", s: "End it quietly", cost: 0, r: "it's back by the weekend." } ],
        truth: "A week after the theft, a dog found the trophy wrapped in newspaper in a south London street. Four months later, England won it." }
    ],
    identify: { options: ["The theft of the World Cup trophy, London (1966)", "The second theft of the World Cup trophy, Rio (1983)", "The Great Train Robbery (1963)", "The Baker Street robbery (1971)"],
      clues: ["It happened in London in March 1966.", "The cup was later found by a dog."] },
    bonus: { pre: "...the trophy was found by a collie called", post: "...", answer: "Pickles", accept: ["pickles"] },
    ending: "On 20 March 1966 the Jules Rimet Trophy was stolen from an exhibition in Westminster. The man who tried to collect the £15,000 ransom was arrested, and a dog called Pickles found the cup a week later."
  },
  {
    id: "blood1671", codename: "The Parson", brief: "Old one, this. Very old. Very cheeky.",
    stake: { label: "Clean getaway", start: 100, unit: "%", headline: "Your chance of a clean getaway ended at {v}%." },
    story: "The King's crown, orb and sceptre are kept in a famous castle by the river. For a small fee, the old keeper will show them to the public.",
    steps: [
      { when: "Spring: The disguise", setup: "You need the keeper to trust you.",
        opts: [
          { id: "a", t: "Dress as a clergyman, with a 'wife'", s: "Who suspects a parson?", cost: 0, r: "The keeper welcomes the kindly parson and his wife." },
          { id: "b", t: "Go as a wealthy lord", s: "Money opens doors", cost: 20, r: "a real lord would bring servants, and you don't." },
          { id: "c", t: "Just pay to visit", s: "Like everyone else", cost: 30, r: "the keeper never lets an ordinary visitor close." } ],
        truth: "The thief disguised himself as a parson and visited with a woman posing as his wife." },
      { when: "Weeks later: Making friends", setup: "Your 'wife' fakes an illness during a visit, and the keeper's family look after her.",
        opts: [
          { id: "a", t: "Become friends with the family", s: "Visit again with gifts and thanks", cost: 0, r: "Soon you're practically family." },
          { id: "b", t: "Strike straight away", s: "You've seen enough", cost: 30, r: "you don't know the routine yet." },
          { id: "c", t: "Send someone else next time", s: "Don't get too close", cost: 20, r: "the keeper doesn't know them." } ],
        truth: "The 'wife' pretended to be ill, the keeper's family helped her, and the parson became a friend of the family." },
      { when: "The plan: A wedding", setup: "The keeper has an unmarried daughter.",
        opts: [
          { id: "a", t: "Suggest she marries your 'nephew'", s: "Arrange a visit to meet him", cost: 0, r: "The keeper is delighted. A date is set." },
          { id: "b", t: "Offer the keeper money", s: "Buy him off", cost: 40, r: "he's offended and wary." },
          { id: "c", t: "Visit at night", s: "No family around", cost: 30, r: "the doors are barred at night." } ],
        truth: "The parson proposed a match between his 'nephew' and the keeper's daughter, and arranged a visit." },
      { when: "7am: The jewels", setup: "The crown won't fit under your clothes.",
        opts: [
          { id: "a", t: "Flatten the crown with a mallet", s: "Hide it under your cloak", cost: 0, r: "The crown is squashed and hidden. Someone files the sceptre in half." },
          { id: "b", t: "Take the small pieces only", s: "Leave the crown", cost: 30, r: "the most famous piece stays behind." },
          { id: "c", t: "Carry the crown openly and run", s: "Speed over stealth", cost: 40, r: "every guard in the castle sees you." } ],
        truth: "The gang flattened the crown with a mallet to hide it, and tried to file the sceptre in half." },
      { when: "Moments later: A surprise", setup: "The keeper's son turns up unexpectedly, home from the army.",
        opts: [
          { id: "a", t: "Run for it with what you've got", s: "Get to the horses", cost: 100, r: "You're caught before you reach the gate." },
          { id: "b", t: "Drop everything and walk out", s: "Just a parson leaving", cost: 40, r: "they let the parson go, until they find the crown." },
          { id: "c", t: "Hide and wait", s: "Let the son pass", cost: 60, r: "he finds his father and raises the alarm." } ],
        truth: "The keeper's son arrived unexpectedly and the alarm was raised. The thief was caught, but the King later pardoned him." }
    ],
    identify: { options: ["Colonel Blood's theft of the Crown Jewels (1671)", "The theft of the Irish Crown Jewels (1907)", "The Gunpowder Plot (1605)", "The Great Gold Robbery (1855)"],
      clues: ["It happened at the Tower of London in May 1671.", "The thief was later pardoned by King Charles II."] },
    bonus: { pre: "...the elderly keeper of the jewels was Talbot", post: "...", answer: "Edwards", accept: ["edwards"] },
    ending: "On 9 May 1671 Colonel Thomas Blood, disguised as a parson, tried to steal the Crown Jewels from the Tower of London. He was caught in the act, but King Charles II mysteriously pardoned him."
  },
  {
    id: "harrywinston2008", codename: "Dressed Up", brief: "Glad rags tonight, lads.",
    stake: { label: "Clean getaway", start: 100, unit: "%", headline: "Your chance of a clean getaway ended at {v}%." },
    story: "There's a famous jewellery shop just off the Champs-Élysées in Paris. It's December, the streets are packed with Christmas shoppers, and the shop is full of diamonds.",
    steps: [
      { when: "Planning: The disguise", setup: "Cameras and staff will see your faces.",
        opts: [
          { id: "a", t: "Dress as women: wigs, scarves, dresses", s: "Nobody will be looking for women", cost: 0, r: "You walk past the guard in wigs and scarves." },
          { id: "b", t: "Ski masks", s: "Classic", cost: 30, r: "the doorman won't let masks in." },
          { id: "c", t: "No disguise, just hats", s: "Look like customers", cost: 20, r: "the cameras get your faces." } ],
        truth: "Some of the robbers were men disguised as women, with wigs and women's clothes." },
      { when: "Planning: Knowing the shop", setup: "You want the staff to believe you know exactly what you're doing.",
        opts: [
          { id: "a", t: "Learn the layout and staff names", s: "Call them by their first names", cost: 0, r: "The staff are shocked that you know them." },
          { id: "b", t: "Wing it", s: "It's just a shop", cost: 20, r: "you waste minutes finding the good stuff." },
          { id: "c", t: "Send someone in to shop first", s: "A rehearsal", cost: 10, r: "the same face twice gets remembered." } ],
        truth: "The robbers knew the shop's layout and called employees by their first names." },
      { when: "5:30pm: Inside", setup: "You've got minutes.",
        opts: [
          { id: "a", t: "Clear the displays", s: "Rings, necklaces, watches", cost: 0, r: "The shop is stripped in minutes." },
          { id: "b", t: "Go for the safe", s: "That's where the best pieces are", cost: 20, r: "it's on a time lock." },
          { id: "c", t: "Only the biggest diamond", s: "One prize", cost: 15, r: "you leave most of it." } ],
        truth: "In minutes they took rings, necklaces and watches valued at about €85 million." },
      { when: "Afterwards: Lying low", setup: "Paris is crawling with police.",
        opts: [
          { id: "a", t: "Hide the jewels and wait", s: "Months, if need be", cost: 0, r: "You wait." },
          { id: "b", t: "Sell fast abroad", s: "Through the usual network", cost: 30, r: "a dealer recognises the pieces." },
          { id: "c", t: "Break them up and recut them", s: "Make them unrecognisable", cost: 20, r: "the jeweller you use talks." } ],
        truth: "For months there was no trace of the gang." },
      { when: "Months later: Getting comfortable", setup: "It's been half a year. People start to relax.",
        opts: [
          { id: "a", t: "Carry on as normal", s: "It's over", cost: 70, r: "Police swoop and arrest 25 people, and recover some of the jewels." },
          { id: "b", t: "Split up for good", s: "Never meet again", cost: 20, r: "it's harder to catch you one by one." },
          { id: "c", t: "Leave France", s: "Go far away", cost: 30, r: "the jewels are still in France." } ],
        truth: "Months later, French police arrested 25 suspects and recovered some of the stolen jewellery." }
    ],
    identify: { options: ["The Harry Winston robbery, Paris (2008)", "The Carlton Hotel jewel robbery, Cannes (2013)", "The Graff Diamonds robbery (2009)", "The Knightsbridge vault robbery (1987)"],
      clues: ["It happened in Paris in December 2008.", "Some of the robbers were men dressed as women."] },
    bonus: { pre: "...police blamed a Balkan gang known as the Pink", post: "s...", answer: "Panther", accept: ["panther", "panthers"] },
    ending: "In December 2008 armed robbers, some dressed as women, stole jewels worth about €85 million from the Harry Winston shop in Paris. The following June, police arrested 25 suspects and recovered some of the jewellery."
  }
);
window.YC_CASES.push(
  {
    id: "brussels2013", codename: "Blue Lights", brief: "Airport job. Mind the planes.",
    stake: { label: "Clean getaway", start: 100, unit: "%", headline: "Your chance of a clean getaway ended at {v}%." },
    story: "Every evening, an armoured van carries diamonds from Antwerp out onto the runway at Brussels Airport and loads them straight into a passenger plane. It's parked on the tarmac for just a few minutes.",
    steps: [
      { when: "Planning: The cars", setup: "Vehicles on the runway get noticed, unless they belong there.",
        opts: [
          { id: "a", t: "Use cars made to look like police cars", s: "Blue lights and dark uniforms", cost: 0, r: "Nobody stops a police car on the runway." },
          { id: "b", t: "Use airport service vans", s: "Look like ground crew", cost: 20, r: "the ground crew know every van." },
          { id: "c", t: "Unmarked cars", s: "Keep it low-key", cost: 40, r: "unmarked cars on a runway get stopped instantly." } ],
        truth: "The robbers drove two cars fitted with blue lights and wore dark clothing that looked like police uniforms." },
      { when: "Evening: Getting on the runway", setup: "There's a perimeter fence around the airport.",
        opts: [
          { id: "a", t: "Cut through the fence", s: "Make your own gate", cost: 0, r: "You're through the fence and onto the tarmac." },
          { id: "b", t: "Use a security gate", s: "Bluff the guard", cost: 30, r: "the guard asks for paperwork you don't have." },
          { id: "c", t: "Hide in a cargo truck", s: "Ride in with the deliveries", cost: 25, r: "the truck gets searched." } ],
        truth: "They cut through the perimeter fence and drove onto the runway." },
      { when: "Minutes later: The plane", setup: "The diamonds have just been loaded into the plane's hold. The passengers are already on board.",
        opts: [
          { id: "a", t: "Pull up to the hold and take the parcels", s: "Minutes, no shots", cost: 0, r: "Parcel after parcel goes into your cars." },
          { id: "b", t: "Wait until the plane is about to taxi", s: "Fewer people around", cost: 30, r: "the doors are shut and it's moving." },
          { id: "c", t: "Hit the van before it unloads", s: "Before the plane", cost: 20, r: "the van's armour holds." } ],
        truth: "They pulled up beside the plane and took the parcels from the hold within minutes, without firing a shot. Nobody was hurt." },
      { when: "Getting out: Speed", setup: "You've got about 120 parcels and seconds to spare.",
        opts: [
          { id: "a", t: "Leave whatever's left and go", s: "Speed is everything", cost: 10, r: "In the rush, you leave some gems behind." },
          { id: "b", t: "Take every last parcel", s: "You won't be back", cost: 30, r: "the real police arrive." },
          { id: "c", t: "Only the biggest parcels", s: "Pick and choose", cost: 15, r: "the small parcels were the valuable ones." } ],
        truth: "They drove off with the parcels, leaving some gems behind in their hurry." },
      { when: "Afterwards: The heat", setup: "One car is found burnt out near the airport. Investigators are hunting for an inside source.",
        opts: [
          { id: "a", t: "Lie low in the area", s: "Act normal", cost: 60, r: "Three months later, police arrest dozens of people and recover some of the diamonds." },
          { id: "b", t: "Get out of the country", s: "Split the stones and scatter", cost: 30, r: "some of you get clean away." },
          { id: "c", t: "Sell straight away", s: "Before the stones are reported", cost: 50, r: "every dealer in Europe has the list." } ],
        truth: "The getaway van was found burnt out. In May 2013, 31 people were arrested and some of the diamonds were recovered." }
    ],
    identify: { options: ["The Brussels Airport diamond heist (2013)", "The Schiphol Airport diamond heist (2005)", "The Lufthansa heist (1978)", "The Antwerp Diamond Centre heist (2003)"],
      clues: ["It happened on a runway in Belgium in February 2013.", "The robbers posed as police."] },
    bonus: { pre: "...the diamonds were being loaded onto a plane bound for", post: "...", answer: "Switzerland", accept: ["switzerland", "zurich"] },
    ending: "On 18 February 2013 eight masked men posing as police drove onto the runway at Brussels Airport and took diamonds worth about $50 million from a plane without firing a shot. In May, 31 people were arrested and some diamonds recovered."
  },
  {
    id: "bigmapleleaf2017", codename: "Heavy Change", brief: "Bring a wheelbarrow. No, really.",
    stake: { label: "The take", start: 3700000, unit: "money", cur: "€", headline: "You walked away with {v}." },
    story: "A Berlin museum has a giant coin on display, made of almost pure gold and as heavy as a grown man. A railway line runs right past the museum's back windows.",
    steps: [
      { when: "3am: Getting in", setup: "The museum's back wall faces the elevated railway.",
        opts: [
          { id: "a", t: "Walk along the tracks and climb in", s: "A ladder up to a window", cost: 0, r: "Up the ladder from the tracks and through a window." },
          { id: "b", t: "Go in through the front", s: "Pick the lock", cost: 1500000, r: "the front is lit and covered by cameras." },
          { id: "c", t: "Hide inside after closing", s: "Wait for the night", cost: 1000000, r: "the night patrol finds you." } ],
        truth: "The thieves used a ladder from the railway tracks to climb in through a window at the back of the museum." },
      { when: "Inside: The case", setup: "The coin sits in a bulletproof case.",
        opts: [
          { id: "a", t: "Smash it open", s: "Brute force, fast", cost: 0, r: "The case gives way." },
          { id: "b", t: "Cut it open", s: "Neat and quiet", cost: 1000000, r: "it takes far too long." },
          { id: "c", t: "Take the whole case", s: "Deal with it later", cost: 2000000, r: "it's bolted down and twice as heavy." } ],
        truth: "They broke into the case holding the coin." },
      { when: "Inside: Moving it", setup: "The coin weighs about as much as two big men. You've got to move it a long way.",
        opts: [
          { id: "a", t: "Wheelbarrow along the railway", s: "Push it across the river bridge", cost: 0, r: "You wheel a fortune along the tracks in the dark." },
          { id: "b", t: "Carry it between two of you", s: "No tools", cost: 2000000, r: "you drop it in the corridor." },
          { id: "c", t: "Cut it into pieces on the spot", s: "Easier to carry", cost: 1500000, r: "the noise sets off alarms." } ],
        truth: "They loaded the coin onto a wheelbarrow and pushed it along the railway tracks, over the river." },
      { when: "The bridge: Getting down", setup: "The tracks are high above a park, where a car is waiting.",
        opts: [
          { id: "a", t: "Drop it down and climb down a rope", s: "Fast, if messy", cost: 0, r: "The coin hits the ground hard. You slide down after it." },
          { id: "b", t: "Lower it slowly on the rope", s: "Keep it in one piece", cost: 0, r: "it takes longer, but it's in better shape." },
          { id: "c", t: "Carry on to the next station", s: "Walk off the tracks", cost: 1000000, r: "the station has cameras." } ],
        truth: "Police believe the thieves dropped the coin from the railway bridge into the park below and climbed down after it." },
      { when: "Days later: The gold", setup: "Nobody will ever buy a famous coin. But gold is gold.",
        opts: [
          { id: "a", t: "Cut it up and sell it as gold", s: "Melt it down", cost: 0, r: "The coin is never seen again. Police later find gold dust and arrest suspects." },
          { id: "b", t: "Hide it whole", s: "One day it'll be worth more", cost: 2000000, r: "a search warrant finds it." },
          { id: "c", t: "Try to sell it as it is", s: "To a private collector", cost: 3700000, r: "the 'collector' is a detective." } ],
        truth: "Several men were later convicted over the theft, but the coin was never found. Investigators believe it was cut up and sold." }
    ],
    identify: { options: ["The Big Maple Leaf coin theft, Berlin (2017)", "The Dresden Green Vault burglary (2019)", "The Brink's-Mat robbery (1983)", "The Great Gold Robbery (1855)"],
      clues: ["It happened in Berlin in March 2017.", "The coin was from Canada."] },
    bonus: { pre: "...the giant coin weighed one hundred", post: "s...", answer: "kilogram", accept: ["kilogram", "kilograms", "kilo", "kilos", "kg"] },
    ending: "On 27 March 2017 thieves stole the Big Maple Leaf, a 100kg Canadian gold coin worth about €3.7 million, from the Bode Museum in Berlin. Several men were convicted, but the coin has never been found."
  },
  {
    id: "mam2010", codename: "Wall Crawler", brief: "Climber, this one. Mind the drop.",
    stake: { label: "The take", start: 100000000, unit: "money", cur: "€", headline: "You walked away with {v}." },
    story: "You're a professional burglar famous for climbing buildings. A buyer has asked you to steal one particular painting from a modern art museum in Paris.",
    steps: [
      { when: "May: The window", setup: "The museum's windows have glass panels and iron grilles.",
        opts: [
          { id: "a", t: "Cut a glass panel out quietly", s: "Then deal with the grille", cost: 0, r: "An hour of careful work, and the glass is out." },
          { id: "b", t: "Smash the glass", s: "Speed", cost: 30000000, r: "the noise carries across the river." },
          { id: "c", t: "Go through the roof", s: "Show off your climbing", cost: 20000000, r: "the roof is covered in sensors." } ],
        truth: "The thief carefully cut out a pane of glass from a window and got past a loose grille." },
      { when: "Inside: The alarm", setup: "You're in. You're waiting for the alarm to go off, but it doesn't.",
        opts: [
          { id: "a", t: "Keep going", s: "Something's wrong with their system", cost: 0, r: "Silence. The alarm has been faulty for weeks." },
          { id: "b", t: "Leave now", s: "It's a trap", cost: 100000000, r: "you go home with nothing." },
          { id: "c", t: "Wait an hour to be sure", s: "Let things settle", cost: 10000000, r: "dawn comes too early." } ],
        truth: "Part of the museum's alarm system had been broken for weeks, and it didn't go off." },
      { when: "The gallery: One painting or five", setup: "You came for one painting. There are other masterpieces right there.",
        opts: [
          { id: "a", t: "Take five", s: "Picasso, Matisse, Modigliani and more", cost: 0, r: "Five masterpieces come off the wall." },
          { id: "b", t: "Just the one you were asked for", s: "Stick to the job", cost: 80000000, r: "you leave a fortune behind." },
          { id: "c", t: "Take everything you can carry", s: "Fill a van", cost: 0, r: "you can't move fast with an armful." } ],
        truth: "He had come for one painting but, when no alarm sounded, took five, including works by Picasso, Matisse and Modigliani." },
      { when: "Afterwards: The buyer", setup: "The man who ordered one painting now has five, and he's terrified.",
        opts: [
          { id: "a", t: "Hand them all over", s: "Let him deal with them", cost: 0, r: "He hides them, panicking about the heat." },
          { id: "b", t: "Keep four for yourself", s: "Sell them later", cost: 0, r: "you've got four paintings you can never sell." },
          { id: "c", t: "Return four anonymously", s: "Lower the heat", cost: 80000000, r: "the museum gets four back and you keep one." } ],
        truth: "The paintings were passed to the man who had ordered the theft, who was horrified to have five famous works on his hands." },
      { when: "A year later: The arrests", setup: "Police are closing in on the people around you.",
        opts: [
          { id: "a", t: "Stay quiet", s: "Say nothing", cost: 0, r: "You're convicted, and the paintings are never found. One man claims he threw them in the rubbish." },
          { id: "b", t: "Lead police to the paintings", s: "For a lighter sentence", cost: 100000000, r: "the paintings go home." },
          { id: "c", t: "Sell one fast before they get you", s: "Cash in", cost: 20000000, r: "the buyer is watched." } ],
        truth: "Three men were convicted. One claimed he had panicked and thrown the paintings away. None of them has ever been recovered." }
    ],
    identify: { options: ["The Musée d'Art Moderne theft, Paris (2010)", "The theft of the Mona Lisa (1911)", "The Isabella Stewart Gardner Museum theft (1990)", "The Kunsthal Rotterdam theft (2012)"],
      clues: ["It happened opposite the Eiffel Tower in May 2010.", "The thief came for one painting and took five."] },
    bonus: { pre: "...the French papers nicknamed the burglar", post: "-Man...", answer: "Spider", accept: ["spider"] },
    ending: "In May 2010 Vjeran Tomic, nicknamed 'Spider-Man', stole five paintings worth about €100 million from the Musée d'Art Moderne in Paris. He and two others were convicted, but the paintings have never been recovered."
  },
  {
    id: "dbcooper1971", codename: "The Jump", brief: "Bring a parachute. Bring four, actually.",
    stake: { label: "The take", start: 200000, unit: "money", cur: "$", headline: "You walked away with {v}." },
    story: "A quiet man in a suit buys a plane ticket for a short flight in the Pacific Northwest. He hands a flight attendant a note.",
    steps: [
      { when: "In the air: The demands", setup: "The note says he has a bomb. Now he needs to tell them what he wants.",
        opts: [
          { id: "a", t: "$200,000 in $20s and four parachutes", s: "And a fuel truck waiting", cost: 0, r: "The airline agrees to everything." },
          { id: "b", t: "A million dollars", s: "Go big", cost: 100000, r: "it takes so long to gather that the FBI gets ready." },
          { id: "c", t: "Cash only, no parachutes", s: "Land and drive off", cost: 150000, r: "you can't drive away from an airport." } ],
        truth: "The hijacker told a flight attendant he had a bomb and demanded $200,000 in $20 bills and four parachutes." },
      { when: "Landing in Seattle: The passengers", setup: "The money and parachutes are waiting on the tarmac.",
        opts: [
          { id: "a", t: "Swap the passengers for the money", s: "Let them all go", cost: 0, r: "The passengers walk off. The money comes on." },
          { id: "b", t: "Keep the passengers on board", s: "Insurance", cost: 50000, r: "it guarantees an armed response." },
          { id: "c", t: "Keep the crew only", s: "Just who's needed to fly", cost: 0, r: "the passengers are free and the plane is yours." } ],
        truth: "In Seattle, the passengers were released in exchange for the money and the parachutes." },
      { when: "Back in the air: The route", setup: "You order the plane south. You tell the pilots exactly how to fly.",
        opts: [
          { id: "a", t: "Low, slow and with the rear stairs open", s: "So you can jump", cost: 0, r: "The plane crawls south with its back door hanging open." },
          { id: "b", t: "Fly to another country", s: "Get out of reach", cost: 200000, r: "they'll be waiting for you when you land." },
          { id: "c", t: "Fly high and fast", s: "Get there quickly", cost: 100000, r: "you can't jump at that height and speed." } ],
        truth: "He ordered the crew to fly low and slow towards Mexico, with the rear stairs lowered." },
      { when: "8pm: The jump", setup: "It's dark and stormy over thick forest.",
        opts: [
          { id: "a", t: "Jump now", s: "In the dark and the rain", cost: 0, r: "You vanish into the night." },
          { id: "b", t: "Wait for better weather", s: "Live to spend it", cost: 200000, r: "the plane lands and you're surrounded." },
          { id: "c", t: "Jump nearer a town", s: "Easier to get away", cost: 50000, r: "you're seen landing." } ],
        truth: "He jumped from the rear stairs into a stormy night over the forests of Washington State and was never seen again." },
      { when: "Years later: The money", setup: "Every bill's serial number was written down before it was handed over.",
        opts: [
          { id: "a", t: "Leave it hidden", s: "Never spend a single bill", cost: 5800, r: "Nine years later, a boy finds $5,800 of it on a riverbank." },
          { id: "b", t: "Spend it slowly", s: "A bill here and there", cost: 50000, r: "a bank teller checks the list." },
          { id: "c", t: "Swap it abroad", s: "Change it overseas", cost: 30000, r: "foreign banks get the list too." } ],
        truth: "The hijacker was never identified. In 1980, a boy found $5,800 of the ransom buried on a Columbia River beach. The rest has never been found." }
    ],
    identify: { options: ["The D.B. Cooper hijacking (1971)", "The Lufthansa heist (1978)", "The Plymouth Mail robbery (1962)", "The Brussels Airport diamond heist (2013)"],
      clues: ["It happened in the Pacific Northwest in November 1971.", "He jumped from a plane and was never found."] },
    bonus: { pre: "...the papers called him D.B., but he'd bought his ticket as", post: " Cooper...", answer: "Dan", accept: ["dan"] },
    ending: "On 24 November 1971 a man who called himself Dan Cooper hijacked a plane, collected a $200,000 ransom and parachutes, and jumped over Washington State. He has never been identified, and only $5,800 of the money has been found."
  },
  {
    id: "greatgold1855", codename: "Lead Weight", brief: "Victorian job. Very gentlemanly. Very sneaky.",
    stake: { label: "Clean getaway", start: 100, unit: "%", headline: "Your chance of a clean getaway ended at {v}%." },
    story: "Gold bullion goes from London to Paris by train and ferry, locked in safes in the guard's van. Each safe needs two keys, and the railway keeps them in different towns.",
    steps: [
      { when: "Months before: The keys", setup: "You can't steal the keys without someone noticing they're gone.",
        opts: [
          { id: "a", t: "Take wax impressions and make copies", s: "The keys never leave their owners", cost: 0, r: "Months of careful filing, and you have working keys." },
          { id: "b", t: "Steal the keys for a night", s: "Return them before morning", cost: 40, r: "a missing key is reported straight away." },
          { id: "c", t: "Force the safes on the train", s: "Forget the keys", cost: 50, r: "forced safes are found the moment they're opened." } ],
        truth: "The thieves secretly took wax impressions of the keys and made their own copies." },
      { when: "The inside man: The guard", setup: "Someone has to let you into the guard's van on the night.",
        opts: [
          { id: "a", t: "Bring in the train guard", s: "He'll make sure he's on duty", cost: 0, r: "The guard hides you under his apron as the train pulls out." },
          { id: "b", t: "Sneak aboard yourself", s: "Fewer people in on it", cost: 30, r: "the van is locked from outside." },
          { id: "c", t: "Bribe a porter", s: "Cheaper than a guard", cost: 20, r: "the porter isn't on the train." } ],
        truth: "A railway guard was in on the plan and smuggled one of the thieves into the guard's van." },
      { when: "15 May: The swap", setup: "The boxes are weighed at both ends. If they're lighter in Paris, everyone will know at once.",
        opts: [
          { id: "a", t: "Replace the gold with lead", s: "Same weight, sealed back up", cost: 0, r: "Gold out, lead in, seals back on." },
          { id: "b", t: "Take the gold and leave them empty", s: "Quicker", cost: 40, r: "the light boxes are noticed at the first stop." },
          { id: "c", t: "Take only some of it", s: "They won't notice a little", cost: 20, r: "the weights don't match." } ],
        truth: "On the moving train they opened the safes and replaced the gold with bags of lead of the same weight, then resealed the boxes." },
      { when: "The night: Getting off", setup: "You're carrying heavy bags of gold.",
        opts: [
          { id: "a", t: "Get off at a stop along the way", s: "Passengers with luggage", cost: 0, r: "Two gentlemen step off with their bags." },
          { id: "b", t: "Throw the bags off as you pass a field", s: "Collect them later", cost: 20, r: "a farmer finds them first." },
          { id: "c", t: "Ride all the way to France", s: "Stay with the gold", cost: 30, r: "the swap is found in Paris, and you're on the boat." } ],
        truth: "The two thieves got off the train with the gold in their luggage. The theft wasn't discovered until the boxes were opened in Paris." },
      { when: "A year later: Loose ends", setup: "One of you ends up in prison for something else. His partner and child are left with no money.",
        opts: [
          { id: "a", t: "Leave his share with a friend to look after them", s: "Trust the others", cost: 100, r: "The money never reaches them. She goes to the police, and he testifies against the whole gang." },
          { id: "b", t: "Give his family the money directly", s: "Keep everyone happy", cost: 10, r: "nobody has a reason to talk." },
          { id: "c", t: "Cut him out", s: "He's in prison anyway", cost: 100, r: "he tells the police everything." } ],
        truth: "When the money meant for his partner didn't arrive, the jailed thief gave evidence against the others, and they were convicted." }
    ],
    identify: { options: ["The Great Gold Robbery (1855)", "The Great Train Robbery (1963)", "Colonel Blood's theft of the Crown Jewels (1671)", "The Brink's-Mat robbery (1983)"],
      clues: ["It happened on a London to Folkestone train in 1855.", "The thieves left lead where the gold had been."] },
    bonus: { pre: "...the boxes reached Paris full of lead", post: "...", answer: "shot", accept: ["shot"] },
    ending: "On 15 May 1855 thieves with copied keys stole gold from safes on a London to Folkestone train, replacing it with lead shot. The theft was found in Paris. A year later one of the gang testified, and the others were convicted."
  },
  {
    id: "vastberga2009", codename: "Rooftop", brief: "Going up. Way up.",
    stake: { label: "The take", start: 39000000, unit: "money", cur: "SEK ", headline: "You walked away with {v}." },
    story: "There's a cash depot in Stockholm that fills the city's cash machines. It's a fortress at street level, but the roof has a glass skylight.",
    steps: [
      { when: "Dawn: The approach", setup: "Every road to the depot can be blocked in minutes.",
        opts: [
          { id: "a", t: "Land on the roof in a stolen helicopter", s: "Come from the sky", cost: 0, r: "A helicopter settles on the roof at 5am." },
          { id: "b", t: "Ram the gates", s: "Heavy truck", cost: 20000000, r: "the gates are built for exactly that." },
          { id: "c", t: "Go in disguised as staff", s: "Through the front", cost: 15000000, r: "the staff all know each other." } ],
        truth: "The robbers flew a stolen helicopter to the depot and landed on the roof." },
      { when: "Before dawn: The police", setup: "The police have cars and helicopters of their own.",
        opts: [
          { id: "a", t: "Spikes on the roads and a fake bomb at their helicopter base", s: "Slow them down on the ground and in the air", cost: 0, r: "Police cars blow their tyres. Their helicopters stay grounded." },
          { id: "b", t: "Do nothing, just be fast", s: "In and out", cost: 20000000, r: "a police helicopter follows you home." },
          { id: "c", t: "Fake 999 calls across the city", s: "Send them the wrong way", cost: 10000000, r: "they still send a helicopter." } ],
        truth: "Spikes were scattered on the roads, and a bag marked as a bomb was left at the police helicopter base, so police helicopters couldn't take off." },
      { when: "5:15am: Getting in", setup: "You're on the roof above the vault area.",
        opts: [
          { id: "a", t: "Break through the skylight and blast your way down", s: "Explosives and ropes", cost: 0, r: "Down the ropes and into the depot." },
          { id: "b", t: "Cut a neat hole in the roof", s: "Quieter", cost: 10000000, r: "it takes too long." },
          { id: "c", t: "Lower a camera first", s: "See what's there", cost: 5000000, r: "you lose minutes you needed." } ],
        truth: "They broke in through the glass skylight and used explosives to get to the cash." },
      { when: "Twenty minutes: The bags", setup: "There are more bags of cash than you can lift out.",
        opts: [
          { id: "a", t: "Take what you can and leave the rest", s: "Stick to the clock", cost: 0, r: "You winch up what you can and fly off." },
          { id: "b", t: "Load the helicopter to the limit", s: "Take it all", cost: 20000000, r: "it's too heavy to take off." },
          { id: "c", t: "Only take the big notes", s: "Lighter bags", cost: 5000000, r: "sorting takes too long." } ],
        truth: "They hauled bags of cash up into the helicopter and flew off, leaving full bags behind." },
      { when: "Afterwards: The helicopter", setup: "The helicopter is the easiest thing in the world to trace.",
        opts: [
          { id: "a", t: "Dump it near a lake out of town", s: "Switch to cars", cost: 0, r: "The helicopter is found abandoned. Arrests follow, but the money doesn't turn up." },
          { id: "b", t: "Fly it to another country", s: "Get far away", cost: 39000000, r: "air traffic control tracks every minute." },
          { id: "c", t: "Land it back where it came from", s: "Confuse them", cost: 20000000, r: "you're seen landing." } ],
        truth: "The helicopter was found abandoned north of the city. Several men were convicted, but the roughly 39 million kronor has never been recovered." }
    ],
    identify: { options: ["The Västberga helicopter robbery, Stockholm (2009)", "The Securitas depot robbery (2006)", "The Brussels Airport diamond heist (2013)", "The Dunbar Armored robbery (1997)"],
      clues: ["It happened in Stockholm in September 2009.", "The robbers arrived and left by helicopter."] },
    bonus: { pre: "...the robbers broke in through a glass", post: " on the roof...", answer: "pyramid", accept: ["pyramid"] },
    ending: "On 23 September 2009 robbers landed a stolen helicopter on the roof of a cash depot in Västberga, Stockholm, and escaped with about 39 million kronor. Several men were convicted, but the money has never been found."
  },
  {
    id: "plymouth1962", codename: "Detour", brief: "Follow the signs. Well, our signs.",
    stake: { label: "The take", start: 1500000, unit: "money", cur: "$", headline: "You walked away with {v}." },
    story: "To save money, the US Post Office is moving cash from Cape Cod banks to Boston in an ordinary mail truck, with just a driver and one guard.",
    steps: [
      { when: "August evening: The road", setup: "The truck takes the same highway every time.",
        opts: [
          { id: "a", t: "Put up fake detour signs", s: "Steer the truck onto a quiet stretch", cost: 0, r: "The truck follows the signs off the main route." },
          { id: "b", t: "Block the highway with cars", s: "Brute force", cost: 500000, r: "the traffic behind you sees everything." },
          { id: "c", t: "Follow it all the way to Boston", s: "Hit it at the bank", cost: 800000, r: "the bank is full of guards." } ],
        truth: "The gang put out fake highway detour signs to steer the mail truck onto an isolated stretch of road." },
      { when: "The quiet stretch: Stopping it", setup: "The truck needs to stop without any fuss.",
        opts: [
          { id: "a", t: "One of you dressed as a police officer waves it down", s: "Drivers always stop for police", cost: 0, r: "The driver pulls over for the officer." },
          { id: "b", t: "Fake a breakdown", s: "Block the lane", cost: 300000, r: "the driver just goes round you." },
          { id: "c", t: "Shoot out the tyres", s: "Stop it dead", cost: 600000, r: "gunshots bring the whole county." } ],
        truth: "A gang member dressed as a police officer flagged the truck down." },
      { when: "Minutes later: The cargo", setup: "There's a mountain of cash bags in the back.",
        opts: [
          { id: "a", t: "Take it all", s: "Into your own cars", cost: 0, r: "Every bag goes into your cars." },
          { id: "b", t: "Take half", s: "Get away faster", cost: 750000, r: "you leave half on the road." },
          { id: "c", t: "Drive the whole truck away", s: "Unload it somewhere quiet", cost: 400000, r: "a mail truck is easy to spot." } ],
        truth: "The gang took about $1.5 million in small bills." },
      { when: "Afterwards: The cars", setup: "Your cars and signs will lead police to you.",
        opts: [
          { id: "a", t: "Burn the car and the signs", s: "Destroy everything", cost: 0, r: "A half-burnt car turns up with detour signs in the boot, and nothing else." },
          { id: "b", t: "Sell the cars", s: "Get some money back", cost: 300000, r: "the buyer reports them." },
          { id: "c", t: "Keep them", s: "They're good cars", cost: 500000, r: "the police check every car in the state." } ],
        truth: "A partly burnt car was found later with highway detour signs in the boot." },
      { when: "Five years: The deadline", setup: "After five years, nobody can be charged. Investigators are desperate.",
        opts: [
          { id: "a", t: "Say nothing and touch nothing", s: "Wait it out", cost: 0, r: "A few people are charged at the last minute, and acquitted. The money is never found." },
          { id: "b", t: "Spend a little", s: "Nobody will notice", cost: 500000, r: "investigators notice." },
          { id: "c", t: "Leave the country", s: "Wait abroad", cost: 200000, r: "leaving makes you the main suspect." } ],
        truth: "Just before the five-year time limit, several people were charged. They were acquitted, and the $1.5 million has never been found." }
    ],
    identify: { options: ["The Plymouth Mail robbery (1962)", "The Great Brink's Robbery (1950)", "The D.B. Cooper hijacking (1971)", "The Great Train Robbery (1963)"],
      clues: ["It happened in Massachusetts in August 1962.", "The gang used fake road signs."] },
    bonus: { pre: "...nobody was convicted before the statute of", post: " ran out...", answer: "limitations", accept: ["limitations", "limitation"] },
    ending: "On 14 August 1962 a gang used fake detour signs and a man dressed as a police officer to rob a US Mail truck near Plymouth, Massachusetts, of $1.5 million. Nobody was convicted and the money has never been found."
  },
  {
    id: "irishcrown1907", codename: "Spare Keys", brief: "Royal visit next week. Awkward.",
    stake: { label: "The take", start: 30000, unit: "money", cur: "£", headline: "You walked away with {v}." },
    story: "A set of diamond-covered royal regalia is kept in a safe in an office inside Dublin Castle. The King is due to visit in a few days.",
    steps: [
      { when: "1907: The safe", setup: "The safe is meant to be in a strongroom, but it didn't fit through the door, so it sits in an office library.",
        opts: [
          { id: "a", t: "Target the office safe", s: "It's not where it should be", cost: 0, r: "It's in an ordinary office, not a strongroom." },
          { id: "b", t: "Wait until the jewels are worn", s: "Grab them in public", cost: 20000, r: "they're surrounded by guards when they're worn." },
          { id: "c", t: "Target the jeweller who cleans them", s: "Away from the castle", cost: 10000, r: "the jeweller's has better locks than the castle." } ],
        truth: "A new safe had been too big for the strongroom door, so it was placed in the library of the Office of Arms instead." },
      { when: "The keys: Who has them?", setup: "Several staff have keys to the office. The keeper holds the safe keys himself, but he's known for losing things.",
        opts: [
          { id: "a", t: "Get hold of the keys quietly", s: "The keeper is careless", cost: 0, r: "The keys turn up where they shouldn't, and nobody asks questions." },
          { id: "b", t: "Force the safe", s: "No keys needed", cost: 20000, r: "a forced safe would be noticed straight away." },
          { id: "c", t: "Pick the locks", s: "Slow but clean", cost: 10000, r: "the locks are better than the man looking after them." } ],
        truth: "Several people had keys to the office. The keeper held the safe keys but was known to be careless with them." },
      { when: "Before the visit: Timing", setup: "The King arrives in four days.",
        opts: [
          { id: "a", t: "Take them before the visit", s: "When everyone's distracted", cost: 0, r: "In all the fuss, the safe is opened." },
          { id: "b", t: "Wait until after the visit", s: "Fewer people around", cost: 15000, r: "the jewels go back to the jeweller's after the visit." },
          { id: "c", t: "Do it during the visit", s: "Maximum chaos", cost: 20000, r: "the castle is full of police." } ],
        truth: "The jewels disappeared just days before King Edward VII's visit." },
      { when: "6 July: Discovery", setup: "A messenger is sent to put something in the safe and finds it unlocked.",
        opts: [
          { id: "a", t: "Have already gone, leaving no trace", s: "No forced locks", cost: 0, r: "There's no sign of a break-in at all." },
          { id: "b", t: "Be in the building", s: "Act surprised", cost: 15000, r: "you're questioned for days." },
          { id: "c", t: "Leave a false clue", s: "Point at someone else", cost: 5000, r: "it falls apart under questioning." } ],
        truth: "The theft was discovered on 6 July 1907. There was no sign of the safe being forced." },
      { when: "The aftermath: The inquiry", setup: "There's an inquiry, a famous detective, and rumours of scandal high up.",
        opts: [
          { id: "a", t: "Say nothing, ever", s: "Let the scandal bury it", cost: 0, r: "The keeper is sacked, the inquiry finds nothing, and the jewels are never seen again." },
          { id: "b", t: "Sell the stones abroad", s: "Break them up", cost: 10000, r: "a London dealer recognises one." },
          { id: "c", t: "Return them anonymously", s: "Make it go away", cost: 30000, r: "they turn up on the castle steps." } ],
        truth: "The keeper was dismissed, and the case was never solved. The jewels have never been recovered." }
    ],
    identify: { options: ["The theft of the Irish Crown Jewels, Dublin (1907)", "Colonel Blood's theft of the Crown Jewels (1671)", "The Great Gold Robbery (1855)", "The Dresden Green Vault burglary (2019)"],
      clues: ["It happened in Dublin Castle in July 1907.", "There was no sign of a break-in."] },
    bonus: { pre: "...the regalia belonged to the Order of St", post: "...", answer: "Patrick", accept: ["patrick"] },
    ending: "In July 1907 the regalia of the Order of St Patrick, known as the Irish Crown Jewels, vanished from a safe in Dublin Castle days before a royal visit. Valued at over £30,000 at the time, they have never been found."
  },
  {
    id: "schiphol2005", codename: "Uniform", brief: "Dress code applies.",
    stake: { label: "The take", start: 65000000, unit: "money", cur: "€", headline: "You walked away with {v}." },
    story: "An armoured van carries diamonds across the secure cargo area of a big Dutch airport to a plane bound for Antwerp. The area is closed to anyone without a pass and a uniform.",
    steps: [
      { when: "Planning: The uniforms", setup: "Only airline staff can move around the cargo area.",
        opts: [
          { id: "a", t: "Get real airline uniforms from an insider", s: "Look exactly right", cost: 0, r: "An airline worker hands over real uniforms." },
          { id: "b", t: "Make fake ones", s: "No insider needed", cost: 15000000, r: "the badges are wrong." },
          { id: "c", t: "Go in plain clothes", s: "Act like you belong", cost: 25000000, r: "you're stopped at the first gate." } ],
        truth: "An airline employee supplied the robbers with uniforms and helped get weapons into the area." },
      { when: "Morning: The vehicle", setup: "Any strange vehicle in the cargo area will be noticed.",
        opts: [
          { id: "a", t: "Steal an airline cargo vehicle", s: "Drive in like staff", cost: 0, r: "You roll in looking like any other crew." },
          { id: "b", t: "Bring your own van", s: "Paint it to match", cost: 15000000, r: "the paint job doesn't fool anyone." },
          { id: "c", t: "Walk in on foot", s: "Less to trace", cost: 20000000, r: "you can't carry the diamonds far." } ],
        truth: "The robbers used a stolen airline vehicle inside the secure area." },
      { when: "10am: The van", setup: "The armoured van is on its way to the plane.",
        opts: [
          { id: "a", t: "Hold up the van and drive it off", s: "Take the whole thing", cost: 0, r: "You drive off with the van and its load." },
          { id: "b", t: "Wait until it's at the plane", s: "Grab it during loading", cost: 15000000, r: "the plane's crew are watching." },
          { id: "c", t: "Follow it and hit it outside", s: "Off airport ground", cost: 30000000, r: "it never leaves the airport." } ],
        truth: "The robbers held up the armoured van inside the airport's secure area and drove off in it. Nobody was hurt." },
      { when: "Minutes later: The switch", setup: "You need to get the diamonds into another vehicle fast.",
        opts: [
          { id: "a", t: "Swap to a getaway car in a hurry", s: "Speed over care", cost: 25000000, r: "In the rush, a large part of the diamonds gets left in the escape vehicle." },
          { id: "b", t: "Take your time with the swap", s: "Get it all", cost: 0, r: "you get everything across." },
          { id: "c", t: "Keep driving the van", s: "No swap at all", cost: 65000000, r: "the van has a tracker." } ],
        truth: "Some of the diamonds were found in a getaway vehicle shortly after the robbery." },
      { when: "Years later: The insider", setup: "Investigators keep digging into airline staff.",
        opts: [
          { id: "a", t: "Keep your heads down", s: "Years of silence", cost: 0, r: "Twelve years later, arrests come. The rest of the diamonds are still missing." },
          { id: "b", t: "Get rid of the insider's evidence", s: "Clean house", cost: 0, r: "the trail goes colder." },
          { id: "c", t: "Start selling", s: "It's been long enough", cost: 20000000, r: "dealers still have the list." } ],
        truth: "In 2017, police arrested suspects. Several, including the airline employee, were convicted, but stones worth about €40 million were never recovered." }
    ],
    identify: { options: ["The Schiphol Airport diamond heist, Amsterdam (2005)", "The Brussels Airport diamond heist (2013)", "The Antwerp Diamond Centre heist (2003)", "The Lufthansa heist (1978)"],
      clues: ["It happened at Amsterdam's airport in February 2005.", "The robbers wore airline uniforms."] },
    bonus: { pre: "...they were wearing the uniforms of the airline", post: "...", answer: "KLM", accept: ["klm"] },
    ending: "On 25 February 2005 robbers in airline uniforms hijacked an armoured van carrying diamonds at Schiphol Airport, Amsterdam. Some stones were found soon after, but about €40 million worth have never been recovered."
  },
  {
    id: "antwerp2003", codename: "The Tenant", brief: "Biggest diamond job ever. Don't litter.",
    stake: { label: "The take", start: 100000000, unit: "money", cur: "$", headline: "You walked away with {v}." },
    story: "In the diamond capital of the world, there's a vault two floors underground, guarded by layer after layer of security. You've rented an office in the same building.",
    steps: [
      { when: "Two years before: The office", setup: "To learn the vault, you need to be allowed inside it.",
        opts: [
          { id: "a", t: "Pose as a diamond dealer and rent an office", s: "With your own box in the vault", cost: 0, r: "You get a box, a pass and years of visits." },
          { id: "b", t: "Get a job as security", s: "Learn it from the inside", cost: 20000000, r: "background checks get in the way." },
          { id: "c", t: "Study it from outside", s: "Never show your face", cost: 40000000, r: "you never learn how the sensors work." } ],
        truth: "The ringleader posed as a diamond dealer and rented an office in the building, which gave him access to a box in the vault." },
      { when: "The weekend: The vault", setup: "There are cameras, heat and motion sensors, a magnetic door alarm and a huge combination lock.",
        opts: [
          { id: "a", t: "Beat each layer one by one", s: "Planned over years", cost: 0, r: "One by one, the protections are beaten." },
          { id: "b", t: "Cut the power to the building", s: "Kill everything at once", cost: 60000000, r: "a power cut is its own alarm." },
          { id: "c", t: "Tunnel in", s: "Skip the door", cost: 80000000, r: "two floors of concrete." } ],
        truth: "Over the weekend the gang got past the vault's many layers of security." },
      { when: "Inside: The boxes", setup: "There are about 160 safe-deposit boxes.",
        opts: [
          { id: "a", t: "Open as many as you can", s: "All weekend", cost: 0, r: "More than 100 boxes are emptied, and the floor is ankle-deep in loot." },
          { id: "b", t: "Only the dealers you know are rich", s: "Targeted", cost: 40000000, r: "you miss the anonymous boxes." },
          { id: "c", t: "Just your target's box", s: "In and out", cost: 90000000, r: "you leave the rest of a fortune." } ],
        truth: "The thieves emptied more than 100 safe-deposit boxes." },
      { when: "Monday: The rubbish", setup: "You've got bags of rubbish from the job and from the place you stayed.",
        opts: [
          { id: "a", t: "Dump it in a wood by the motorway", s: "Get rid of it on the way home", cost: 0, r: "The man who owns the wood finds it, and it's full of clues, including a receipt." },
          { id: "b", t: "Burn it", s: "Leave nothing", cost: 0, r: "the trail goes nowhere." },
          { id: "c", t: "Take it all home", s: "Deal with it later", cost: 30000000, r: "it's evidence in your own house." } ],
        truth: "Rubbish from the job was dumped in a small wood beside a motorway. The landowner reported it, and police found clues pointing to the ringleader." },
      { when: "Days later: Going back", setup: "You still have an office in the building.",
        opts: [
          { id: "a", t: "Go back to your office", s: "Act normal", cost: 0, r: "Detectives are waiting. You're arrested, but the diamonds stay hidden." },
          { id: "b", t: "Never go back", s: "Disappear", cost: 0, r: "they come looking for you anyway." },
          { id: "c", t: "Send someone to clear it", s: "Stay away yourself", cost: 0, r: "they follow your friend to you." } ],
        truth: "The ringleader was arrested when he returned to the building, and later convicted. The loot, estimated at over $100 million, has never been recovered." }
    ],
    identify: { options: ["The Antwerp Diamond Centre heist (2003)", "The Brussels Airport diamond heist (2013)", "The Harry Winston robbery (2008)", "The Hatton Garden heist (2015)"],
      clues: ["It happened in Belgium in February 2003.", "A bag of rubbish gave the gang away."] },
    bonus: { pre: "...in the rubbish was a receipt for a half-eaten", post: "...", answer: "sandwich", accept: ["sandwich"] },
    ending: "Over a weekend in February 2003 a gang led by Leonardo Notarbartolo emptied more than 100 boxes in the vault of the Antwerp Diamond Centre. Rubbish dumped by a motorway led police to him, but the loot, estimated at over $100 million, has never been found."
  },
  {
    id: "securitas2006", codename: "Too Much", brief: "Big one. Maybe too big.",
    stake: { label: "The take", start: 207000000, unit: "money", cur: "£", headline: "You walked away with {v}." },
    story: "Your crew is inside a cash depot in Kent in the middle of the night. There are cages of banknotes as far as you can see, more than £200 million.",
    steps: [
      { when: "Planning: The disguises", setup: "Everyone in the depot will see your faces.",
        opts: [
          { id: "a", t: "Professional prosthetic make-up", s: "Change your faces completely", cost: 0, r: "A make-up studio, told it's for a show, gives you new faces." },
          { id: "b", t: "Balaclavas", s: "Simple", cost: 0, r: "you look like exactly what you are." },
          { id: "c", t: "No disguise", s: "Move fast", cost: 0, r: "the cameras get everything." } ],
        truth: "Some of the gang wore professional prosthetic disguises from a make-up studio that didn't know what they were for." },
      { when: "2am: The truck", setup: "There's far more money than you planned for.",
        opts: [
          { id: "a", t: "Fill your one lorry", s: "Stick to the plan", cost: 154000000, r: "It's full long before the cages are empty. You leave £154 million behind." },
          { id: "b", t: "Bring a second lorry", s: "Call for more wheels", cost: 100000000, r: "the second lorry takes too long to arrive." },
          { id: "c", t: "Pack it tighter", s: "Squeeze more in", cost: 140000000, r: "you gain a few million and lose minutes." } ],
        truth: "The gang loaded almost £53 million into their lorry and had to leave about £154 million behind because there was no room." },
      { when: "Hours later: The vehicles", setup: "Your getaway vehicles have to be ditched.",
        opts: [
          { id: "a", t: "Abandon them in a hurry", s: "Get rid of them fast", cost: 1300000, r: "The vehicles are found. One still has £1.3 million inside." },
          { id: "b", t: "Burn them properly", s: "Leave no trace", cost: 0, r: "burnt wrecks, nothing more." },
          { id: "c", t: "Keep driving them", s: "They're clean", cost: 5000000, r: "cameras pick them up on the motorway." } ],
        truth: "Most of the getaway vehicles were found within a week. One contained £1.3 million." },
      { when: "Days later: The stash", setup: "You need somewhere to hide tens of millions in cash.",
        opts: [
          { id: "a", t: "A lock-up on an industrial estate", s: "Out of the way", cost: 7000000, r: "Police raid it and find millions." },
          { id: "b", t: "Split it across many places", s: "Don't put it all in one spot", cost: 2000000, r: "one or two stashes are found." },
          { id: "c", t: "Bury it in the countryside", s: "Nobody digs there", cost: 0, r: "it stays buried, for now." } ],
        truth: "Police recovered several million pounds from premises in Welling, south-east London." },
      { when: "The months after: The rest", setup: "Arrests are mounting.",
        opts: [
          { id: "a", t: "Hold your nerve", s: "Say nothing", cost: 12700000, r: "More arrests, more cash found. But tens of millions are never recovered." },
          { id: "b", t: "Flee abroad with what you can", s: "Run", cost: 5000000, r: "some of you get away." },
          { id: "c", t: "Hand some back for a deal", s: "Cut your losses", cost: 25000000, r: "the deal costs you far more than you hoped." } ],
        truth: "Over 30 people were arrested and several convicted. About £21 million was recovered in total, but around £32 million has never been found." }
    ],
    identify: { options: ["The Securitas depot robbery, Tonbridge (2006)", "The Brink's-Mat robbery (1983)", "The Northern Bank robbery (2004)", "The Västberga helicopter robbery (2009)"],
      clues: ["It happened in Tonbridge, Kent, in February 2006.", "The gang left £154 million behind."] },
    bonus: { pre: "...the depot belonged to the security firm", post: "...", answer: "Securitas", accept: ["securitas"] },
    ending: "On 21 and 22 February 2006 a gang held the manager of the Securitas depot in Tonbridge, Kent, and his family hostage and stole almost £53 million, the UK's biggest cash robbery. They left £154 million behind. About £21 million was recovered."
  },
  {
    id: "graff2009", codename: "Makeover", brief: "Two hours in make-up. Two minutes in the shop.",
    stake: { label: "The take", start: 40000000, unit: "money", cur: "£", headline: "You walked away with {v}." },
    story: "There's a famous diamond shop on one of London's poshest shopping streets. It's an August afternoon. You've got an appointment, of sorts.",
    steps: [
      { when: "That morning: The faces", setup: "You know the shop is covered in cameras, and you're not planning on wearing masks.",
        opts: [
          { id: "a", t: "Get professional prosthetic make-up", s: "Tell the artist it's for a music video", cost: 0, r: "Four hours in the chair, and your own mother wouldn't know you." },
          { id: "b", t: "Wear masks", s: "Simple", cost: 15000000, r: "nobody lets a man in a mask into a jeweller's." },
          { id: "c", t: "Hats and sunglasses", s: "Low effort", cost: 10000000, r: "the cameras catch your faces." } ],
        truth: "The two robbers had their faces changed with latex prosthetics and wigs by a make-up artist who was told it was for a music video." },
      { when: "4:40pm: Arriving", setup: "You need to look like customers.",
        opts: [
          { id: "a", t: "Arrive by taxi in sharp suits", s: "Like any wealthy customer", cost: 0, r: "The doors open for two well-dressed gentlemen." },
          { id: "b", t: "Pull up in your getaway car", s: "Save time later", cost: 10000000, r: "the car is filmed outside." },
          { id: "c", t: "Walk in off the street", s: "Casual", cost: 5000000, r: "the doorman isn't convinced." } ],
        truth: "The two men arrived at the shop by taxi, smartly dressed in suits." },
      { when: "Inside: Two minutes", setup: "There are 40-odd pieces of jewellery in the cases.",
        opts: [
          { id: "a", t: "Have the shop assistant fill a bag", s: "She knows where everything is", cost: 0, r: "43 pieces go into the bag in minutes." },
          { id: "b", t: "Smash the cases yourselves", s: "Don't rely on anyone", cost: 10000000, r: "it's slow and you miss the best pieces." },
          { id: "c", t: "Just the single most valuable necklace", s: "In and out", cost: 36000000, r: "you leave almost everything." } ],
        truth: "The robbers forced a shop assistant to fill a bag with 43 pieces of jewellery." },
      { when: "Outside: The getaway", setup: "The street is busy, and the police will be there fast.",
        opts: [
          { id: "a", t: "Switch cars several times, with a van blocking the road", s: "Lose any chase", cost: 0, r: "Car after car, and the trail goes cold." },
          { id: "b", t: "One fast car", s: "Just floor it", cost: 20000000, r: "a police helicopter follows you." },
          { id: "c", t: "Walk into the crowds", s: "Disappear on foot", cost: 15000000, r: "a bag of jewels gets noticed." } ],
        truth: "They escaped using a series of getaway cars, with a van used to block traffic behind them." },
      { when: "In a hurry: The mistake", setup: "You're switching cars fast.",
        opts: [
          { id: "a", t: "Just get out and move", s: "Seconds matter", cost: 0, r: "You leave a mobile phone behind. It leads police to the whole gang, but not to the jewels." },
          { id: "b", t: "Check you've got everything", s: "Ten seconds", cost: 0, r: "nothing left behind." },
          { id: "c", t: "Burn the car", s: "Destroy it all", cost: 0, r: "the smoke draws attention, but the evidence is gone." } ],
        truth: "A mobile phone left in a switch car led police to the gang, who were convicted. The jewels have never been recovered." }
    ],
    identify: { options: ["The Graff Diamonds robbery, London (2009)", "The Harry Winston robbery, Paris (2008)", "The Knightsbridge vault robbery (1987)", "The Carlton Hotel jewel robbery (2013)"],
      clues: ["It happened in London's West End in August 2009.", "The robbers wore professional prosthetic make-up."] },
    bonus: { pre: "...the shop was on New", post: " Street in Mayfair...", answer: "Bond", accept: ["bond"] },
    ending: "On 6 August 2009 two men in professional disguises robbed Graff Diamonds on New Bond Street of jewellery worth nearly £40 million. A phone left in a getaway car led police to the gang, but the jewels have never been found."
  }
);
