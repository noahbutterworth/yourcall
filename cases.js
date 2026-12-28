// Your Call Daily: case files. Day 1 is the first case, day 2 the second, and so on.
// To add more days, append new cases to the end of YC_CASES_ALL (never reorder or remove old ones).
// Option "a" is what really happened. Its cost can be above 0 when history got it wrong.
const ORIGINAL_CASES = [
  {
    id: "shackleton", codename: "Trapped", brief: "This one's cold. Properly, bone-achingly cold.",
    stake: { label: "Men alive", start: 28, unit: "men", headline: "You brought {v} of 28 men home." },
    story: "You lead 27 men on an expedition to the far south. Your ship gets stuck fast in the sea ice, hundreds of kilometres from land. No radio can reach anyone. Nobody knows where you are.",
    steps: [
      { when: "Month 1 · Frozen in", setup: "The ship is locked solid in the ice. The long polar winter is coming, and land is very far away.",
        opts: [
          { id: "a", t: "Stay aboard", s: "Live on the ship and drift with the ice until spring", cost: 0, r: "The ship keeps everyone warm and fed through the dark months." },
          { id: "b", t: "Abandon ship", s: "Load the sledges and walk for land", cost: 6, r: "Hauling over broken ice in the winter dark, six men don't make it." },
          { id: "c", t: "Send a small party for help", s: "Four of your fittest set off on foot", cost: 4, r: "The party vanishes into the ice and is never seen again." } ],
        truth: "The real crew stayed aboard and drifted with the ice for about ten months, through the whole polar winter." },
      { when: "Month 10 · The ship is gone", setup: "The ice crushes the ship and she sinks. You're camped on the ice with three heavy lifeboats. Dragging them gets you barely a couple of kilometres a day.",
        opts: [
          { id: "a", t: "Make camp", s: "Stop and let the drifting ice carry you north", cost: 0, r: "The men rest and save their strength while the ice does the work." },
          { id: "b", t: "Keep marching", s: "Drag the boats towards land, however slowly", cost: 4, r: "Hauling tonne-heavy boats wrecks the men. Four collapse and never recover." },
          { id: "c", t: "Leave the boats", s: "Walk light and fast towards land", cost: 10, r: "When the ice opens up there is no way across. Ten men are stranded." } ],
        truth: "After two marches that went almost nowhere, they set up camp on a large ice floe and let it carry them north for months." },
      { when: "Month 15 · The ice is breaking", setup: "The floe under your camp is cracking apart. Open water is all around you, full of drifting chunks of ice.",
        opts: [
          { id: "a", t: "Launch the boats", s: "Take to the freezing sea in three small open boats", cost: 0, r: "A brutal week at sea, but every boat reaches land." },
          { id: "b", t: "Stay on the floe", s: "Hang on and hope it holds", cost: 8, r: "The floe splits in the night. Eight men go into the water." },
          { id: "c", t: "Split up", s: "Send one boat ahead and keep two on the ice", cost: 5, r: "The lone boat is lost in a storm with five men aboard." } ],
        truth: "They launched all three lifeboats and spent about a week at sea before landing on a bare island, their first solid ground in over a year." },
      { when: "Month 15 · A bare island", setup: "You're on a freezing island where no ship ever passes. Food is running low. The nearest whaling station is 1,300 km away across the roughest sea on Earth.",
        opts: [
          { id: "a", t: "Sail for help", s: "Take 5 men in a 7-metre lifeboat", cost: 0, r: "Sixteen days of hell in an open boat, but you make it across." },
          { id: "b", t: "Wait together", s: "Ration the food and hope someone searches", cost: 12, r: "No ship comes. By spring, twelve men have died of cold and hunger." },
          { id: "c", t: "Everyone sails", s: "Cram all 28 men into the three boats", cost: 9, r: "The smaller boats are swamped in the first big storm." } ],
        truth: "The leader and five men sailed a 7-metre lifeboat for 16 days and reached the island with the whaling station." },
      { when: "Month 16 · The wrong side", setup: "You've landed on the wrong side of the island. The whaling station is on the far coast. The boat is wrecked and the men are exhausted.",
        opts: [
          { id: "a", t: "Cross the mountains", s: "Climb over the island's unmapped peaks on foot", cost: 0, r: "36 hours without sleep, and you walk into the whaling station." },
          { id: "b", t: "Sail around the coast", s: "Risk the sea again in the battered boat", cost: 6, r: "The boat breaks up. Back on the other island, six men die waiting." },
          { id: "c", t: "Rest first", s: "Recover for a few weeks, then decide", cost: 3, r: "The delay is too long for three of the men waiting to be rescued." } ],
        truth: "Three of them crossed the island's unmapped mountains on foot in about 36 hours and walked into the whaling station." }
    ],
    identify: { options: ["Shackleton's Endurance expedition (1914–16)", "Scott's Terra Nova expedition (1910–13)", "The lost Franklin expedition (1845–48)", "The Kon-Tiki voyage (1947)"],
      clues: ["It happened while the First World War was raging back home.", "The ship was called Endurance."] },
    bonus: { pre: "...the 7-metre lifeboat that sailed 1,300 km for help was named the", post: ", after one of the expedition's backers...", answer: "James Caird", accept: ["james caird", "the james caird"] },
    ending: "Every one of Shackleton's 28 men survived. In August 1916, he came back for the 22 men left on Elephant Island."
  },
  {
    id: "apollo13", codename: "The Bang", brief: "Long-distance call, this one. Very long distance.",
    stake: { label: "Life support", start: 100, unit: "%", headline: "Life support held at {v}%." },
    story: "You're one of three people in a spacecraft, 300,000 km from home. There's a loud bang. Warning lights are everywhere, and something is venting out into space.",
    steps: [
      { when: "Hour 56 · The bang", setup: "The main craft is losing power and oxygen fast. Docked to it is a smaller craft, built to keep two people alive for about two days.",
        opts: [
          { id: "a", t: "Move into the small craft", s: "Use it as a lifeboat for all three of you", cost: 0, r: "Cramped and cold, but you can breathe." },
          { id: "b", t: "Stay and fix it", s: "Hunt for the fault in the main craft", cost: 40, r: "The oxygen runs low long before you find the problem." },
          { id: "c", t: "Split up", s: "Two in the small craft, one stays to work", cost: 20, r: "Running both craft drains everything twice as fast." } ],
        truth: "The real crew shut down the main craft and moved into the smaller one, using it as a lifeboat." },
      { when: "Hour 57 · Which way home?", setup: "You could fire the main engine and turn straight back, but the explosion may have damaged it. Or you could loop around the Moon.",
        opts: [
          { id: "a", t: "Swing around the Moon", s: "Let its gravity slingshot you home", cost: 0, r: "Slower, but it doesn't depend on a damaged engine." },
          { id: "b", t: "Turn straight back", s: "Fire the main engine and head home now", cost: 30, r: "The engine sputters. You're left on a wild path with far less margin." },
          { id: "c", t: "Hold and conserve", s: "Do nothing until you understand the damage", cost: 15, r: "Every hour of drifting puts home further out of reach." } ],
        truth: "Mission Control didn't trust the damaged main engine, so the craft looped around the Moon and used its gravity to head home." },
      { when: "Hour 79 · Behind the Moon", setup: "You're on the way home, but it's slow and supplies are tight. You could fire the small craft's engine to speed up, using precious fuel.",
        opts: [
          { id: "a", t: "Fire the engine", s: "Burn now and get home hours sooner", cost: 0, r: "The burn shaves hours off the trip." },
          { id: "b", t: "Coast home", s: "Save the fuel and take the slow route", cost: 15, r: "The slow route leaves you short of water and power at the end." },
          { id: "c", t: "Burn it all", s: "Empty the tank for maximum speed", cost: 25, r: "You overshoot your path and burn more fuel fixing it." } ],
        truth: "Shortly after rounding the Moon, the crew fired the small craft's engine to speed up the trip home." },
      { when: "Day 3 · Running out of air", setup: "Carbon dioxide is building up. The spare filters from the main craft are square, but the small craft's holder is round.",
        opts: [
          { id: "a", t: "Build an adapter", s: "Make one from bits and pieces on board", cost: 0, r: "Ugly, but it works. The air clears." },
          { id: "b", t: "Move back to the main craft", s: "Breathe there, even though its power is almost gone", cost: 30, r: "You burn power you'll need to get through re-entry." },
          { id: "c", t: "Breathe slowly", s: "Rest, move as little as possible and ride it out", cost: 20, r: "It buys hours, not days. Headaches and confusion set in." } ],
        truth: "Engineers on the ground worked out a fix, and the crew built an adapter from cardboard, plastic bags and duct tape." },
      { when: "Day 4 · Coming home", setup: "You have to restart the freezing main capsule for re-entry, but its batteries are low. Turning it on early drains them.",
        opts: [
          { id: "a", t: "Power up late", s: "Save the batteries for the last few hours", cost: 0, r: "Just enough power left when it counts." },
          { id: "b", t: "Power up early", s: "Check every system well before re-entry", cost: 25, r: "The batteries are nearly flat by the time you hit the atmosphere." },
          { id: "c", t: "Skip the checks", s: "Switch on at the last second and hope", cost: 15, r: "A system you didn't check fails at the worst moment." } ],
        truth: "The main capsule stayed powered down until the final hours, then was brought back to life with a power-saving checklist written on the ground." }
    ],
    identify: { options: ["Apollo 13 (1970)", "Apollo 1 (1967)", "Soyuz 11 (1971)", "Gemini 8 (1966)"],
      clues: ["It was meant to be the third crewed Moon landing.", "Its commander was Jim Lovell."] },
    bonus: { pre: "...the lunar module the crew used as a lifeboat had the call sign", post: ". Over.", answer: "Aquarius", accept: ["aquarius"] },
    ending: "Jim Lovell, Jack Swigert and Fred Haise splashed down safely in the Pacific on 17 April 1970."
  },
  {
    id: "cuba", codename: "The Line in the Sea", brief: "Grab a coffee. This one goes all the way to the top.",
    stake: { label: "Chance of peace", start: 100, unit: "%", headline: "The chance of peace held at {v}%." },
    story: "You lead a superpower. Spy photos show your rival building nuclear missile sites on an island just off your coast. Once they're ready, your cities could be hit within minutes.",
    steps: [
      { when: "Day 1 · The photos", setup: "Your generals want air strikes before the missiles are ready. Others want a show of force without firing a shot.",
        opts: [
          { id: "a", t: "Blockade the island", s: "Use your navy to stop more weapons arriving", cost: 0, r: "Firm, but it leaves your rival room to back down." },
          { id: "b", t: "Bomb the sites", s: "Destroy the missiles now", cost: 40, r: "Some missiles survive the strikes, and your rival is pushed towards war." },
          { id: "c", t: "Talk in secret", s: "Keep it quiet and negotiate", cost: 15, r: "The sites get finished while you talk." } ],
        truth: "The real leader chose a naval blockade, called a 'quarantine', instead of air strikes." },
      { when: "Day 9 · The line in the sea", setup: "Your rival's ships are sailing towards your blockade line. Your navy is ready.",
        opts: [
          { id: "a", t: "Hold and wait", s: "Give them time to turn around", cost: 0, r: "Tense hours, and then the ships slow down." },
          { id: "b", t: "Fire on the first ship", s: "Show them the line is real", cost: 40, r: "A sinking ship with hundreds aboard. Now both sides are at war footing." },
          { id: "c", t: "Board every ship", s: "Stop and search them by force", cost: 25, r: "A fight breaks out on deck, and each side blames the other." } ],
        truth: "They held the line and waited. Several of the rival's ships stopped or turned back before reaching it." },
      { when: "Day 11 · Two letters", setup: "Your rival writes offering to remove the missiles if you promise never to invade the island. The next day, a tougher letter demands more.",
        opts: [
          { id: "a", t: "Answer the first letter", s: "Accept that offer and ignore the second", cost: 0, r: "You give your rival a way out they've already offered." },
          { id: "b", t: "Answer the tough letter", s: "Deal with the bigger demands", cost: 15, r: "Talks drag on while the missiles get closer to ready." },
          { id: "c", t: "Send an ultimatum", s: "Remove them in 24 hours or else", cost: 30, r: "Your rival can't back down in public without looking weak." } ],
        truth: "The real leader replied to the first, softer letter and treated the second as if it had never arrived." },
      { when: "Day 12 · A plane goes down", setup: "One of your spy planes is shot down over the island and the pilot is killed. Your military expected to strike back if this happened.",
        opts: [
          { id: "a", t: "Hold fire", s: "Don't let it spiral", cost: 0, r: "Painful, but the talks survive." },
          { id: "b", t: "Strike the site that fired", s: "Answer force with force", cost: 40, r: "Your rival's commanders on the island fire back." },
          { id: "c", t: "Invade the island", s: "End the threat for good", cost: 50, r: "Your troops land, and they aren't ready for the weapons waiting for them." } ],
        truth: "The real leader decided not to retaliate, even though the pilot had been killed." },
      { when: "Day 12 · The deal", setup: "Your rival also wants you to remove your own missiles from a country on their border. Doing it in public would look like a climbdown.",
        opts: [
          { id: "a", t: "Agree in secret", s: "Remove them later, as long as it stays quiet", cost: 0, r: "Both sides get to say they won." },
          { id: "b", t: "Refuse", s: "Never trade away your own missiles", cost: 25, r: "The talks collapse on the brink." },
          { id: "c", t: "Agree in public", s: "Announce the trade openly", cost: 10, r: "Peace holds, but your allies feel betrayed." } ],
        truth: "In private, the leader's brother promised the rival's ambassador the missiles would go, as long as it was never part of the public deal." }
    ],
    identify: { options: ["The Cuban Missile Crisis (1962)", "The Berlin Blockade (1948)", "The Able Archer scare (1983)", "The Suez Crisis (1956)"],
      clues: ["It lasted thirteen days.", "The two leaders were Kennedy and Khrushchev."] },
    bonus: { pre: "...the U-2 pilot shot down over Cuba on 27 October was Major Rudolf", post: "...", answer: "Anderson", accept: ["anderson", "rudolf anderson", "major anderson", "rudolf anderson jr", "anderson jr"] },
    ending: "The Soviet Union removed its missiles from Cuba. Months later, the US quietly removed its missiles from Turkey."
  },
  {
    id: "apollo11", codename: "The Descent", brief: "Keep one eye on the fuel gauge. Trust me.",
    stake: { label: "Landing chance", start: 100, unit: "%", headline: "Landing chance held at {v}%." },
    story: "You and one other pilot are flying a fragile craft down to a dusty, airless surface. Your fuel is limited, your computer is primitive, and millions of people are listening in.",
    steps: [
      { when: "Minute 5 · Alarms", setup: "Partway down, the computer flashes alarm codes you never saw in training, again and again.",
        opts: [
          { id: "a", t: "Keep going", s: "Trust the ground team if they say it's safe", cost: 0, r: "The computer is overloaded, but it's still doing the important jobs." },
          { id: "b", t: "Abort", s: "Fire the escape engine and get out", cost: 50, r: "You're safe, but the landing never happens." },
          { id: "c", t: "Restart the computer", s: "Clear the errors and start over", cost: 30, r: "It goes dark at exactly the wrong moment." } ],
        truth: "The ground team worked out the computer was overloaded but still doing its key jobs, and called 'Go'. The descent continued." },
      { when: "Minute 10 · Boulders", setup: "The autopilot is steering you towards a crater full of boulders the size of cars.",
        opts: [
          { id: "a", t: "Take manual control", s: "Fly past the boulders yourself", cost: 0, r: "You skim over the crater, looking for flat ground." },
          { id: "b", t: "Let the computer land", s: "It's flying the planned course", cost: 40, r: "A leg lands on a boulder and the craft tips." },
          { id: "c", t: "Hover and wait", s: "See if a clear spot appears", cost: 20, r: "Hovering burns fuel you don't have." } ],
        truth: "The commander took manual control and flew past the boulder field, looking for a clear spot." },
      { when: "Minute 12 · Fuel warning", setup: "The ground calls out that fuel is running very low. You still haven't found a safe place to land.",
        opts: [
          { id: "a", t: "Keep searching", s: "Find a spot in the seconds you have left", cost: 0, r: "There. Flat ground. Contact." },
          { id: "b", t: "Abort now", s: "Don't risk running dry", cost: 40, r: "You make it out alive, but you never touch the surface." },
          { id: "c", t: "Drop where you are", s: "Put it down on rough ground", cost: 25, r: "A hard landing bends a leg and damages the craft." } ],
        truth: "The commander kept looking and set the craft down with very little fuel to spare." },
      { when: "Hour 1 · Safely down", setup: "The plan says you sleep for several hours before going outside. But you're both wide awake.",
        opts: [
          { id: "a", t: "Go out early", s: "Ask to skip the rest period", cost: 0, r: "The whole world gets to watch, live." },
          { id: "b", t: "Stick to the plan", s: "Rest first, then go outside", cost: 5, r: "Nobody sleeps, and you lose hours outside." },
          { id: "c", t: "Stay inside", s: "Don't risk the walk at all", cost: 30, r: "The mission counts, but the pictures never happen." } ],
        truth: "The crew asked to skip the rest period, and stepped outside hours earlier than planned." },
      { when: "Before take-off · A broken switch", setup: "Back inside, you find a broken switch for the circuit that arms the engine you need to leave.",
        opts: [
          { id: "a", t: "Improvise", s: "Push the switch in with a felt-tip pen", cost: 0, r: "The circuit closes. You're going home." },
          { id: "b", t: "Wait for instructions", s: "Let the ground team find a workaround", cost: 10, r: "They find a fix, but you lift off late with less margin." },
          { id: "c", t: "Force it", s: "Jam it in with your fingers", cost: 25, r: "The stub snaps off completely." } ],
        truth: "The second pilot pushed a felt-tip pen into the broken switch to close the circuit, and they lifted off on time." }
    ],
    identify: { options: ["Apollo 11 (1969)", "Apollo 12 (1969)", "Apollo 15 (1971)", "Apollo 17 (1972)"],
      clues: ["No human had ever landed there before.", "The commander was Neil Armstrong."] },
    bonus: { pre: "...while the lander was on the surface, Michael Collins circled overhead alone in the command module", post: ". Do you copy?", answer: "Columbia", accept: ["columbia"] },
    ending: "Neil Armstrong and Buzz Aldrin landed on the Moon on 20 July 1969, and made it home with Michael Collins."
  }
];

const NEW_CASES = [
  {
    id: "titanic", codename: "Full Steam", brief: "Lovely night for it. Flat calm, no moon. Bit nippy.",
    stake: { label: "People alive", start: 2224, unit: "people", headline: "{v} of 2,224 people survived." },
    story: "You're in charge of the biggest, fastest ship on the sea, on her very first voyage. 2,224 people on board. The night is flat calm, clear and freezing.",
    steps: [
      { when: "Night 4 · Ice warnings", setup: "Messages have come in all day from other ships warning of ice ahead. You're making good time, and everyone wants a fast crossing.",
        opts: [
          { id: "a", t: "Keep up speed", s: "It's a clear night. The lookouts will see anything coming", cost: 300, r: "You stay quick. That's going to matter." },
          { id: "b", t: "Slow right down", s: "Arrive late, arrive safe", cost: 0, r: "you crawl through the ice field and dock a day late. Lots of moaning. Nobody dies." },
          { id: "c", t: "Double the lookouts", s: "Keep the speed, but more eyes up top", cost: 150, r: "you spot the ice a bit sooner, but at that speed it's still not soon enough." } ],
        truth: "The real ship kept close to full speed through the night, even after several ice warnings that day." },
      { when: "11:40 pm · Iceberg dead ahead", setup: "The lookout rings the bell three times. An iceberg, straight ahead, seconds away. You have one order to give.",
        opts: [
          { id: "a", t: "Turn hard and reverse the engines", s: "Try to steer round it", cost: 300, r: "The ship swings, but the berg scrapes down her side and opens her up." },
          { id: "b", t: "Hit it head-on", s: "Take it on the nose", cost: 50, r: "you smash the bow in and flood the front, but she stays afloat. Probably." },
          { id: "c", t: "Turn, but keep the engines full ahead", s: "Keep the speed so she steers better", cost: 200, r: "you nearly clear it. Nearly." } ],
        truth: "The officer on watch ordered a hard turn and the engines were stopped and reversed. The ship turned, but the iceberg scraped along her side below the waterline." },
      { when: "Midnight · She's going to sink", setup: "The ship's designer checks the damage and tells you she'll sink within a couple of hours. There aren't enough lifeboats for everyone.",
        opts: [
          { id: "a", t: "Keep it calm and quiet", s: "Start loading the boats without causing a panic", cost: 300, r: "Calm, yes. But lots of people don't believe it's serious and won't get in." },
          { id: "b", t: "Tell everyone the truth", s: "Make it very clear the ship is going down", cost: 100, r: "there's panic on deck, but the boats fill up fast." },
          { id: "c", t: "Keep people below to stay warm", s: "Wait until help is closer", cost: 500, r: "by the time you bring them up, it's far too late." } ],
        truth: "No general alarm was raised. Many passengers didn't believe the ship could sink, and early on plenty refused to get into the boats." },
      { when: "12:45 am · The first lifeboat", setup: "The first lifeboat is ready to go. It can hold 65 people. Only a couple of dozen are willing to get in.",
        opts: [
          { id: "a", t: "Lower it anyway", s: "Get the boats moving", cost: 400, r: "Off it goes, more than half empty. The next few aren't much better." },
          { id: "b", t: "Wait until it's full", s: "Round people up, even if it's slow", cost: 50, r: "it takes longer, but every seat gets used." },
          { id: "c", t: "Hold the boats back", s: "Wait until a rescue ship is in sight", cost: 500, r: "the ship tilts too far to launch half of them." } ],
        truth: "The first lifeboat lowered carried fewer than 30 people. It had room for 65." },
      { when: "1:00 am · Lights on the horizon", setup: "Your officers can see another ship's lights, maybe 10 miles away. Your radio calls aren't getting an answer from it.",
        opts: [
          { id: "a", t: "Fire distress rockets", s: "And keep calling by radio and lamp", cost: 214, r: "They see the rockets. They don't come." },
          { id: "b", t: "Row a lifeboat to the lights", s: "Go and fetch them in person", cost: 300, r: "it takes hours to row there, and the boat should have been full of passengers." },
          { id: "c", t: "Stop calling to save power", s: "Keep the lights on for the boats instead", cost: 600, r: "the rescue ship that's racing towards you loses track of where you are." } ],
        truth: "They fired eight white distress rockets and kept calling by radio. A ship nearby saw the rockets, but its radio operator had gone to bed and nobody went to help." }
    ],
    identify: { options: ["The sinking of the Titanic (1912)", "The sinking of the Lusitania (1915)", "The Andrea Doria collision (1956)", "The Costa Concordia wreck (2012)"],
      clues: ["It was the ship's first ever voyage.", "People said the ship was unsinkable."] },
    bonus: { pre: "...the ship that steamed through the ice to pick up the survivors was the", post: ". Over.", answer: "Carpathia", accept: ["carpathia", "the carpathia", "rms carpathia"] },
    ending: "About 1,500 people died when RMS Titanic sank on 15 April 1912. Around 710 were picked up by the Carpathia."
  },
  {
    id: "hudson", codename: "Both Engines", brief: "Short one, this. Very short. Don't blink.",
    stake: { label: "People aboard", start: 155, unit: "people", headline: "{v} of 155 people walked away." },
    story: "You're the captain of a passenger jet climbing out of New York. 155 people on board. Ninety seconds after take-off, something hits the plane. Hard.",
    steps: [
      { when: "Minute 1 · Birds", setup: "A flock of geese hits both engines. They both lose power. You're about 850 metres up, over one of the busiest cities on Earth.",
        opts: [
          { id: "a", t: "Take the controls", s: "Fly it yourself and let your co-pilot work the restart checklist", cost: 0, r: "Your hands, your plane. Your co-pilot gets to work." },
          { id: "b", t: "Both work on the engines", s: "Restarting them is everything", cost: 50, r: "nobody's really flying while you both fiddle with switches." },
          { id: "c", t: "Climb", s: "Height buys time", cost: 80, r: "with no engines, climbing just burns off your speed." } ],
        truth: "The captain took the controls straight away, while his first officer worked through the engine restart checklist." },
      { when: "Minute 2 · Air traffic control", setup: "The controller offers you two runways: the airport you just left, or a smaller one in New Jersey. You're dropping fast.",
        opts: [
          { id: "a", t: "Neither", s: "Tell them you can't make it to a runway", cost: 0, r: "The controller goes quiet. You're committed now." },
          { id: "b", t: "Turn back to the airport", s: "Go back the way you came", cost: 120, r: "you come up short over the city." },
          { id: "c", t: "Try the New Jersey airport", s: "It's closer than it looks", cost: 140, r: "it's further than it looks." } ],
        truth: "Offered two airports, the captain told air traffic control they were going to land in the river." },
      { when: "Minute 3 · Coming down on the river", setup: "Below you is a wide, freezing river. Landing on water usually ends with the plane breaking apart.",
        opts: [
          { id: "a", t: "Slow, level and nose up", s: "Flaps out, wings flat, as gentle as you can", cost: 0, r: "A big splash, but the plane stays in one piece." },
          { id: "b", t: "Come in fast", s: "Speed keeps you in control", cost: 50, r: "you hit the water hard and the tail tears open." },
          { id: "c", t: "Aim for the shallows", s: "Land near the bank", cost: 40, r: "you clip something under the water." } ],
        truth: "He kept the wings level and the nose up, and touched down on the river at roughly 230 km/h." },
      { when: "After landing · Water coming in", setup: "The plane is floating, but water is coming in at the back. It's January and the river is close to freezing.",
        opts: [
          { id: "a", t: "Everyone out onto the wings", s: "Use the doors, the slides and the wings", cost: 0, r: "People stand on the wings, wet and freezing, while boats race over." },
          { id: "b", t: "Stay inside until boats arrive", s: "It's warmer in the cabin", cost: 40, r: "the cabin fills faster than the boats arrive." },
          { id: "c", t: "Swim for the shore", s: "It isn't that far", cost: 70, r: "it's much further in freezing water." } ],
        truth: "Passengers climbed out onto the wings and into slides that worked as rafts. Ferries and other boats arrived within minutes." },
      { when: "Minutes later · The cabin", setup: "Most people are out. The plane is sinking. You're the last crew member inside.",
        opts: [
          { id: "a", t: "Walk the whole cabin, twice", s: "Check every row before you leave", cost: 0, r: "Empty. Now you can go." },
          { id: "b", t: "Get out and count from the wing", s: "Direct things from outside", cost: 5, r: "one count comes up short." },
          { id: "c", t: "Leave with the last passenger", s: "You've seen enough", cost: 3, r: "someone asleep in the back row has a very bad day." } ],
        truth: "The captain walked the length of the sinking cabin twice to make sure nobody was left, before getting off himself." }
    ],
    identify: { options: ["US Airways Flight 1549, 'Miracle on the Hudson' (2009)", "Air France Flight 447 (2009)", "The Gimli Glider (1983)", "British Airways Flight 38 (2008)"],
      clues: ["The whole thing lasted under four minutes.", "It landed on a river in New York."] },
    bonus: { pre: "...'Mayday, mayday, mayday. Uh, this is", post: " fifteen thirty-nine, hit birds...'", answer: "Cactus", accept: ["cactus"] },
    ending: "Captain Chesley 'Sully' Sullenberger and First Officer Jeff Skiles landed on the Hudson on 15 January 2009. All 155 people on board survived."
  },
  {
    id: "lightbrigade", codename: "The Order", brief: "Bit of a strange one. Read the small print.",
    stake: { label: "Riders in the saddle", start: 670, unit: "riders", headline: "{v} of 670 riders still in the saddle." },
    story: "You command a brigade of light cavalry, about 670 riders. A rushed, handwritten order comes down from your general up on the hills. It's vague. The messenger is impatient.",
    steps: [
      { when: "Morning · The order", setup: "The order says to advance rapidly and stop the enemy carrying away some guns. From down in the valley, you can't see any guns being carried anywhere.",
        opts: [
          { id: "a", t: "Pass it on and follow it", s: "Orders are orders", cost: 100, r: "Off you go. Somewhere." },
          { id: "b", t: "Ride up the hill to look", s: "See what the general can see", cost: 0, r: "ten minutes later, you know exactly which guns he means." },
          { id: "c", t: "Refuse it", s: "Not until it makes sense", cost: 0, r: "you get court-martialled. Every one of your riders lives." } ],
        truth: "The real commander couldn't see any guns being taken from where he stood. He questioned the messenger, then passed the order on anyway." },
      { when: "Morning · Which guns?", setup: "You ask the messenger which guns. He waves his arm towards the far end of the valley. There are enemy guns down there, and more on the slopes on both sides.",
        opts: [
          { id: "a", t: "Charge straight down the valley", s: "Where he pointed", cost: 150, r: "Straight into guns on three sides." },
          { id: "b", t: "Take the heights on the right", s: "That's where guns were actually being taken", cost: 30, r: "you hit the right target, and lose far fewer." },
          { id: "c", t: "Wait for the infantry", s: "Cavalry against guns is madness", cost: 0, r: "the guns get carried off, and your riders live to moan about it." } ],
        truth: "Asked which guns, the messenger reportedly flung his arm towards the end of the valley, where an enemy battery sat with more guns on the slopes either side." },
      { when: "The charge begins", setup: "A few seconds in, the messenger suddenly gallops across the front of your line, shouting and waving at you.",
        opts: [
          { id: "a", t: "Ignore him and keep the line", s: "No stopping now", cost: 50, r: "He's hit by a shell. Whatever he wanted, it's gone." },
          { id: "b", t: "Halt and listen", s: "He might know something", cost: 0, r: "you stop to hear him out before the guns find their range." },
          { id: "c", t: "Follow him", s: "He's obviously going somewhere", cost: 20, r: "you swing towards the heights and dodge some of the fire." } ],
        truth: "As the charge began, the messenger galloped across the front of the brigade, shouting and waving. He was killed by a shell moments later. Nobody knows what he was trying to say." },
      { when: "Halfway down · Guns on three sides", setup: "You're under fire from the front and both sides. Men and horses are falling all around you.",
        opts: [
          { id: "a", t: "Keep charging", s: "Stopping now is worse", cost: 100, r: "On you go, into the smoke." },
          { id: "b", t: "Wheel round and retreat", s: "Get out before it's too late", cost: 40, r: "turning under fire is messy, but you save a lot of them." },
          { id: "c", t: "Scatter and ride for cover", s: "Every man for himself", cost: 60, r: "some make it, plenty don't." } ],
        truth: "The brigade kept going for well over a kilometre, under fire from both sides and the front." },
      { when: "Among the guns", setup: "You've reached the enemy guns and cut down the gunners. Enemy cavalry is massing beyond them. You can't hold this spot.",
        opts: [
          { id: "a", t: "Ride back the way you came", s: "Back up the same valley", cost: 75, r: "Back through the same guns, again." },
          { id: "b", t: "Push on through their cavalry", s: "Break through and loop round", cost: 120, r: "you run out of riders before you run out of enemy." },
          { id: "c", t: "Surrender the survivors", s: "Live to fight another day", cost: 20, r: "you're all prisoners, but most of you are alive." } ],
        truth: "They reached the guns but couldn't hold them, and the survivors rode back down the same valley under fire. Only about 195 were still on horseback afterwards." }
    ],
    identify: { options: ["The Charge of the Light Brigade (1854)", "Pickett's Charge (1863)", "The Battle of Isandlwana (1879)", "The Battle of Waterloo (1815)"],
      clues: ["It happened during the Crimean War.", "A famous poem says someone had blundered."] },
    bonus: { pre: "...the officer who carried the order, and died in the first minutes of the charge, was Captain Louis", post: "...", answer: "Nolan", accept: ["nolan", "louis nolan", "captain nolan", "captain louis nolan"] },
    ending: "Of about 670 men in the Light Brigade's charge at Balaclava on 25 October 1854, only around 195 were still mounted at the end. The order had most likely meant a different set of guns."
  },
  {
    id: "thaicave", codename: "The Flood", brief: "Bring a torch. And maybe a snorkel.",
    stake: { label: "Team alive", start: 13, unit: "people", headline: "{v} of 13 made it out." },
    story: "Twelve boys and their football coach went exploring in a cave after practice. The rain came early and the water rose behind them. You're in charge of getting them out.",
    steps: [
      { when: "Day 10 · Found", setup: "Divers find all 13 alive, about 4 km inside the cave, sitting on a muddy ledge. Long stretches between you and them are completely underwater.",
        opts: [
          { id: "a", t: "Leave them on the ledge for now", s: "Send in food, medics and divers to stay with them", cost: 0, r: "Fed, safe and dry, for now." },
          { id: "b", t: "Bring them straight out", s: "Every day they stay is a risk", cost: 6, r: "none of them can dive, and the cave is pitch black and full of water." },
          { id: "c", t: "Drill down to them", s: "Find a way in from the mountain above", cost: 2, r: "weeks of drilling, and you don't find them." } ],
        truth: "Two British divers found them about 4 km into the cave on a muddy ledge. Divers and a doctor stayed with them while a plan was made." },
      { when: "Day 12 · Monsoon on the way", setup: "Heavy rain is forecast. If the cave floods more, the ledge could go under.",
        opts: [
          { id: "a", t: "Pump the cave day and night", s: "And divert the water above", cost: 0, r: "The water level drops, slowly." },
          { id: "b", t: "Wait for the dry season", s: "It's only a few months away", cost: 5, r: "a few months is a long time on a muddy ledge." },
          { id: "c", t: "Start teaching them to swim", s: "Get them ready to leave themselves", cost: 3, r: "that's a lot to learn in the dark." } ],
        truth: "Huge pumps drained water from the cave around the clock, while teams on the mountain diverted streams away from it." },
      { when: "Day 15 · The air is going bad", setup: "Oxygen in their chamber is falling. More heavy rain is coming in a couple of days.",
        opts: [
          { id: "a", t: "Go now", s: "Before the rain arrives", cost: 0, r: "It's risky, but waiting is riskier." },
          { id: "b", t: "Keep waiting", s: "Pump in air and hold on", cost: 4, r: "the rain gets there first." },
          { id: "c", t: "Take the coach out first", s: "Test the route with an adult", cost: 1, r: "the boys panic without him." } ],
        truth: "With oxygen in the chamber falling and heavy rain forecast, they decided to start the rescue straight away." },
      { when: "Day 16 · Getting them through", setup: "The way out means hours of diving through tight, flooded, pitch-black passages. None of them has ever dived.",
        opts: [
          { id: "a", t: "Sedate them, and divers carry them out", s: "So nobody panics underwater", cost: 0, r: "Sounds mad. It works." },
          { id: "b", t: "Teach them to dive first", s: "A crash course, then out they go", cost: 5, r: "panic underwater in a tight squeeze is a killer." },
          { id: "c", t: "Pair each boy with one diver", s: "Swimming on their own, side by side", cost: 3, r: "it goes fine until the narrowest bit." } ],
        truth: "The boys were given an anaesthetic so they wouldn't panic, then expert divers guided each one out, strapped to a stretcher in places." },
      { when: "Day 18 · The last day", setup: "Eight boys are out. Four boys and the coach are left. The pumps are struggling and the water is rising.",
        opts: [
          { id: "a", t: "Bring all five out today", s: "Push the team to finish it", cost: 0, r: "Long day. Worth it." },
          { id: "b", t: "Rest the divers and go tomorrow", s: "Tired divers make mistakes", cost: 2, r: "overnight, the water rises." },
          { id: "c", t: "Leave the coach for last, on his own", s: "The boys first", cost: 1, r: "on his own, he doesn't make it." } ],
        truth: "On the third day of the rescue, the last four boys and their coach were brought out. All 13 survived." }
    ],
    identify: { options: ["The Tham Luang cave rescue, Thailand (2018)", "The Chilean mine rescue (2010)", "The Quecreek mine rescue (2002)", "The Floyd Collins cave rescue (1925)"],
      clues: ["They were a youth football team.", "It happened in Thailand."] },
    bonus: { pre: "...the boys' football team was called the", post: ". Over.", answer: "Wild Boars", accept: ["wild boars", "the wild boars", "wild boar"] },
    ending: "All 12 boys of the Wild Boars team and their coach were rescued from Tham Luang cave between 8 and 10 July 2018. Former Thai Navy diver Saman Kunan died during the operation."
  },
  {
    id: "chernobyl", codename: "The Test", brief: "Night shift, this one. Nobody likes the night shift.",
    stake: { label: "Reactor safety", start: 100, unit: "%", headline: "Reactor safety ended at {v}%." },
    story: "You're running the night shift at a huge power station. Tonight you've got to carry out a safety test that's already been put off once. Your boss wants it done.",
    steps: [
      { when: "Afternoon · The test is delayed", setup: "The grid needs the power, so the test gets pushed back by about ten hours. Now it'll be run by the night shift, who weren't expecting it.",
        opts: [
          { id: "a", t: "Run it tonight", s: "The night shift can handle it", cost: 20, r: "A tired crew, running a test they never prepared for." },
          { id: "b", t: "Postpone it", s: "Do it another day with the right team", cost: 0, r: "your boss is furious. The reactor is fine." },
          { id: "c", t: "Run it now anyway", s: "Ignore the grid and get it over with", cost: 5, r: "the right crew runs it, and the city has a power cut." } ],
        truth: "The test was put off for about ten hours because the grid needed power. The night shift, who hadn't prepared for it, ended up running it." },
      { when: "Night · Power crashes", setup: "Reactor power suddenly drops almost to nothing. To get it back up, you'd have to pull out far more control rods than the rules allow.",
        opts: [
          { id: "a", t: "Pull the rods out", s: "Get the power back and carry on", cost: 25, r: "Power creeps back up. The reactor is now very unstable." },
          { id: "b", t: "Abort the test", s: "Shut it down safely", cost: 0, r: "no test tonight. No disaster either." },
          { id: "c", t: "Wait it out", s: "Give it an hour to recover", cost: 5, r: "it doesn't recover, and you lose your nerve." } ],
        truth: "Power fell almost to nothing. To bring it back, operators pulled out far more control rods than the safety rules allowed." },
      { when: "Night · The safety systems", setup: "Several safety systems, including the emergency cooling, are switched off because the test plan says so.",
        opts: [
          { id: "a", t: "Leave them off", s: "It's in the plan", cost: 20, r: "The plan's the plan." },
          { id: "b", t: "Switch them back on", s: "Change the plan", cost: 5, r: "the test is ruined, but if things go wrong you've got a chance." },
          { id: "c", t: "Phone the bosses first", s: "Get it in writing", cost: 10, r: "you lose an hour on hold to Moscow." } ],
        truth: "Several safety systems, including the emergency core cooling, had been switched off as part of the test plan." },
      { when: "1:23 am · Start the test", setup: "Everything is ready. The reactor is in a strange, unstable state, but the readings look manageable.",
        opts: [
          { id: "a", t: "Start the test", s: "Let's get this done", cost: 20, r: "Power starts to climb." },
          { id: "b", t: "Stop", s: "Something feels wrong", cost: 0, r: "you go home with a bad feeling and a reactor still in one piece." },
          { id: "c", t: "Wake up the senior engineers", s: "Get a second opinion", cost: 5, r: "they're grumpy, but they spot the problem." } ],
        truth: "At 1:23 am, they started the test." },
      { when: "1:23 am · Power surging", setup: "Power suddenly starts rising very fast. Someone shouts. Your finger is over the emergency shutdown button.",
        opts: [
          { id: "a", t: "Hit the emergency shutdown", s: "It's what it's there for", cost: 15, r: "A design flaw makes it worse for a few seconds. That's all it takes." },
          { id: "b", t: "Do nothing", s: "Let the automatic systems handle it", cost: 20, r: "there aren't any left switched on." },
          { id: "c", t: "Run", s: "Evacuate the control room", cost: 15, r: "it goes up behind you." } ],
        truth: "As power surged, an operator pressed the emergency shutdown. A flaw in the control rods' design briefly made things worse, and the reactor exploded seconds later." }
    ],
    identify: { options: ["The Chernobyl disaster (1986)", "Three Mile Island (1979)", "Fukushima (2011)", "The Windscale fire (1957)"],
      clues: ["It happened in Soviet Ukraine.", "A whole city nearby was evacuated, and it's still empty."] },
    bonus: { pre: "...the workers' city a few kilometres away, evacuated a day and a half later and never lived in again, was", post: ".", answer: "Pripyat", accept: ["pripyat", "pripiat", "prypiat"] },
    ending: "Reactor 4 at Chernobyl exploded at 1:23 am on 26 April 1986. It was the worst nuclear disaster in history."
  },
  {
    id: "dunkirk", codename: "The Beach", brief: "Bit of a crowd on this one. Hope you like boats.",
    stake: { label: "Army brought home", start: 100, unit: "%", headline: "{v}% of the army made it home." },
    story: "You're in charge of an army that's been pushed back to the sea. Hundreds of thousands of men are stuck on open beaches. The enemy is closing in. Home is across the water.",
    steps: [
      { when: "Day 1 · Trapped", setup: "You're cut off. The enemy is closing from three sides, and the sea is behind you.",
        opts: [
          { id: "a", t: "Get them out by sea", s: "Head for the coast and the ports", cost: 0, r: "Everyone heads for the beach." },
          { id: "b", t: "Fight your way out on land", s: "Break through to the south", cost: 40, r: "you hit the strongest part of their line." },
          { id: "c", t: "Surrender", s: "Save lives now", cost: 60, r: "nobody gets home for five years." } ],
        truth: "The commander decided to pull the army back to the coast and get as many men off by sea as possible." },
      { when: "Day 2 · Not enough ships", setup: "The navy doesn't have nearly enough ships, and the shallow beaches stop big ships getting close.",
        opts: [
          { id: "a", t: "Call in civilian boats", s: "Fishing boats, ferries, yachts, anything that floats", cost: 0, r: "Hundreds of little boats head across the Channel." },
          { id: "b", t: "Navy ships only", s: "Civilians would just get in the way", cost: 20, r: "you run out of ships long before you run out of soldiers." },
          { id: "c", t: "Wait for more warships", s: "Do it properly", cost: 25, r: "while you wait, the enemy gets closer." } ],
        truth: "Hundreds of civilian boats, from fishing boats to pleasure yachts, crossed the Channel to help." },
      { when: "Day 3 · The harbour is wrecked", setup: "Bombing has wrecked the harbour. There's still a long, narrow breakwater sticking out to sea that ships could tie up against.",
        opts: [
          { id: "a", t: "Load from the breakwater", s: "It was never built for this, but it's long", cost: 0, r: "Big ships tie up, and men pour on." },
          { id: "b", t: "Only use the beaches", s: "The breakwater is too exposed", cost: 15, r: "wading out to boats is painfully slow." },
          { id: "c", t: "Repair the harbour first", s: "It'll be faster in the end", cost: 20, r: "the bombers come back the next day." } ],
        truth: "Most men were taken off from a long breakwater in the harbour called the Mole, which big ships could tie up against." },
      { when: "Day 5 · The heavy kit", setup: "You've got thousands of tanks, guns and lorries. Taking them would fill the ships.",
        opts: [
          { id: "a", t: "Leave it all behind", s: "Men matter more than machines", cost: 5, r: "You'll need new tanks. You've still got the men to drive them." },
          { id: "b", t: "Bring what you can", s: "You'll need it to fight again", cost: 25, r: "every tank on board is men left on the beach." },
          { id: "c", t: "Guns first, then men", s: "Big guns are hard to replace", cost: 20, r: "the guns get home. Plenty of gunners don't." } ],
        truth: "Almost all of the army's tanks, guns and vehicles were left behind." },
      { when: "Day 9 · The last men", setup: "The enemy is almost on top of the beaches. Someone has to hold them back while the last ships load.",
        opts: [
          { id: "a", t: "Leave a rearguard", s: "Some hold the line so the rest can go", cost: 10, r: "The ships get away. Many of the men holding the line don't." },
          { id: "b", t: "Everyone runs for the boats", s: "No one gets left behind", cost: 30, r: "the enemy reaches the beaches while the boats are still loading." },
          { id: "c", t: "Pull out early", s: "Leave before it's too late", cost: 20, r: "tens of thousands are still on the beach when you go." } ],
        truth: "Thousands of British and French troops held the line around the town so the rest could get away. Many of them were captured." }
    ],
    identify: { options: ["The Dunkirk evacuation (1940)", "The Gallipoli evacuation (1915–16)", "The D-Day landings (1944)", "The Battle of Arnhem (1944)"],
      clues: ["It happened in France in 1940.", "Civilian 'little ships' crossed the Channel to help."] },
    bonus: { pre: "...the rescue was given the code name Operation", post: ". Over.", answer: "Dynamo", accept: ["dynamo", "operation dynamo"] },
    ending: "Over nine days in May and June 1940, about 338,000 British and French soldiers were brought back to Britain from Dunkirk."
  },
  {
    id: "bighorn", codename: "Split", brief: "Bit of advice. Count the tents.",
    stake: { label: "Men alive", start: 600, unit: "men", headline: "{v} of 600 men made it." },
    story: "You lead a regiment of about 600 cavalry, sent to force a large group of people onto a reservation. Your scouts have spotted their camp in a river valley.",
    steps: [
      { when: "Morning · The scouts' warning", setup: "Your scouts say the camp is enormous, far bigger than you were told. Other army columns are on their way, but they're days off.",
        opts: [
          { id: "a", t: "Attack today", s: "Before they spot you and scatter", cost: 50, r: "No waiting. Off you go." },
          { id: "b", t: "Wait for the other columns", s: "Strength in numbers", cost: 0, r: "the camp moves on, and everyone lives to argue about it." },
          { id: "c", t: "Rest the horses first", s: "Attack tomorrow, fresh", cost: 10, r: "you're spotted, but your men are rested." } ],
        truth: "Afraid the camp would scatter, the commander decided to attack straight away instead of waiting for the other columns." },
      { when: "Midday · How to attack", setup: "You've got about 600 men. The camp stretches for kilometres along the river.",
        opts: [
          { id: "a", t: "Split into three groups", s: "Hit them from different sides", cost: 60, r: "Three groups, none of them big enough." },
          { id: "b", t: "Keep everyone together", s: "One big punch", cost: 10, r: "you're outnumbered, but nobody gets cut off." },
          { id: "c", t: "Split into two", s: "A compromise", cost: 30, r: "two groups, still too small." } ],
        truth: "He split his regiment into three battalions, plus a separate group guarding the supply mules." },
      { when: "Afternoon · Your own group", setup: "One of your groups has attacked the south end of the camp. You're leading five companies, about 210 men.",
        opts: [
          { id: "a", t: "Ride north along the ridges", s: "Hit the camp from the other side", cost: 60, r: "You disappear over the ridges, away from everyone else." },
          { id: "b", t: "Join the attack from the south", s: "Back up your men", cost: 20, r: "you arrive to find them in trouble, but together." },
          { id: "c", t: "Hold the high ground", s: "Watch, then decide", cost: 10, r: "you can see it all going wrong, and still have time to act." } ],
        truth: "He led his own five companies north along the ridges, to hit the camp from another side." },
      { when: "Afternoon · You need help", setup: "From the ridge, you finally see how big the camp is. You need more men and ammunition.",
        opts: [
          { id: "a", t: "Send for help and press on", s: "Scribble a note and keep going", cost: 50, r: "The note gets there. The help doesn't." },
          { id: "b", t: "Turn back to your other groups", s: "Join up first", cost: 10, r: "you lose time, but find your other groups." },
          { id: "c", t: "Dig in where you are", s: "Wait for help to come to you", cost: 30, r: "you're on open ground with nowhere to hide." } ],
        truth: "He sent a rider back with a scribbled note: come on, big village, be quick, bring packs." },
      { when: "Late afternoon · Surrounded", setup: "Thousands of warriors are pouring up the slopes towards your five companies.",
        opts: [
          { id: "a", t: "Make a stand on the hill", s: "Hold the high ground", cost: 48, r: "That's the stand everyone remembers." },
          { id: "b", t: "Try to break out", s: "Ride for the other groups", cost: 40, r: "a few get through." },
          { id: "c", t: "Surrender", s: "It's over", cost: 40, r: "nobody's in a mood to take prisoners." } ],
        truth: "Cut off and surrounded, his five companies were wiped out on and around a hill. None of them survived." }
    ],
    identify: { options: ["The Battle of the Little Bighorn (1876)", "The Battle of the Alamo (1836)", "The Battle of Rorke's Drift (1879)", "The Fetterman Fight (1866)"],
      clues: ["It happened in Montana in 1876.", "It's often called Custer's Last Stand."] },
    bonus: { pre: "...the Lakota holy man whose vision foretold soldiers falling into their camp was", post: ". Over.", answer: "Sitting Bull", accept: ["sitting bull"] },
    ending: "George Armstrong Custer and every man in his five companies, about 210, were killed at the Little Bighorn on 25 June 1876, in one of the biggest victories of the Lakota and Northern Cheyenne. In all, the 7th Cavalry lost 268 men."
  },
  {
    id: "chile", codename: "700 Metres", brief: "Deep one, this. Mind your ears.",
    stake: { label: "Miners alive", start: 33, unit: "miners", headline: "{v} of 33 miners came home." },
    story: "A mine collapses in the desert. 33 men are somewhere about 700 metres underground. Maybe alive, maybe not. Nobody knows exactly where. You're running the rescue.",
    steps: [
      { when: "Day 1 · The collapse", setup: "The main tunnel is blocked by a block of rock as big as a skyscraper. There's a small emergency shelter deep down, if they made it there.",
        opts: [
          { id: "a", t: "Drill narrow probe holes", s: "Search for them from above", cost: 0, r: "Slow, blind drilling. But it's a chance." },
          { id: "b", t: "Dig through the collapse", s: "Go straight down the main tunnel", cost: 10, r: "the mountain moves again." },
          { id: "c", t: "Wait for it to settle", s: "It's too unstable right now", cost: 5, r: "they're running out of food down there." } ],
        truth: "Rescuers drilled narrow probe holes from the surface to try to find them. Searching blind, it took 17 days." },
      { when: "Day 17 · A note on the drill", setup: "A drill comes back up with a note taped to it: they're all alive, in the shelter. The hole is only about as wide as a grapefruit.",
        opts: [
          { id: "a", t: "Use it as a lifeline", s: "Food, water, medicine and letters down the tube", cost: 0, r: "Hot food. Letters from home." },
          { id: "b", t: "Widen it and bring them up", s: "Fastest way out", cost: 8, r: "the walls collapse and you lose the hole." },
          { id: "c", t: "Keep it quiet until you're sure", s: "Don't raise families' hopes", cost: 2, r: "the families find out from the news anyway." } ],
        truth: "A drill came back up with a note: 'We are well in the shelter, the 33.' The hole became a lifeline for food, water and letters." },
      { when: "Day 18 · The rescue hole", setup: "To get them out, you need a hole wide enough for a man. Drilling it could take months.",
        opts: [
          { id: "a", t: "Drill three holes at once", s: "Three different plans, three different rigs", cost: 0, r: "Expensive. Whichever wins, wins." },
          { id: "b", t: "Put everything on one drill", s: "Focus your money and people", cost: 8, r: "it breaks down halfway." },
          { id: "c", t: "Wait for the best drill in the world", s: "It's coming from overseas", cost: 12, r: "it takes weeks to get there." } ],
        truth: "Three drilling plans ran at the same time. Plan B broke through first." },
      { when: "Day 30 · Keeping them going", setup: "The men are alive, but they've got weeks more in the heat and dark, 700 metres down.",
        opts: [
          { id: "a", t: "Give them jobs and routines", s: "Shifts, tasks and video calls home", cost: 0, r: "Busy, grumpy, and sane." },
          { id: "b", t: "Let them rest", s: "They've been through enough", cost: 3, r: "boredom and arguments set in." },
          { id: "c", t: "Hide the bad news", s: "Don't tell them how long it'll take", cost: 2, r: "they find out, and stop trusting you." } ],
        truth: "Supplies and letters went down narrow tubes, there were even video calls, and the men kept to shifts and routines." },
      { when: "Day 69 · Breakthrough", setup: "The rescue hole is finished. A narrow steel capsule can winch one man at a time up 700 metres of rock.",
        opts: [
          { id: "a", t: "Send rescuers down first", s: "Then bring the miners up one by one", cost: 0, r: "One by one, up they come." },
          { id: "b", t: "Bring them up as fast as possible", s: "Skip the health checks", cost: 4, r: "someone faints halfway up." },
          { id: "c", t: "Strongest first", s: "Test it on the fittest men", cost: 1, r: "the weakest wait longest, and one of them doesn't cope." } ],
        truth: "Rescuers went down first, then the miners were winched up one at a time in a narrow capsule." }
    ],
    identify: { options: ["The Copiapó mine rescue, Chile (2010)", "The Quecreek mine rescue (2002)", "The Lengede mine disaster (1963)", "The Sago Mine disaster (2006)"],
      clues: ["It happened in a gold and copper mine in a desert.", "The miners were trapped for 69 days."] },
    bonus: { pre: "...the narrow capsule that winched each man to the surface was called the", post: ". Over.", answer: "Fenix", accept: ["fenix", "fénix", "phoenix", "fenix 2"] },
    ending: "All 33 miners trapped in the San José mine near Copiapó, Chile, were brought up on 12 and 13 October 2010, after 69 days underground."
  }
];

(function () {
  const byId = {}; ORIGINAL_CASES.concat(NEW_CASES).forEach((c) => { byId[c.id] = c; });
  const order = ["shackleton", "titanic", "apollo13", "hudson", "lightbrigade", "cuba", "thaicave", "chernobyl", "apollo11", "dunkirk", "bighorn", "chile"];
  window.YC_CASES = order.map((id) => byId[id]);
})();

// ===== Weekly additions: append new case objects inside this push, in day order. Never edit or reorder anything above. =====
window.YC_CASES.push(
);
