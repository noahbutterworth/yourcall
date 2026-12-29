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
