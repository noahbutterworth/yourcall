// Your Call Daily: case files. Day 1 is the first case, day 2 the second, and so on.
// To add more days, append new cases to the end of YC_CASES_ALL (never reorder or remove old ones).
// Option "a" is what really happened. Its cost can be above 0 when history got it wrong.
const ORIGINAL_CASES = [
  {
    id: "shackleton", codename: "Trapped", brief: "This one's cold. Properly, bone-achingly cold.",
    stake: { label: "Men alive", start: 28, unit: "men", headline: "You brought {v} of 28 men home." },
    story: "You lead 27 men on an expedition to the far south. Your ship gets stuck fast in the sea ice, hundreds of kilometres from land. No radio can reach anyone. Nobody knows where you are.",
    steps: [
      { when: "Month 1: Frozen in", setup: "The ship is locked solid in the ice. The long polar winter is coming, and land is very far away.",
        opts: [
          { id: "a", t: "Stay aboard", s: "Live on the ship and drift with the ice until spring", cost: 0, r: "The ship keeps everyone warm and fed through the dark months." },
          { id: "b", t: "Abandon ship", s: "Load the sledges and walk for land", cost: 6, r: "Hauling over broken ice in the winter dark, six men don't make it." },
          { id: "c", t: "Send a small party for help", s: "Four of your fittest set off on foot", cost: 4, r: "The party vanishes into the ice and is never seen again." } ],
        truth: "The real crew stayed aboard and drifted with the ice for about ten months, through the whole polar winter." },
      { when: "Month 10: The ship is gone", setup: "The ice crushes the ship and she sinks. You're camped on the ice with three heavy lifeboats. Dragging them gets you barely a couple of kilometres a day.",
        opts: [
          { id: "a", t: "Make camp", s: "Stop and let the drifting ice carry you north", cost: 0, r: "The men rest and save their strength while the ice does the work." },
          { id: "b", t: "Keep marching", s: "Drag the boats towards land, however slowly", cost: 4, r: "Hauling tonne-heavy boats wrecks the men. Four collapse and never recover." },
          { id: "c", t: "Leave the boats", s: "Walk light and fast towards land", cost: 10, r: "When the ice opens up there is no way across. Ten men are stranded." } ],
        truth: "After two marches that went almost nowhere, they set up camp on a large ice floe and let it carry them north for months." },
      { when: "Month 15: The ice is breaking", setup: "The floe under your camp is cracking apart. Open water is all around you, full of drifting chunks of ice.",
        opts: [
          { id: "a", t: "Launch the boats", s: "Take to the freezing sea in three small open boats", cost: 0, r: "A brutal week at sea, but every boat reaches land." },
          { id: "b", t: "Stay on the floe", s: "Hang on and hope it holds", cost: 8, r: "The floe splits in the night. Eight men go into the water." },
          { id: "c", t: "Split up", s: "Send one boat ahead and keep two on the ice", cost: 5, r: "The lone boat is lost in a storm with five men aboard." } ],
        truth: "They launched all three lifeboats and spent about a week at sea before landing on a bare island, their first solid ground in over a year." },
      { when: "Month 15: A bare island", setup: "You're on a freezing island where no ship ever passes. Food is running low. The nearest whaling station is 1,300 km away across the roughest sea on Earth.",
        opts: [
          { id: "a", t: "Sail for help", s: "Take 5 men in a 7-metre lifeboat", cost: 0, r: "Sixteen days of hell in an open boat, but you make it across." },
          { id: "b", t: "Wait together", s: "Ration the food and hope someone searches", cost: 12, r: "No ship comes. By spring, twelve men have died of cold and hunger." },
          { id: "c", t: "Everyone sails", s: "Cram all 28 men into the three boats", cost: 9, r: "The smaller boats are swamped in the first big storm." } ],
        truth: "The leader and five men sailed a 7-metre lifeboat for 16 days and reached the island with the whaling station." },
      { when: "Month 16: The wrong side", setup: "You've landed on the wrong side of the island. The whaling station is on the far coast. The boat is wrecked and the men are exhausted.",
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
      { when: "Hour 56: The bang", setup: "The main craft is losing power and oxygen fast. Docked to it is a smaller craft, built to keep two people alive for about two days.",
        opts: [
          { id: "a", t: "Move into the small craft", s: "Use it as a lifeboat for all three of you", cost: 0, r: "Cramped and cold, but you can breathe." },
          { id: "b", t: "Stay and fix it", s: "Hunt for the fault in the main craft", cost: 40, r: "The oxygen runs low long before you find the problem." },
          { id: "c", t: "Split up", s: "Two in the small craft, one stays to work", cost: 20, r: "Running both craft drains everything twice as fast." } ],
        truth: "The real crew shut down the main craft and moved into the smaller one, using it as a lifeboat." },
      { when: "Hour 57: Which way home?", setup: "You could fire the main engine and turn straight back, but the explosion may have damaged it. Or you could loop around the Moon.",
        opts: [
          { id: "a", t: "Swing around the Moon", s: "Let its gravity slingshot you home", cost: 0, r: "Slower, but it doesn't depend on a damaged engine." },
          { id: "b", t: "Turn straight back", s: "Fire the main engine and head home now", cost: 30, r: "The engine sputters. You're left on a wild path with far less margin." },
          { id: "c", t: "Hold and conserve", s: "Do nothing until you understand the damage", cost: 15, r: "Every hour of drifting puts home further out of reach." } ],
        truth: "Mission Control didn't trust the damaged main engine, so the craft looped around the Moon and used its gravity to head home." },
      { when: "Hour 79: Behind the Moon", setup: "You're on the way home, but it's slow and supplies are tight. You could fire the small craft's engine to speed up, using precious fuel.",
        opts: [
          { id: "a", t: "Fire the engine", s: "Burn now and get home hours sooner", cost: 0, r: "The burn shaves hours off the trip." },
          { id: "b", t: "Coast home", s: "Save the fuel and take the slow route", cost: 15, r: "The slow route leaves you short of water and power at the end." },
          { id: "c", t: "Burn it all", s: "Empty the tank for maximum speed", cost: 25, r: "You overshoot your path and burn more fuel fixing it." } ],
        truth: "Shortly after rounding the Moon, the crew fired the small craft's engine to speed up the trip home." },
      { when: "Day 3: Running out of air", setup: "Carbon dioxide is building up. The spare filters from the main craft are square, but the small craft's holder is round.",
        opts: [
          { id: "a", t: "Build an adapter", s: "Make one from bits and pieces on board", cost: 0, r: "Ugly, but it works. The air clears." },
          { id: "b", t: "Move back to the main craft", s: "Breathe there, even though its power is almost gone", cost: 30, r: "You burn power you'll need to get through re-entry." },
          { id: "c", t: "Breathe slowly", s: "Rest, move as little as possible and ride it out", cost: 20, r: "It buys hours, not days. Headaches and confusion set in." } ],
        truth: "Engineers on the ground worked out a fix, and the crew built an adapter from cardboard, plastic bags and duct tape." },
      { when: "Day 4: Coming home", setup: "You have to restart the freezing main capsule for re-entry, but its batteries are low. Turning it on early drains them.",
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
      { when: "Day 1: The photos", setup: "Your generals want air strikes before the missiles are ready. Others want a show of force without firing a shot.",
        opts: [
          { id: "a", t: "Blockade the island", s: "Use your navy to stop more weapons arriving", cost: 0, r: "Firm, but it leaves your rival room to back down." },
          { id: "b", t: "Bomb the sites", s: "Destroy the missiles now", cost: 40, r: "Some missiles survive the strikes, and your rival is pushed towards war." },
          { id: "c", t: "Talk in secret", s: "Keep it quiet and negotiate", cost: 15, r: "The sites get finished while you talk." } ],
        truth: "The real leader chose a naval blockade, called a 'quarantine', instead of air strikes." },
      { when: "Day 9: The line in the sea", setup: "Your rival's ships are sailing towards your blockade line. Your navy is ready.",
        opts: [
          { id: "a", t: "Hold and wait", s: "Give them time to turn around", cost: 0, r: "Tense hours, and then the ships slow down." },
          { id: "b", t: "Fire on the first ship", s: "Show them the line is real", cost: 40, r: "A sinking ship with hundreds aboard. Now both sides are at war footing." },
          { id: "c", t: "Board every ship", s: "Stop and search them by force", cost: 25, r: "A fight breaks out on deck, and each side blames the other." } ],
        truth: "They held the line and waited. Several of the rival's ships stopped or turned back before reaching it." },
      { when: "Day 11: Two letters", setup: "Your rival writes offering to remove the missiles if you promise never to invade the island. The next day, a tougher letter demands more.",
        opts: [
          { id: "a", t: "Answer the first letter", s: "Accept that offer and ignore the second", cost: 0, r: "You give your rival a way out they've already offered." },
          { id: "b", t: "Answer the tough letter", s: "Deal with the bigger demands", cost: 15, r: "Talks drag on while the missiles get closer to ready." },
          { id: "c", t: "Send an ultimatum", s: "Remove them in 24 hours or else", cost: 30, r: "Your rival can't back down in public without looking weak." } ],
        truth: "The real leader replied to the first, softer letter and treated the second as if it had never arrived." },
      { when: "Day 12: A plane goes down", setup: "One of your spy planes is shot down over the island and the pilot is killed. Your military expected to strike back if this happened.",
        opts: [
          { id: "a", t: "Hold fire", s: "Don't let it spiral", cost: 0, r: "Painful, but the talks survive." },
          { id: "b", t: "Strike the site that fired", s: "Answer force with force", cost: 40, r: "Your rival's commanders on the island fire back." },
          { id: "c", t: "Invade the island", s: "End the threat for good", cost: 50, r: "Your troops land, and they aren't ready for the weapons waiting for them." } ],
        truth: "The real leader decided not to retaliate, even though the pilot had been killed." },
      { when: "Day 12: The deal", setup: "Your rival also wants you to remove your own missiles from a country on their border. Doing it in public would look like a climbdown.",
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
      { when: "Minute 5: Alarms", setup: "Partway down, the computer flashes alarm codes you never saw in training, again and again.",
        opts: [
          { id: "a", t: "Keep going", s: "Trust the ground team if they say it's safe", cost: 0, r: "The computer is overloaded, but it's still doing the important jobs." },
          { id: "b", t: "Abort", s: "Fire the escape engine and get out", cost: 50, r: "You're safe, but the landing never happens." },
          { id: "c", t: "Restart the computer", s: "Clear the errors and start over", cost: 30, r: "It goes dark at exactly the wrong moment." } ],
        truth: "The ground team worked out the computer was overloaded but still doing its key jobs, and called 'Go'. The descent continued." },
      { when: "Minute 10: Boulders", setup: "The autopilot is steering you towards a crater full of boulders the size of cars.",
        opts: [
          { id: "a", t: "Take manual control", s: "Fly past the boulders yourself", cost: 0, r: "You skim over the crater, looking for flat ground." },
          { id: "b", t: "Let the computer land", s: "It's flying the planned course", cost: 40, r: "A leg lands on a boulder and the craft tips." },
          { id: "c", t: "Hover and wait", s: "See if a clear spot appears", cost: 20, r: "Hovering burns fuel you don't have." } ],
        truth: "The commander took manual control and flew past the boulder field, looking for a clear spot." },
      { when: "Minute 12: Fuel warning", setup: "The ground calls out that fuel is running very low. You still haven't found a safe place to land.",
        opts: [
          { id: "a", t: "Keep searching", s: "Find a spot in the seconds you have left", cost: 0, r: "There. Flat ground. Contact." },
          { id: "b", t: "Abort now", s: "Don't risk running dry", cost: 40, r: "You make it out alive, but you never touch the surface." },
          { id: "c", t: "Drop where you are", s: "Put it down on rough ground", cost: 25, r: "A hard landing bends a leg and damages the craft." } ],
        truth: "The commander kept looking and set the craft down with very little fuel to spare." },
      { when: "Hour 1: Safely down", setup: "The plan says you sleep for several hours before going outside. But you're both wide awake.",
        opts: [
          { id: "a", t: "Go out early", s: "Ask to skip the rest period", cost: 0, r: "The whole world gets to watch, live." },
          { id: "b", t: "Stick to the plan", s: "Rest first, then go outside", cost: 5, r: "Nobody sleeps, and you lose hours outside." },
          { id: "c", t: "Stay inside", s: "Don't risk the walk at all", cost: 30, r: "The mission counts, but the pictures never happen." } ],
        truth: "The crew asked to skip the rest period, and stepped outside hours earlier than planned." },
      { when: "Before take-off: A broken switch", setup: "Back inside, you find a broken switch for the circuit that arms the engine you need to leave.",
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
      { when: "Night 4: Ice warnings", setup: "Messages have come in all day from other ships warning of ice ahead. You're making good time, and everyone wants a fast crossing.",
        opts: [
          { id: "a", t: "Keep up speed", s: "It's a clear night. The lookouts will see anything coming", cost: 300, r: "You stay quick. That's going to matter." },
          { id: "b", t: "Slow right down", s: "Arrive late, arrive safe", cost: 0, r: "you crawl through the ice field and dock a day late. Lots of moaning. Nobody dies." },
          { id: "c", t: "Double the lookouts", s: "Keep the speed, but more eyes up top", cost: 150, r: "you spot the ice a bit sooner, but at that speed it's still not soon enough." } ],
        truth: "The real ship kept close to full speed through the night, even after several ice warnings that day." },
      { when: "11:40 pm: Iceberg dead ahead", setup: "The lookout rings the bell three times. An iceberg, straight ahead, seconds away. You have one order to give.",
        opts: [
          { id: "a", t: "Turn hard and reverse the engines", s: "Try to steer round it", cost: 300, r: "The ship swings, but the berg scrapes down her side and opens her up." },
          { id: "b", t: "Hit it head-on", s: "Take it on the nose", cost: 50, r: "you smash the bow in and flood the front, but she stays afloat. Probably." },
          { id: "c", t: "Turn, but keep the engines full ahead", s: "Keep the speed so she steers better", cost: 200, r: "you nearly clear it. Nearly." } ],
        truth: "The officer on watch ordered a hard turn and the engines were stopped and reversed. The ship turned, but the iceberg scraped along her side below the waterline." },
      { when: "Midnight: She's going to sink", setup: "The ship's designer checks the damage and tells you she'll sink within a couple of hours. There aren't enough lifeboats for everyone.",
        opts: [
          { id: "a", t: "Keep it calm and quiet", s: "Start loading the boats without causing a panic", cost: 300, r: "Calm, yes. But lots of people don't believe it's serious and won't get in." },
          { id: "b", t: "Tell everyone the truth", s: "Make it very clear the ship is going down", cost: 100, r: "there's panic on deck, but the boats fill up fast." },
          { id: "c", t: "Keep people below to stay warm", s: "Wait until help is closer", cost: 500, r: "by the time you bring them up, it's far too late." } ],
        truth: "No general alarm was raised. Many passengers didn't believe the ship could sink, and early on plenty refused to get into the boats." },
      { when: "12:45 am: The first lifeboat", setup: "The first lifeboat is ready to go. It can hold 65 people. Only a couple of dozen are willing to get in.",
        opts: [
          { id: "a", t: "Lower it anyway", s: "Get the boats moving", cost: 400, r: "Off it goes, more than half empty. The next few aren't much better." },
          { id: "b", t: "Wait until it's full", s: "Round people up, even if it's slow", cost: 50, r: "it takes longer, but every seat gets used." },
          { id: "c", t: "Hold the boats back", s: "Wait until a rescue ship is in sight", cost: 500, r: "the ship tilts too far to launch half of them." } ],
        truth: "The first lifeboat lowered carried fewer than 30 people. It had room for 65." },
      { when: "1:00 am: Lights on the horizon", setup: "Your officers can see another ship's lights, maybe 10 miles away. Your radio calls aren't getting an answer from it.",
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
      { when: "Minute 1: Birds", setup: "A flock of geese hits both engines. They both lose power. You're about 850 metres up, over one of the busiest cities on Earth.",
        opts: [
          { id: "a", t: "Take the controls", s: "Fly it yourself and let your co-pilot work the restart checklist", cost: 0, r: "Your hands, your plane. Your co-pilot gets to work." },
          { id: "b", t: "Both work on the engines", s: "Restarting them is everything", cost: 50, r: "nobody's really flying while you both fiddle with switches." },
          { id: "c", t: "Climb", s: "Height buys time", cost: 80, r: "with no engines, climbing just burns off your speed." } ],
        truth: "The captain took the controls straight away, while his first officer worked through the engine restart checklist." },
      { when: "Minute 2: Air traffic control", setup: "The controller offers you two runways: the airport you just left, or a smaller one in New Jersey. You're dropping fast.",
        opts: [
          { id: "a", t: "Neither", s: "Tell them you can't make it to a runway", cost: 0, r: "The controller goes quiet. You're committed now." },
          { id: "b", t: "Turn back to the airport", s: "Go back the way you came", cost: 120, r: "you come up short over the city." },
          { id: "c", t: "Try the New Jersey airport", s: "It's closer than it looks", cost: 140, r: "it's further than it looks." } ],
        truth: "Offered two airports, the captain told air traffic control they were going to land in the river." },
      { when: "Minute 3: Coming down on the river", setup: "Below you is a wide, freezing river. Landing on water usually ends with the plane breaking apart.",
        opts: [
          { id: "a", t: "Slow, level and nose up", s: "Flaps out, wings flat, as gentle as you can", cost: 0, r: "A big splash, but the plane stays in one piece." },
          { id: "b", t: "Come in fast", s: "Speed keeps you in control", cost: 50, r: "you hit the water hard and the tail tears open." },
          { id: "c", t: "Aim for the shallows", s: "Land near the bank", cost: 40, r: "you clip something under the water." } ],
        truth: "He kept the wings level and the nose up, and touched down on the river at roughly 230 km/h." },
      { when: "After landing: Water coming in", setup: "The plane is floating, but water is coming in at the back. It's January and the river is close to freezing.",
        opts: [
          { id: "a", t: "Everyone out onto the wings", s: "Use the doors, the slides and the wings", cost: 0, r: "People stand on the wings, wet and freezing, while boats race over." },
          { id: "b", t: "Stay inside until boats arrive", s: "It's warmer in the cabin", cost: 40, r: "the cabin fills faster than the boats arrive." },
          { id: "c", t: "Swim for the shore", s: "It isn't that far", cost: 70, r: "it's much further in freezing water." } ],
        truth: "Passengers climbed out onto the wings and into slides that worked as rafts. Ferries and other boats arrived within minutes." },
      { when: "Minutes later: The cabin", setup: "Most people are out. The plane is sinking. You're the last crew member inside.",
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
      { when: "Morning: The order", setup: "The order says to advance rapidly and stop the enemy carrying away some guns. From down in the valley, you can't see any guns being carried anywhere.",
        opts: [
          { id: "a", t: "Pass it on and follow it", s: "Orders are orders", cost: 100, r: "Off you go. Somewhere." },
          { id: "b", t: "Ride up the hill to look", s: "See what the general can see", cost: 0, r: "ten minutes later, you know exactly which guns he means." },
          { id: "c", t: "Refuse it", s: "Not until it makes sense", cost: 0, r: "you get court-martialled. Every one of your riders lives." } ],
        truth: "The real commander couldn't see any guns being taken from where he stood. He questioned the messenger, then passed the order on anyway." },
      { when: "Morning: Which guns?", setup: "You ask the messenger which guns. He waves his arm towards the far end of the valley. There are enemy guns down there, and more on the slopes on both sides.",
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
      { when: "Halfway down: Guns on three sides", setup: "You're under fire from the front and both sides. Men and horses are falling all around you.",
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
      { when: "Day 10: Found", setup: "Divers find all 13 alive, about 4 km inside the cave, sitting on a muddy ledge. Long stretches between you and them are completely underwater.",
        opts: [
          { id: "a", t: "Leave them on the ledge for now", s: "Send in food, medics and divers to stay with them", cost: 0, r: "Fed, safe and dry, for now." },
          { id: "b", t: "Bring them straight out", s: "Every day they stay is a risk", cost: 6, r: "none of them can dive, and the cave is pitch black and full of water." },
          { id: "c", t: "Drill down to them", s: "Find a way in from the mountain above", cost: 2, r: "weeks of drilling, and you don't find them." } ],
        truth: "Two British divers found them about 4 km into the cave on a muddy ledge. Divers and a doctor stayed with them while a plan was made." },
      { when: "Day 12: Monsoon on the way", setup: "Heavy rain is forecast. If the cave floods more, the ledge could go under.",
        opts: [
          { id: "a", t: "Pump the cave day and night", s: "And divert the water above", cost: 0, r: "The water level drops, slowly." },
          { id: "b", t: "Wait for the dry season", s: "It's only a few months away", cost: 5, r: "a few months is a long time on a muddy ledge." },
          { id: "c", t: "Start teaching them to swim", s: "Get them ready to leave themselves", cost: 3, r: "that's a lot to learn in the dark." } ],
        truth: "Huge pumps drained water from the cave around the clock, while teams on the mountain diverted streams away from it." },
      { when: "Day 15: The air is going bad", setup: "Oxygen in their chamber is falling. More heavy rain is coming in a couple of days.",
        opts: [
          { id: "a", t: "Go now", s: "Before the rain arrives", cost: 0, r: "It's risky, but waiting is riskier." },
          { id: "b", t: "Keep waiting", s: "Pump in air and hold on", cost: 4, r: "the rain gets there first." },
          { id: "c", t: "Take the coach out first", s: "Test the route with an adult", cost: 1, r: "the boys panic without him." } ],
        truth: "With oxygen in the chamber falling and heavy rain forecast, they decided to start the rescue straight away." },
      { when: "Day 16: Getting them through", setup: "The way out means hours of diving through tight, flooded, pitch-black passages. None of them has ever dived.",
        opts: [
          { id: "a", t: "Sedate them, and divers carry them out", s: "So nobody panics underwater", cost: 0, r: "Sounds mad. It works." },
          { id: "b", t: "Teach them to dive first", s: "A crash course, then out they go", cost: 5, r: "panic underwater in a tight squeeze is a killer." },
          { id: "c", t: "Pair each boy with one diver", s: "Swimming on their own, side by side", cost: 3, r: "it goes fine until the narrowest bit." } ],
        truth: "The boys were given an anaesthetic so they wouldn't panic, then expert divers guided each one out, strapped to a stretcher in places." },
      { when: "Day 18: The last day", setup: "Eight boys are out. Four boys and the coach are left. The pumps are struggling and the water is rising.",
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
      { when: "Afternoon: The test is delayed", setup: "The grid needs the power, so the test gets pushed back by about ten hours. Now it'll be run by the night shift, who weren't expecting it.",
        opts: [
          { id: "a", t: "Run it tonight", s: "The night shift can handle it", cost: 20, r: "A tired crew, running a test they never prepared for." },
          { id: "b", t: "Postpone it", s: "Do it another day with the right team", cost: 0, r: "your boss is furious. The reactor is fine." },
          { id: "c", t: "Run it now anyway", s: "Ignore the grid and get it over with", cost: 5, r: "the right crew runs it, and the city has a power cut." } ],
        truth: "The test was put off for about ten hours because the grid needed power. The night shift, who hadn't prepared for it, ended up running it." },
      { when: "Night: Power crashes", setup: "Reactor power suddenly drops almost to nothing. To get it back up, you'd have to pull out far more control rods than the rules allow.",
        opts: [
          { id: "a", t: "Pull the rods out", s: "Get the power back and carry on", cost: 25, r: "Power creeps back up. The reactor is now very unstable." },
          { id: "b", t: "Abort the test", s: "Shut it down safely", cost: 0, r: "no test tonight. No disaster either." },
          { id: "c", t: "Wait it out", s: "Give it an hour to recover", cost: 5, r: "it doesn't recover, and you lose your nerve." } ],
        truth: "Power fell almost to nothing. To bring it back, operators pulled out far more control rods than the safety rules allowed." },
      { when: "Night: The safety systems", setup: "Several safety systems, including the emergency cooling, are switched off because the test plan says so.",
        opts: [
          { id: "a", t: "Leave them off", s: "It's in the plan", cost: 20, r: "The plan's the plan." },
          { id: "b", t: "Switch them back on", s: "Change the plan", cost: 5, r: "the test is ruined, but if things go wrong you've got a chance." },
          { id: "c", t: "Phone the bosses first", s: "Get it in writing", cost: 10, r: "you lose an hour on hold to Moscow." } ],
        truth: "Several safety systems, including the emergency core cooling, had been switched off as part of the test plan." },
      { when: "1:23 am: Start the test", setup: "Everything is ready. The reactor is in a strange, unstable state, but the readings look manageable.",
        opts: [
          { id: "a", t: "Start the test", s: "Let's get this done", cost: 20, r: "Power starts to climb." },
          { id: "b", t: "Stop", s: "Something feels wrong", cost: 0, r: "you go home with a bad feeling and a reactor still in one piece." },
          { id: "c", t: "Wake up the senior engineers", s: "Get a second opinion", cost: 5, r: "they're grumpy, but they spot the problem." } ],
        truth: "At 1:23 am, they started the test." },
      { when: "1:23 am: Power surging", setup: "Power suddenly starts rising very fast. Someone shouts. Your finger is over the emergency shutdown button.",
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
      { when: "Day 1: Trapped", setup: "You're cut off. The enemy is closing from three sides, and the sea is behind you.",
        opts: [
          { id: "a", t: "Get them out by sea", s: "Head for the coast and the ports", cost: 0, r: "Everyone heads for the beach." },
          { id: "b", t: "Fight your way out on land", s: "Break through to the south", cost: 40, r: "you hit the strongest part of their line." },
          { id: "c", t: "Surrender", s: "Save lives now", cost: 60, r: "nobody gets home for five years." } ],
        truth: "The commander decided to pull the army back to the coast and get as many men off by sea as possible." },
      { when: "Day 2: Not enough ships", setup: "The navy doesn't have nearly enough ships, and the shallow beaches stop big ships getting close.",
        opts: [
          { id: "a", t: "Call in civilian boats", s: "Fishing boats, ferries, yachts, anything that floats", cost: 0, r: "Hundreds of little boats head across the Channel." },
          { id: "b", t: "Navy ships only", s: "Civilians would just get in the way", cost: 20, r: "you run out of ships long before you run out of soldiers." },
          { id: "c", t: "Wait for more warships", s: "Do it properly", cost: 25, r: "while you wait, the enemy gets closer." } ],
        truth: "Hundreds of civilian boats, from fishing boats to pleasure yachts, crossed the Channel to help." },
      { when: "Day 3: The harbour is wrecked", setup: "Bombing has wrecked the harbour. There's still a long, narrow breakwater sticking out to sea that ships could tie up against.",
        opts: [
          { id: "a", t: "Load from the breakwater", s: "It was never built for this, but it's long", cost: 0, r: "Big ships tie up, and men pour on." },
          { id: "b", t: "Only use the beaches", s: "The breakwater is too exposed", cost: 15, r: "wading out to boats is painfully slow." },
          { id: "c", t: "Repair the harbour first", s: "It'll be faster in the end", cost: 20, r: "the bombers come back the next day." } ],
        truth: "Most men were taken off from a long breakwater in the harbour called the Mole, which big ships could tie up against." },
      { when: "Day 5: The heavy kit", setup: "You've got thousands of tanks, guns and lorries. Taking them would fill the ships.",
        opts: [
          { id: "a", t: "Leave it all behind", s: "Men matter more than machines", cost: 5, r: "You'll need new tanks. You've still got the men to drive them." },
          { id: "b", t: "Bring what you can", s: "You'll need it to fight again", cost: 25, r: "every tank on board is men left on the beach." },
          { id: "c", t: "Guns first, then men", s: "Big guns are hard to replace", cost: 20, r: "the guns get home. Plenty of gunners don't." } ],
        truth: "Almost all of the army's tanks, guns and vehicles were left behind." },
      { when: "Day 9: The last men", setup: "The enemy is almost on top of the beaches. Someone has to hold them back while the last ships load.",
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
      { when: "Morning: The scouts' warning", setup: "Your scouts say the camp is enormous, far bigger than you were told. Other army columns are on their way, but they're days off.",
        opts: [
          { id: "a", t: "Attack today", s: "Before they spot you and scatter", cost: 50, r: "No waiting. Off you go." },
          { id: "b", t: "Wait for the other columns", s: "Strength in numbers", cost: 0, r: "the camp moves on, and everyone lives to argue about it." },
          { id: "c", t: "Rest the horses first", s: "Attack tomorrow, fresh", cost: 10, r: "you're spotted, but your men are rested." } ],
        truth: "Afraid the camp would scatter, the commander decided to attack straight away instead of waiting for the other columns." },
      { when: "Midday: How to attack", setup: "You've got about 600 men. The camp stretches for kilometres along the river.",
        opts: [
          { id: "a", t: "Split into three groups", s: "Hit them from different sides", cost: 60, r: "Three groups, none of them big enough." },
          { id: "b", t: "Keep everyone together", s: "One big punch", cost: 10, r: "you're outnumbered, but nobody gets cut off." },
          { id: "c", t: "Split into two", s: "A compromise", cost: 30, r: "two groups, still too small." } ],
        truth: "He split his regiment into three battalions, plus a separate group guarding the supply mules." },
      { when: "Afternoon: Your own group", setup: "One of your groups has attacked the south end of the camp. You're leading five companies, about 210 men.",
        opts: [
          { id: "a", t: "Ride north along the ridges", s: "Hit the camp from the other side", cost: 60, r: "You disappear over the ridges, away from everyone else." },
          { id: "b", t: "Join the attack from the south", s: "Back up your men", cost: 20, r: "you arrive to find them in trouble, but together." },
          { id: "c", t: "Hold the high ground", s: "Watch, then decide", cost: 10, r: "you can see it all going wrong, and still have time to act." } ],
        truth: "He led his own five companies north along the ridges, to hit the camp from another side." },
      { when: "Afternoon: You need help", setup: "From the ridge, you finally see how big the camp is. You need more men and ammunition.",
        opts: [
          { id: "a", t: "Send for help and press on", s: "Scribble a note and keep going", cost: 50, r: "The note gets there. The help doesn't." },
          { id: "b", t: "Turn back to your other groups", s: "Join up first", cost: 10, r: "you lose time, but find your other groups." },
          { id: "c", t: "Dig in where you are", s: "Wait for help to come to you", cost: 30, r: "you're on open ground with nowhere to hide." } ],
        truth: "He sent a rider back with a scribbled note: come on, big village, be quick, bring packs." },
      { when: "Late afternoon: Surrounded", setup: "Thousands of warriors are pouring up the slopes towards your five companies.",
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
      { when: "Day 1: The collapse", setup: "The main tunnel is blocked by a block of rock as big as a skyscraper. There's a small emergency shelter deep down, if they made it there.",
        opts: [
          { id: "a", t: "Drill narrow probe holes", s: "Search for them from above", cost: 0, r: "Slow, blind drilling. But it's a chance." },
          { id: "b", t: "Dig through the collapse", s: "Go straight down the main tunnel", cost: 10, r: "the mountain moves again." },
          { id: "c", t: "Wait for it to settle", s: "It's too unstable right now", cost: 5, r: "they're running out of food down there." } ],
        truth: "Rescuers drilled narrow probe holes from the surface to try to find them. Searching blind, it took 17 days." },
      { when: "Day 17: A note on the drill", setup: "A drill comes back up with a note taped to it: they're all alive, in the shelter. The hole is only about as wide as a grapefruit.",
        opts: [
          { id: "a", t: "Use it as a lifeline", s: "Food, water, medicine and letters down the tube", cost: 0, r: "Hot food. Letters from home." },
          { id: "b", t: "Widen it and bring them up", s: "Fastest way out", cost: 8, r: "the walls collapse and you lose the hole." },
          { id: "c", t: "Keep it quiet until you're sure", s: "Don't raise families' hopes", cost: 2, r: "the families find out from the news anyway." } ],
        truth: "A drill came back up with a note: 'We are well in the shelter, the 33.' The hole became a lifeline for food, water and letters." },
      { when: "Day 18: The rescue hole", setup: "To get them out, you need a hole wide enough for a man. Drilling it could take months.",
        opts: [
          { id: "a", t: "Drill three holes at once", s: "Three different plans, three different rigs", cost: 0, r: "Expensive. Whichever wins, wins." },
          { id: "b", t: "Put everything on one drill", s: "Focus your money and people", cost: 8, r: "it breaks down halfway." },
          { id: "c", t: "Wait for the best drill in the world", s: "It's coming from overseas", cost: 12, r: "it takes weeks to get there." } ],
        truth: "Three drilling plans ran at the same time. Plan B broke through first." },
      { when: "Day 30: Keeping them going", setup: "The men are alive, but they've got weeks more in the heat and dark, 700 metres down.",
        opts: [
          { id: "a", t: "Give them jobs and routines", s: "Shifts, tasks and video calls home", cost: 0, r: "Busy, grumpy, and sane." },
          { id: "b", t: "Let them rest", s: "They've been through enough", cost: 3, r: "boredom and arguments set in." },
          { id: "c", t: "Hide the bad news", s: "Don't tell them how long it'll take", cost: 2, r: "they find out, and stop trusting you." } ],
        truth: "Supplies and letters went down narrow tubes, there were even video calls, and the men kept to shifts and routines." },
      { when: "Day 69: Breakthrough", setup: "The rescue hole is finished. A narrow steel capsule can winch one man at a time up 700 metres of rock.",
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
  {
    id: "everest1953", codename: "Thin Air", brief: "Wrap up. And try not to look down.",
    stake: { label: "Summit chance", start: 100, unit: "%", headline: "Summit chance held at {v}%." },
    story: "You lead a team trying to stand on top of the highest mountain on Earth. Nobody has ever done it. Nine expeditions have tried and failed. You have a few weeks of decent weather, if you're lucky.",
    steps: [
      { when: "Spring: Building the route", setup: "You've got a big team: climbers, porters and tonnes of kit. You could send a small fast team, or build a chain of camps up the mountain.",
        opts: [
          { id: "a", t: "Build a chain of camps", s: "Stock them slowly, then send pairs for the top", cost: 0, r: "Slow and boring. Exactly what you want." },
          { id: "b", t: "One fast push", s: "Small team, light kit, go for it", cost: 40, r: "the team burns out halfway up." },
          { id: "c", t: "Wait for perfect weather", s: "Sit at base camp and watch the sky", cost: 25, r: "perfect never comes. The monsoon does." } ],
        truth: "The leader built a long chain of camps up the mountain, ferrying supplies up in stages before anyone went for the top." },
      { when: "Late May: Who goes first", setup: "You can only send one pair at a time. You've got two strong pairs and a new, unreliable closed-circuit oxygen set.",
        opts: [
          { id: "a", t: "Send the first pair with the new oxygen", s: "Keep the second pair in reserve", cost: 0, r: "If they don't make it, you've still got a second shot." },
          { id: "b", t: "Send both pairs together", s: "Four chances at once", cost: 30, r: "you use up every bottle in one go." },
          { id: "c", t: "Send your strongest pair first", s: "Best chance straight away", cost: 10, r: "if they fail, you've got nobody left fresh." } ],
        truth: "The first pair went up with the experimental closed-circuit oxygen while the second pair waited lower down." },
      { when: "26 May: So close", setup: "The first pair are about 100 metres from the top. Their oxygen is playing up and it's getting late in the day.",
        opts: [
          { id: "a", t: "Turn back", s: "Get down alive while you can", cost: 0, r: "Gutting. But they live, and the second pair are still waiting." },
          { id: "b", t: "Keep going", s: "100 metres. Just do it", cost: 50, r: "they reach the top and get caught out in the dark coming down." },
          { id: "c", t: "Bivouac high and try at dawn", s: "Sleep near the top", cost: 35, r: "a night up there without enough oxygen is brutal." } ],
        truth: "The first pair reached the South Summit, roughly 100 metres short, then turned back with faulty oxygen and the day running out." },
      { when: "29 May: The last obstacle", setup: "The second pair are near the top. A steep rock step, about 12 metres high, blocks the ridge. On one side there's a huge drop.",
        opts: [
          { id: "a", t: "Wriggle up the crack", s: "Squeeze between the rock and the snow ledge", cost: 0, r: "Ugly climbing, but you're up." },
          { id: "b", t: "Turn back", s: "It's too risky", cost: 60, r: "the top was half an hour away." },
          { id: "c", t: "Go round on the snow", s: "Traverse the face", cost: 40, r: "the snow cracks under you." } ],
        truth: "One of the climbers jammed himself into a crack between the rock and the snow and worked his way up, then brought his partner up after him." },
      { when: "29 May: On top of the world", setup: "You've made it. You're standing higher than anyone ever has. Your oxygen is limited.",
        opts: [
          { id: "a", t: "Stay about 15 minutes", s: "Photos, then straight back down", cost: 0, r: "Quick photos, then down while you still can." },
          { id: "b", t: "Stay an hour and enjoy it", s: "You'll never be here again", cost: 30, r: "you run out of oxygen on the way down." },
          { id: "c", t: "Leave straight away", s: "No photos, nothing", cost: 5, r: "nobody believes you made it." } ],
        truth: "The pair spent about 15 minutes on the summit, taking photographs, before heading back down." }
    ],
    identify: { options: ["The first ascent of Everest (1953)", "Mallory and Irvine's climb (1924)", "The 1996 Everest disaster", "The first ascent of K2 (1954)"],
      clues: ["The news reached Britain on the day of a coronation.", "The two climbers were from New Zealand and Nepal."] },
    bonus: { pre: "...the first pair, who turned back about 100 metres short, were Charles Evans and Tom", post: ". Over.", answer: "Bourdillon", accept: ["bourdillon", "tom bourdillon"] },
    ending: "Edmund Hillary and Tenzing Norgay reached the top of Everest on 29 May 1953, the first people known to have done it."
  },
  {
    id: "napoleon1812", codename: "Winter", brief: "Pack a scarf. Pack ten.",
    stake: { label: "Army still standing", start: 100, unit: "%", headline: "{v}% of the army made it back." },
    story: "You're an emperor with the biggest army Europe has ever seen, around 600,000 men. A huge neighbouring empire has broken its deal with you. You're on its border, and it's June.",
    steps: [
      { when: "June: The border", setup: "Your enemy's land is vast and poor. Feeding this many men there will be very hard.",
        opts: [
          { id: "a", t: "Invade", s: "Crush them in one quick campaign", cost: 20, r: "In you go. Supplies are already falling behind." },
          { id: "b", t: "Don't invade", s: "Squeeze them with trade instead", cost: 0, r: "no glory, but no frozen army either." },
          { id: "c", t: "Take a small army", s: "Fast and easy to feed", cost: 10, r: "they keep retreating, and you can't catch them." } ],
        truth: "The real emperor invaded, expecting a short campaign with one big battle." },
      { when: "August: They won't stand and fight", setup: "The enemy keeps retreating, burning crops as they go. Your men are dying of heat, hunger and disease without a big battle.",
        opts: [
          { id: "a", t: "Keep pushing deeper", s: "They'll have to fight for their capital", cost: 20, r: "Further from home. Further from food." },
          { id: "b", t: "Stop for the winter", s: "Dig in where you are and go again in spring", cost: 5, r: "a long, dull winter, with most of your army still alive." },
          { id: "c", t: "Turn back now", s: "Cut your losses", cost: 5, r: "embarrassing, but the army survives." } ],
        truth: "He pushed on deeper and deeper, losing huge numbers of men to hunger, heat and disease before a single major battle." },
      { when: "September: The capital is empty", setup: "After one enormous, bloody battle, you march into their old capital. It's almost deserted, and then fires break out everywhere.",
        opts: [
          { id: "a", t: "Wait for them to surrender", s: "Surely they'll negotiate now", cost: 15, r: "You wait. And wait. Nobody comes." },
          { id: "b", t: "Leave straight away", s: "Head for winter quarters", cost: 5, r: "you're out before the snow." },
          { id: "c", t: "March on their other capital", s: "Finish it", cost: 25, r: "it's further away than it looks on the map." } ],
        truth: "He stayed in the burned city for over a month, waiting for an offer of peace that never came." },
      { when: "October: The way home", setup: "You finally leave. The fastest road home is the one you came in on, but you've already stripped it of food. A southern route is untouched, but it's guarded.",
        opts: [
          { id: "a", t: "The road you came in on", s: "You know it, even if it's bare", cost: 20, r: "No food, and winter has come early." },
          { id: "b", t: "Fight through to the south", s: "Fresh land, fresh food", cost: 10, r: "a hard fight, but your men eat." },
          { id: "c", t: "Split up and go separately", s: "Smaller groups find food more easily", cost: 15, r: "the smaller groups get picked off." } ],
        truth: "After being blocked to the south, the army ended up retreating along the same devastated road it had come in on, as winter set in." },
      { when: "November: The frozen river", setup: "Your starving army reaches a river. The bridge has been destroyed and enemy armies are closing in.",
        opts: [
          { id: "a", t: "Build bridges in the icy water", s: "Your engineers will have to stand in it", cost: 10, r: "The engineers hold the bridges. Thousands still don't get across." },
          { id: "b", t: "Surrender", s: "It's over", cost: 20, r: "the prisoners don't survive the winter either." },
          { id: "c", t: "Search for another crossing", s: "Head upstream", cost: 15, r: "the enemy gets there first." } ],
        truth: "Engineers stood in the freezing river to build two bridges. Much of the army got across, but thousands were left behind when the bridges were burned." }
    ],
    identify: { options: ["Napoleon's invasion of Russia (1812)", "Hitler's invasion of the Soviet Union (1941)", "Charles XII's invasion of Russia (1708)", "The Crimean War (1853–56)"],
      clues: ["The army's leader had conquered most of Europe.", "The capital that burned was Moscow."] },
    bonus: { pre: "...the river where the engineers built bridges in freezing water was the", post: ". Over.", answer: "Berezina", accept: ["berezina", "beresina", "berezina river"] },
    ending: "Napoleon invaded Russia in June 1812 with roughly 600,000 men. Fewer than 100,000 are thought to have made it back."
  },
  {
    id: "bligh1789", codename: "Cast Adrift", brief: "Sea air. Lots of it. Not much else.",
    stake: { label: "Men alive", start: 19, unit: "men", headline: "{v} of 19 men reached land." },
    story: "Your crew has mutinied. You and 18 loyal men have been forced into a 7-metre open boat in the middle of the Pacific, with a few days' food, a compass and a pocket watch. No charts.",
    steps: [
      { when: "Day 1: Supplies", setup: "There's an island in sight. You need water and food, but you don't know how the people there will treat you.",
        opts: [
          { id: "a", t: "Land and trade for food", s: "You need supplies, whatever the risk", cost: 1, r: "Things turn ugly on the beach. One man doesn't make it back to the boat." },
          { id: "b", t: "Sail straight past", s: "Don't risk it", cost: 3, r: "you're short of water from day one." },
          { id: "c", t: "Send two men to scout first", s: "Test the water", cost: 2, r: "they don't come back." } ],
        truth: "They landed to look for food and water. Things turned hostile, and one man was killed covering their escape." },
      { when: "Day 3: Where to?", setup: "The nearest islands are close but could be dangerous. The nearest European settlement is about 6,700 km away.",
        opts: [
          { id: "a", t: "Sail for the distant settlement", s: "Don't stop at the nearer islands", cost: 0, r: "A very long way. But nobody's waiting on a beach for you." },
          { id: "b", t: "Island-hop", s: "Stop wherever you can for supplies", cost: 6, r: "the next beach goes worse than the first." },
          { id: "c", t: "Wait for a passing ship", s: "Stay near the islands", cost: 8, r: "no ship comes for a very long time." } ],
        truth: "The captain chose to sail for a European settlement thousands of kilometres away rather than risk landing on the nearer islands." },
      { when: "Week 1: Rationing", setup: "There's barely any food. Some of the men want to eat more now, while they've still got strength.",
        opts: [
          { id: "a", t: "Tiny, strict rations", s: "Weigh every portion with a musket ball", cost: 0, r: "Everyone's starving. Everyone's alive." },
          { id: "b", t: "Eat properly now", s: "Keep your strength up", cost: 6, r: "the food runs out halfway." },
          { id: "c", t: "Let each man manage his own", s: "Treat them like adults", cost: 4, r: "fights break out over the last biscuits." } ],
        truth: "Food was rationed to tiny amounts, weighed out using a musket ball as a weight." },
      { when: "Week 4: A reef and land", setup: "You reach a great reef with small, empty islands inside it. The men are desperate to rest, but they're mutinous again.",
        opts: [
          { id: "a", t: "Land briefly, then keep going", s: "Rest, gather shellfish, stay firm", cost: 0, r: "A few days of oysters and arguments, then back to sea." },
          { id: "b", t: "Stay until everyone's recovered", s: "Take as long as it takes", cost: 4, r: "the supplies you gathered run out before you leave." },
          { id: "c", t: "Don't land at all", s: "Keep everyone in the boat", cost: 3, r: "exhausted men start to collapse." } ],
        truth: "They stopped on small islands inside the reef to rest and gather shellfish, then sailed on. The captain faced down an argument with a cutlass." },
      { when: "Week 7: Nearly there", setup: "You've been at sea for nearly seven weeks. Men are close to death. Land is somewhere ahead, but you're not sure exactly where.",
        opts: [
          { id: "a", t: "Hold your course", s: "Trust your navigation", cost: 0, r: "There it is." },
          { id: "b", t: "Land at the first beach you see", s: "Anywhere will do", cost: 3, r: "it's the wrong side of the island, with no town." },
          { id: "c", t: "Change course for a bigger island", s: "Easier to hit", cost: 4, r: "it adds days you don't have." } ],
        truth: "Navigating by eye and memory, he reached the settlement after 47 days at sea, without losing another man on the voyage." }
    ],
    identify: { options: ["Captain Bligh's voyage after the Bounty mutiny (1789)", "The wreck of the Essex (1820)", "The Medusa raft (1816)", "Shackleton's James Caird voyage (1916)"],
      clues: ["It began with a mutiny on a ship carrying breadfruit plants.", "The captain's name was William Bligh."] },
    bonus: { pre: "...the first island, where they were attacked on the beach, was", post: ". Over.", answer: "Tofua", accept: ["tofua", "tofoa"] },
    ending: "After the mutiny on HMS Bounty in April 1789, William Bligh sailed 18 men about 6,700 km to Timor in 47 days. Only John Norton, killed on Tofua, was lost on the voyage."
  },
  {
    id: "greatfire1666", codename: "Pudding", brief: "Smells like toast. Lots of toast.",
    stake: { label: "City still standing", start: 100, unit: "%", headline: "{v}% of the city was left standing." },
    story: "You're the mayor of a crowded city full of wooden houses, packed tight together. It's been a long, dry summer. In the early hours, someone hammers on your door. A fire has started at a bakery.",
    steps: [
      { when: "Sunday, 3 am: The first look", setup: "You arrive to find a few houses burning. The fire-fighters want to pull down the houses around it to stop it spreading. The owners are furious.",
        opts: [
          { id: "a", t: "Say it's nothing and go home", s: "It's only a few houses", cost: 30, r: "Back to bed. The wind picks up." },
          { id: "b", t: "Pull the houses down now", s: "Owners can moan later", cost: 0, r: "a few angry homeowners, and the fire runs out of fuel." },
          { id: "c", t: "Organise a bucket chain", s: "Water from the river", cost: 15, r: "buckets against wooden houses in a strong wind." } ],
        truth: "The real mayor reportedly dismissed it, saying a woman could put it out, and went back to bed without ordering houses pulled down." },
      { when: "Sunday morning: Spreading", setup: "The fire has reached the warehouses by the river, full of oil, tar and coal. A man arrives saying the king wants houses pulled down.",
        opts: [
          { id: "a", t: "Try, but it's too slow", s: "People won't let you near their homes", cost: 20, r: "The fire moves faster than your men." },
          { id: "b", t: "Bring in soldiers to clear the way", s: "Force it", cost: 10, r: "ugly scenes, but proper gaps get cleared." },
          { id: "c", t: "Focus on saving the warehouses", s: "That's where the money is", cost: 15, r: "the warehouses go up anyway." } ],
        truth: "Ordered by the king to pull down houses, the mayor complained that people wouldn't obey him and the fire was spreading faster than they could work." },
      { when: "Monday: Who's in charge?", setup: "The fire is out of control. The king's brother offers to take over fighting it with soldiers.",
        opts: [
          { id: "a", t: "Let the royals take over", s: "They've got the men", cost: 5, r: "Order at last, but a day late." },
          { id: "b", t: "Keep control yourself", s: "It's your city", cost: 15, r: "you're out of your depth, and everyone can see it." },
          { id: "c", t: "Leave it to the parishes", s: "Each area fights its own fire", cost: 20, r: "nobody works together." } ],
        truth: "The king's brother took charge of firefighting, setting up posts around the city manned by soldiers and volunteers." },
      { when: "Tuesday: The cathedral", setup: "The huge cathedral is in the fire's path. People have stuffed it with their belongings, thinking stone walls will protect them.",
        opts: [
          { id: "a", t: "Let people keep using it", s: "Stone doesn't burn", cost: 15, r: "The roof catches, and the lead pours off it like rain." },
          { id: "b", t: "Clear it and make a firebreak", s: "Demolish around it", cost: 5, r: "you lose the houses, but maybe not the cathedral." },
          { id: "c", t: "Soak it with water", s: "Every bucket you've got", cost: 10, r: "the scaffolding round it catches." } ],
        truth: "The old cathedral, full of goods people had stored there and covered in wooden scaffolding, burned on Tuesday night." },
      { when: "Wednesday: Last stand", setup: "The wind is finally dropping. You could blast gaps in the fire's path with gunpowder.",
        opts: [
          { id: "a", t: "Blow up houses with gunpowder", s: "Make big gaps fast", cost: 15, r: "Loud, frightening, and it works." },
          { id: "b", t: "Keep pulling them down by hand", s: "Slower, but safer", cost: 25, r: "the fire jumps the gaps before you finish." },
          { id: "c", t: "Let it burn out", s: "The wind's dropping anyway", cost: 30, r: "it burns out, a lot later and a lot bigger." } ],
        truth: "Gunpowder was used to blow up buildings and create firebreaks, and with the wind dropping, the fire was finally brought under control." }
    ],
    identify: { options: ["The Great Fire of London (1666)", "The Great Chicago Fire (1871)", "The Great Fire of Rome (64 AD)", "The San Francisco fire (1906)"],
      clues: ["It started in a baker's shop on Pudding Lane.", "Samuel Pepys wrote about it in his diary."] },
    bonus: { pre: "...the Lord Mayor who went back to bed was Sir Thomas", post: ". Over.", answer: "Bloodworth", accept: ["bloodworth", "thomas bloodworth", "bludworth"] },
    ending: "The Great Fire of London, 2–6 September 1666, destroyed about 85% of the City inside the walls, including 13,200 houses, 87 churches and old St Paul's Cathedral."
  },
  {
    id: "mincemeat1943", codename: "The Briefcase", brief: "Bit of a stiff one, this. You'll see.",
    stake: { label: "Invasion surprise", start: 100, unit: "%", headline: "Invasion surprise held at {v}%." },
    story: "You work in wartime intelligence. Your side is about to invade an island that's an obvious target. You need the enemy to believe the attack is coming somewhere else.",
    steps: [
      { when: "Winter: The idea", setup: "Your team has a strange idea: plant fake secret plans on a dead body and let it wash up where enemy spies will find it.",
        opts: [
          { id: "a", t: "Try the dead body plan", s: "Weird enough that it might work", cost: 0, r: "Off you go, looking for a suitable body." },
          { id: "b", t: "Fake radio messages", s: "The usual way", cost: 25, r: "they've heard fake radio traffic before." },
          { id: "c", t: "Send a double agent", s: "A live person is more convincing", cost: 20, r: "he's caught and talks." } ],
        truth: "British intelligence decided to plant fake documents on a dead body and let it wash up on a foreign coast." },
      { when: "Spring: Making him real", setup: "You've got a body and some fake letters. Spies will check every detail of who this man supposedly was.",
        opts: [
          { id: "a", t: "Give him a whole life", s: "Love letters, receipts, theatre tickets", cost: 0, r: "He's got a fiancée, an overdraft and a bad week." },
          { id: "b", t: "Just the documents", s: "Keep it simple", cost: 30, r: "a man with nothing but secret papers looks planted." },
          { id: "c", t: "Make him a famous general", s: "Bigger fish, bigger bait", cost: 25, r: "someone notices the real general is alive." } ],
        truth: "They gave the dead man a full invented life, with love letters, a photo of a fiancée, a bank letter and theatre ticket stubs in his pockets." },
      { when: "April: Where to drop him", setup: "You need the body found by people who'll pass the papers on to the enemy.",
        opts: [
          { id: "a", t: "Off a neutral country's coast", s: "Near a town with a known enemy agent", cost: 0, r: "He washes up exactly where you hoped." },
          { id: "b", t: "In enemy-held waters", s: "Straight to them", cost: 20, r: "too convenient. They smell a rat." },
          { id: "c", t: "Drop him from a plane", s: "A crash looks natural", cost: 15, r: "the body is too badly damaged to trust." } ],
        truth: "A submarine released the body off a neutral country's coast, near a town where an enemy agent was known to be active." },
      { when: "May: The papers come back", setup: "The neutral country hands the briefcase back, apparently unopened. Did the enemy see the letters?",
        opts: [
          { id: "a", t: "Check them, and act worried", s: "Ask anxiously for the papers back", cost: 0, r: "The letters were opened and resealed. They've read them." },
          { id: "b", t: "Assume it failed", s: "Change the invasion plan", cost: 30, r: "you scrap a plan that was working." },
          { id: "c", t: "Say nothing at all", s: "Silence is safest", cost: 10, r: "the enemy wonders why nobody seems to care." } ],
        truth: "Tests showed the letters had been opened and resealed. The British kept up the act, sending messages that suggested they were desperate to get them back." },
      { when: "Summer: Did it work?", setup: "Intercepted messages show the enemy moving troops and ships away from your real target.",
        opts: [
          { id: "a", t: "Go ahead with the real invasion", s: "Strike while they're looking the wrong way", cost: 0, r: "Your troops land against far less than they feared." },
          { id: "b", t: "Switch to the fake target", s: "Their troops have moved, so maybe go there", cost: 40, r: "you've just invaded the place they're now defending." },
          { id: "c", t: "Delay to see more", s: "Make sure", cost: 15, r: "they work it out." } ],
        truth: "Enemy troops and ships were moved away from the real target, and the invasion went ahead that summer against far weaker defences." }
    ],
    identify: { options: ["Operation Mincemeat (1943)", "Operation Fortitude (1944)", "The Cambridge Five spy ring", "Operation Overlord (1944)"],
      clues: ["The real target was Sicily.", "The dead man's body washed up in Spain."] },
    bonus: { pre: "...the dead man was given a new identity: Major William", post: ", Royal Marines. Over.", answer: "Martin", accept: ["martin", "william martin", "major martin", "major william martin"] },
    ending: "Operation Mincemeat used the body of Glyndwr Michael, disguised as 'Major William Martin', to fool German intelligence before the Allied invasion of Sicily in July 1943."
  },
  {
    id: "scott1912", codename: "Second", brief: "Cold one again. Sorry. It's not going to go well.",
    stake: { label: "Pole party alive", start: 5, unit: "men", headline: "{v} of 5 men made it home." },
    story: "You're leading a team racing to be first to the South Pole. A rival team, using dogs and skis, has set off from a different base. You have the walk of your lives ahead.",
    steps: [
      { when: "Planning: How to haul", setup: "You need to drag tonnes of supplies across the ice. You can rely on dogs, ponies, early motor sledges or your own men.",
        opts: [
          { id: "a", t: "Ponies and motor sledges", s: "With men hauling the last stretch", cost: 1, r: "The motors break, the ponies die, and men end up pulling everything." },
          { id: "b", t: "Lots of dogs", s: "Fast, and good on ice", cost: 0, r: "the dogs fly across the ice." },
          { id: "c", t: "Men only", s: "Nothing to break or die", cost: 1, r: "slow. Very, very slow." } ],
        truth: "The leader relied mostly on ponies and motor sledges, with dogs as back-up. The motors broke down early, the ponies struggled, and the men ended up hauling the sledges themselves." },
      { when: "Autumn before: Laying depots", setup: "Before winter, you lay a big food depot on the route. The ponies are struggling. You're still 50 km short of where you planned.",
        opts: [
          { id: "a", t: "Leave it here", s: "Save the ponies", cost: 1, r: "The depot sits further from the Pole than planned. That's going to matter." },
          { id: "b", t: "Push on to the planned spot", s: "Lose a few ponies if you have to", cost: 0, r: "a brutal trip, but the depot's where it should be." },
          { id: "c", t: "Lay two smaller depots", s: "Split the difference", cost: 0, r: "more work, but better spaced." } ],
        truth: "The main depot was laid about 50 km short of its planned position, because the ponies were struggling." },
      { when: "January: The final team", setup: "Near the Pole, you send the last support team back. The tent, food and plans are all set up for four men.",
        opts: [
          { id: "a", t: "Take five", s: "One more man for the glory", cost: 1, r: "Five men squeeze into a tent for four, sharing food for four." },
          { id: "b", t: "Take four, as planned", s: "Stick to the maths", cost: 0, r: "one disappointed man goes home, safely." },
          { id: "c", t: "Take three", s: "Lighter and faster", cost: 0, r: "fewer to haul, but more for each man to do." } ],
        truth: "The leader took five men to the Pole instead of four, even though the tent, skis and rations had been planned for four." },
      { when: "Return: The rocks", setup: "On the way back, you collect rare fossil rocks. They weigh about 15 kg. Everyone is exhausted and starving.",
        opts: [
          { id: "a", t: "Keep the rocks", s: "They're scientifically priceless", cost: 1, r: "15 kg of fossils on a sledge you can barely pull." },
          { id: "b", t: "Leave them", s: "Every kilo counts", cost: 0, r: "science loses out. You don't." },
          { id: "c", t: "Leave them with a marker", s: "Come back for them later", cost: 0, r: "you can collect them next year, if there is one." } ],
        truth: "They kept around 15 kg of geological samples on the sledge all the way back." },
      { when: "March: The blizzard", setup: "Three of you are left, about 18 km from a big food depot. A blizzard has pinned you in your tent. Food and fuel are almost gone.",
        opts: [
          { id: "a", t: "Wait for it to pass", s: "You can't see anything out there", cost: 1, r: "It doesn't pass." },
          { id: "b", t: "Make a dash for the depot", s: "Go now, whatever the weather", cost: 0, r: "a horrific day, but you stumble into the depot." },
          { id: "c", t: "Send the fittest man alone", s: "He brings food back", cost: 0, r: "he makes it, and comes back with fuel." } ],
        truth: "Trapped by a blizzard about 18 km from the depot, the last three men died in their tent." }
    ],
    identify: { options: ["Scott's Terra Nova expedition (1910–13)", "Amundsen's South Pole expedition (1910–12)", "Shackleton's Nimrod expedition (1907–09)", "The Franklin expedition (1845–48)"],
      clues: ["They reached the Pole and found the rival team had got there first.", "One man walked out into the blizzard saying he might be some time."] },
    bonus: { pre: "...the depot they were trying to reach, 18 km away, was called", post: " Depot. Over.", answer: "One Ton", accept: ["one ton", "one ton depot", "1 ton"] },
    ending: "Robert Falcon Scott's party reached the South Pole on 17 January 1912, a month after Roald Amundsen. All five died on the way back. Scott, Wilson and Bowers were found in their tent about 18 km from One Ton Depot."
  },
  {
    id: "kontiki1947", codename: "Balsa", brief: "Bring sun cream. And a very strong stomach.",
    stake: { label: "Crew alive", start: 6, unit: "men", headline: "{v} of 6 crew made it across." },
    story: "Experts say ancient people from South America couldn't have sailed across the Pacific. You think they did. To prove it, you'll try it yourself, with five friends, on a raft built the ancient way.",
    steps: [
      { when: "Peru: Building the raft", setup: "You can build with modern materials, or copy ancient rafts using only balsa logs, rope and wood.",
        opts: [
          { id: "a", t: "The ancient way", s: "Balsa logs lashed with rope, no nails", cost: 0, r: "Experts say it'll fall apart in a fortnight." },
          { id: "b", t: "Bolt it together", s: "Modern metal fixings", cost: 2, r: "the bolts rip loose in the first big swell." },
          { id: "c", t: "Add a modern hull underneath", s: "Belt and braces", cost: 0, r: "it floats fine, but proves nothing." } ],
        truth: "They built the raft from nine balsa logs lashed together with hemp rope, with no nails or wire, copying ancient designs." },
      { when: "Week 2: Waterlogged?", setup: "Experts warned the balsa would soak up water and sink. A crew member cuts a chip off a log. It's wet inside.",
        opts: [
          { id: "a", t: "Keep going", s: "Trust the old builders", cost: 0, r: "The sap in the green logs keeps the water out. Just." },
          { id: "b", t: "Turn back", s: "Don't risk it", cost: 0, r: "you prove nothing and the experts were right, apparently." },
          { id: "c", t: "Lighten the raft", s: "Throw supplies over", cost: 2, r: "you run short of water mid-Pacific." } ],
        truth: "They kept going. The fresh balsa held enough sap to stay afloat for the whole voyage." },
      { when: "Week 6: Man overboard", setup: "A crew member falls overboard. The raft can't turn round against the wind. He's falling behind fast.",
        opts: [
          { id: "a", t: "A strong swimmer goes after him", s: "With a lifebelt on a line", cost: 0, r: "Two men in the water, one rope, and they both come back." },
          { id: "b", t: "Throw everything that floats", s: "And hope he grabs something", cost: 1, r: "he can't reach any of it." },
          { id: "c", t: "Launch the little dinghy", s: "Row after him", cost: 1, r: "the dinghy flips in the swell." } ],
        truth: "One of the crew swam out with a lifebelt on a line, reached him, and the rest of the crew hauled them both back." },
      { when: "Week 13: Reef ahead", setup: "After more than three months at sea, you're being pushed towards a coral reef. The waves are smashing over it.",
        opts: [
          { id: "a", t: "Brace and hold on", s: "Ride the raft onto the reef", cost: 0, r: "Smashed, soaked, battered, alive." },
          { id: "b", t: "Jump and swim for it", s: "Get off the raft", cost: 3, r: "the coral cuts you to pieces." },
          { id: "c", t: "Try to sail round it", s: "Find a gap", cost: 1, r: "the raft can't steer well enough." } ],
        truth: "They tied down their kit, held onto the raft as it was thrown onto the reef, and all six survived." },
      { when: "After: Proof", setup: "You've crossed. People will argue about what it proves. How do you tell the story?",
        opts: [
          { id: "a", t: "Write a book and make a film", s: "Let everyone see it", cost: 0, r: "The book sells in the millions." },
          { id: "b", t: "Only publish a science paper", s: "Keep it serious", cost: 0, r: "about twelve people read it." },
          { id: "c", t: "Keep quiet", s: "You know what you did", cost: 0, r: "nobody ever finds out." } ],
        truth: "The leader wrote a bestselling book about the voyage, and his documentary film about it won an Oscar." }
    ],
    identify: { options: ["The Kon-Tiki expedition (1947)", "The Ra II expedition (1970)", "The voyage of the Hōkūleʻa (1976)", "The Brendan voyage (1976)"],
      clues: ["The leader was a Norwegian adventurer.", "The raft was named after an Inca sun god."] },
    bonus: { pre: "...after 101 days at sea, the raft was wrecked on the reef of an atoll called", post: ". Over.", answer: "Raroia", accept: ["raroia"] },
    ending: "Thor Heyerdahl and five crew sailed the balsa raft Kon-Tiki about 6,900 km from Peru to the Raroia atoll in 1947. All six survived."
  },
  {
    id: "hastings1066", codename: "The Ridge", brief: "Wear something with a visor.",
    stake: { label: "Chance of keeping the crown", start: 100, unit: "%", headline: "Your chance of keeping the crown ended at {v}%." },
    story: "You've been king for nine months. Two different rivals want your throne. One has just landed in the north with a huge army. The other is waiting across the sea in the south for the wind to change.",
    steps: [
      { when: "September: The north", setup: "The northern invaders have beaten your local earls. You're in the south, watching for the other invasion.",
        opts: [
          { id: "a", t: "March north fast", s: "Deal with them first", cost: 10, r: "A brilliant win. And now you're at the wrong end of the country." },
          { id: "b", t: "Stay in the south", s: "The southern threat is bigger", cost: 10, r: "the north falls to the invaders." },
          { id: "c", t: "Send half the army north", s: "Cover both", cost: 20, r: "both halves are too small." } ],
        truth: "The king marched his army north at astonishing speed and crushed the northern invaders in a surprise attack." },
      { when: "Days later: They've landed", setup: "Just after your victory, news arrives: the second rival has landed on the south coast and is burning villages.",
        opts: [
          { id: "a", t: "Rush south straight away", s: "Defend your people", cost: 25, r: "Exhausted men, marching hundreds of kilometres again." },
          { id: "b", t: "Rest and gather more men", s: "Make them come to you", cost: 5, r: "slower, but your army doubles." },
          { id: "c", t: "Offer to negotiate", s: "Buy time", cost: 10, r: "he isn't interested, but you get time." } ],
        truth: "The king raced south within days, gathering what men he could on the way, instead of waiting for his full army." },
      { when: "October: The battlefield", setup: "You find a good ridge to defend. Your men can form a wall of shields along the top.",
        opts: [
          { id: "a", t: "Hold the ridge", s: "Make them attack uphill", cost: 0, r: "Your shield wall holds, hour after hour." },
          { id: "b", t: "Attack their camp at night", s: "Surprise them", cost: 15, r: "your tired men get lost in the dark." },
          { id: "c", t: "Wait for them to run out of food", s: "Starve them out", cost: 5, r: "they just raid more villages." } ],
        truth: "The king's army formed a shield wall along the top of a ridge, and for hours it held against attack after attack." },
      { when: "Afternoon: They're running", setup: "Part of the enemy army turns and runs downhill. Some of your men want to chase them.",
        opts: [
          { id: "a", t: "Let your men chase them", s: "Finish them off", cost: 35, r: "The running stops. They turn round. Your men are cut off in the open." },
          { id: "b", t: "Hold the line", s: "Nobody leaves the wall", cost: 0, r: "they try to lure you again. You don't bite." },
          { id: "c", t: "Advance slowly together", s: "Push forward as one", cost: 10, r: "the wall stays together but gets thinner." } ],
        truth: "Groups of the king's men broke ranks to chase retreating enemies, possibly faked retreats, and were surrounded and cut down." },
      { when: "Late afternoon: The end", setup: "Your wall is getting thin. Arrows are falling. Your brothers have been killed.",
        opts: [
          { id: "a", t: "Stand and fight under your banner", s: "Kings don't run", cost: 30, r: "The banner falls with you under it." },
          { id: "b", t: "Retreat into the woods", s: "Live to fight another day", cost: 10, r: "you're alive, and still king, just about." },
          { id: "c", t: "Surrender", s: "Make a deal", cost: 25, r: "the deal involves a monastery for the rest of your life." } ],
        truth: "The king stood with his housecarls under his banner and was killed late in the day. His army collapsed soon after." }
    ],
    identify: { options: ["The Battle of Hastings (1066)", "The Battle of Bosworth (1485)", "The Battle of Stamford Bridge (1066)", "The Battle of Agincourt (1415)"],
      clues: ["The winner became known as 'the Conqueror'.", "The king who died was Harold."] },
    bonus: { pre: "...the invaders from Normandy first landed in the south at", post: ". Over.", answer: "Pevensey", accept: ["pevensey", "pevensey bay"] },
    ending: "Harold II beat Harald Hardrada at Stamford Bridge on 25 September 1066, then lost to William of Normandy at Hastings on 14 October, where he was killed."
  },
  {
    id: "entebbe1976", codename: "4,000 km", brief: "Long way to go, this one. Hope you like airports.",
    stake: { label: "Hostages home", start: 106, unit: "hostages", headline: "{v} of 106 hostages got home." },
    story: "Hijackers have taken a passenger plane to an airport 4,000 km away. A dictator who seems to be helping them controls the country. Over a hundred hostages are being held in the old terminal building.",
    steps: [
      { when: "Day 2: Talk or act", setup: "The hijackers want prisoners released, or they'll start killing hostages. Your government is split.",
        opts: [
          { id: "a", t: "Pretend to negotiate", s: "While secretly planning a rescue", cost: 0, r: "The talks buy you days." },
          { id: "b", t: "Give them what they want", s: "Lives first", cost: 0, r: "the hostages come home, and every hijacker in the world takes note." },
          { id: "c", t: "Refuse to talk at all", s: "No deals with hijackers", cost: 10, r: "the deadline comes early." } ],
        truth: "The government agreed in public to negotiate, buying time while the military secretly planned a rescue." },
      { when: "Day 5: Getting there", setup: "The airport is 4,000 km away, past hostile countries. Your planes need to land without being spotted.",
        opts: [
          { id: "a", t: "Fly low at night", s: "Land in the dark behind a cargo flight", cost: 0, r: "Nobody notices four big planes in the dark." },
          { id: "b", t: "Fly high and fast", s: "Get there quickly", cost: 20, r: "radar picks you up an hour out." },
          { id: "c", t: "Parachute in", s: "Less noise than landing", cost: 15, r: "you land scattered across the airfield." } ],
        truth: "Four transport planes flew low through the night and landed in the dark, the first one right behind a scheduled cargo flight." },
      { when: "Landing: Getting close", setup: "Your troops need to drive up to the terminal without the guards opening fire.",
        opts: [
          { id: "a", t: "Disguise as the dictator's convoy", s: "A black car, just like his", cost: 3, r: "It almost works. A guard isn't fooled, and shots are fired." },
          { id: "b", t: "Sneak up on foot", s: "Quiet and slow", cost: 10, r: "too slow. The alarm goes up first." },
          { id: "c", t: "Drive straight at it", s: "Speed is everything", cost: 15, r: "the guards have time to react." } ],
        truth: "Commandos drove up in a black car made to look like the dictator's, with escort vehicles. Guards challenged them, shots were fired, and three hostages died in the crossfire." },
      { when: "The raid: Ninety minutes", setup: "You're in the terminal. Hijackers are down. The country's soldiers are firing from the control tower.",
        opts: [
          { id: "a", t: "Destroy their fighter jets on the ground", s: "So they can't chase you", cost: 0, r: "No jets come after you." },
          { id: "b", t: "Just get everyone on the planes", s: "Leave now", cost: 10, r: "fighter jets catch you over the lake." },
          { id: "c", t: "Hold the airport longer", s: "Search for more hijackers", cost: 10, r: "reinforcements arrive." } ],
        truth: "As the hostages were loaded, troops destroyed the fighter jets parked at the airport so they couldn't follow." },
      { when: "Leaving: One missing", setup: "One elderly hostage was taken to a hospital in the city before the raid. Getting her would mean a fight in the capital.",
        opts: [
          { id: "a", t: "Leave without her", s: "You can't reach her", cost: 1, r: "You leave. She doesn't survive." },
          { id: "b", t: "Send a team into the city", s: "Bring everyone home", cost: 15, r: "the team gets caught in the city." },
          { id: "c", t: "Ask the dictator to release her", s: "Through diplomats", cost: 1, r: "he refuses." } ],
        truth: "One hostage, who had been taken to hospital, was left behind. She was later killed." }
    ],
    identify: { options: ["The Entebbe raid (1976)", "The Iranian Embassy siege (1980)", "The Mogadishu rescue (1977)", "Operation Eagle Claw (1980)"],
      clues: ["It happened in Uganda.", "The country's leader at the time was Idi Amin."] },
    bonus: { pre: "...the rescue was given the code name Operation", post: ". Over.", answer: "Thunderbolt", accept: ["thunderbolt", "operation thunderbolt", "jonathan", "operation jonathan"] },
    ending: "Israeli commandos raided Entebbe airport on 4 July 1976. 102 hostages were rescued. Three died during the raid and one, Dora Bloch, was killed afterwards. The unit's commander, Yonatan Netanyahu, was also killed."
  },
  {
    id: "armada1588", codename: "The Wind", brief: "Bit choppy out there. Hold onto your hat.",
    stake: { label: "Ships afloat", start: 130, unit: "ships", headline: "{v} of 130 ships made it home." },
    story: "You command the greatest fleet ever put to sea: 130 ships. Your job is to sail up the Channel, meet your army on the coast, and carry it across to invade an island kingdom.",
    steps: [
      { when: "July: Sighted", setup: "The enemy fleet is smaller but faster, with longer-range guns. They're hanging back and firing at a distance.",
        opts: [
          { id: "a", t: "Keep a tight defensive formation", s: "Stick to the plan and head for the army", cost: 0, r: "The formation holds. Barely a scratch." },
          { id: "b", t: "Attack their ports", s: "Destroy them where they're anchored", cost: 15, r: "you're not allowed to, and the king finds out." },
          { id: "c", t: "Chase them down", s: "Make them fight up close", cost: 10, r: "they're faster. You can't catch them." } ],
        truth: "The fleet kept a tight crescent formation and sailed on up the Channel, as the king had ordered." },
      { when: "August: Waiting at anchor", setup: "You anchor off a port to wait for your army. But they aren't ready, and there's no deep harbour for your big ships.",
        opts: [
          { id: "a", t: "Anchor in the open and wait", s: "The army must be close", cost: 10, r: "You sit there, in the open, waiting." },
          { id: "b", t: "Sail on to find shelter", s: "Somewhere safer", cost: 5, r: "you miss the army, but keep your fleet together." },
          { id: "c", t: "Go home", s: "The plan's falling apart", cost: 0, r: "humiliating. But you get every ship home." } ],
        truth: "The fleet anchored off a port in an exposed spot to wait for an army that wasn't ready." },
      { when: "Midnight: Fire ships", setup: "Eight ships packed with burning tar and gunpowder are drifting towards you in the dark.",
        opts: [
          { id: "a", t: "Cut the anchor cables and scatter", s: "Get out of their way", cost: 15, r: "Chaos in the dark. Your formation is gone and your anchors are on the seabed." },
          { id: "b", t: "Tow them away with small boats", s: "Hold your positions", cost: 5, r: "risky work, but the fleet holds together." },
          { id: "c", t: "Sink them with gunfire", s: "Before they get close", cost: 10, r: "hard to hit in the dark." } ],
        truth: "Ships cut their anchor cables to escape. None burned, but the fleet scattered and lost its formation." },
      { when: "Next day: The battle", setup: "Your scattered ships are attacked at close range. The wind is pushing you north, away from your army.",
        opts: [
          { id: "a", t: "Go north round the islands", s: "The long way home", cost: 15, r: "Round the top, into the worst weather you've ever seen." },
          { id: "b", t: "Turn and fight your way back south", s: "Through the enemy fleet", cost: 20, r: "you lose ships in the narrow Channel." },
          { id: "c", t: "Shelter in a friendly port", s: "Repair and wait", cost: 5, r: "you're stuck, but afloat." } ],
        truth: "With the wind against them, the fleet sailed north to go home the long way, round the top of the islands." },
      { when: "Autumn: The storms", setup: "Off the coasts you've never charted, huge storms hit. Ships are short of water, and many lost their anchors in the fire-ship panic.",
        opts: [
          { id: "a", t: "Keep going, whatever the cost", s: "Get home", cost: 25, r: "Ship after ship is smashed on the rocks." },
          { id: "b", t: "Head far out to sea, away from the coast", s: "Stay off the rocks", cost: 10, r: "a longer trip, with fewer wrecks." },
          { id: "c", t: "Land and ask for help", s: "Shelter on shore", cost: 20, r: "the locals aren't friendly." } ],
        truth: "Storms drove many ships onto rocky, unfamiliar coasts. Without anchors, many couldn't hold off the rocks." }
    ],
    identify: { options: ["The Spanish Armada (1588)", "The Battle of Trafalgar (1805)", "The Battle of Lepanto (1571)", "The Dutch raid on the Medway (1667)"],
      clues: ["The fleet was sent to invade England.", "The queen on the throne of England was Elizabeth I."] },
    bonus: { pre: "...the battle the day after the fire ships, off the Flemish coast, is known as the Battle of", post: ". Over.", answer: "Gravelines", accept: ["gravelines", "gravelinas"] },
    ending: "The Spanish Armada of about 130 ships was broken up by English fire ships off Calais in August 1588. Around half the fleet never made it back to Spain."
  },
  {
    id: "yeager1947", codename: "Mach One", brief: "Bit of a sore one. Mind your ribs.",
    stake: { label: "Mission chance", start: 100, unit: "%", headline: "Mission chance held at {v}%." },
    story: "You're a test pilot. Your job: fly a rocket plane faster than the speed of sound. Some engineers think planes will shake apart if they try. Nobody has done it and lived.",
    steps: [
      { when: "Two days before: The injury", setup: "You fall off a horse and break two ribs. If the doctors find out, someone else gets your flight.",
        opts: [
          { id: "a", t: "Tell nobody official", s: "Get a civilian doctor to tape you up", cost: 0, r: "Your secret's safe. Your ribs are not." },
          { id: "b", t: "Tell your bosses", s: "Do it properly", cost: 30, r: "someone else flies, and gets the record." },
          { id: "c", t: "Delay the flight", s: "Say the weather's bad", cost: 15, r: "the brass get impatient." } ],
        truth: "The pilot had two ribs taped up by a local civilian doctor and kept the injury from the military." },
      { when: "Launch day: The door", setup: "To get into the rocket plane, you climb down from a bomber in mid-air. With broken ribs, you can't pull the cockpit door shut.",
        opts: [
          { id: "a", t: "Tell your engineer friend", s: "Ask him to rig something up", cost: 0, r: "He saws off a broom handle. It's just long enough." },
          { id: "b", t: "Grit your teeth and try", s: "Pain is temporary", cost: 20, r: "you can't do it. The flight's off." },
          { id: "c", t: "Fly with it loosely shut", s: "It'll probably hold", cost: 40, r: "it doesn't." } ],
        truth: "He told an engineer friend, who cut a short piece off a broom handle so he could lever the door shut." },
      { when: "The drop", setup: "The bomber releases you at high altitude. You light the rocket engine.",
        opts: [
          { id: "a", t: "Fire the chambers one at a time", s: "Build up speed carefully", cost: 0, r: "Smooth, steady, climbing." },
          { id: "b", t: "Fire everything at once", s: "Full power, now", cost: 25, r: "the plane lurches and you lose control." },
          { id: "c", t: "Glide first and check everything", s: "Make sure all is well", cost: 10, r: "you lose too much height." } ],
        truth: "He fired the rocket chambers in sequence and climbed steadily." },
      { when: "Shaking", setup: "As you get close to the speed of sound, the plane starts to buffet. Your controls go strange. Earlier test flights were stopped here.",
        opts: [
          { id: "a", t: "Use the moving tail to steer", s: "A trick you tested on earlier flights", cost: 0, r: "The nose answers. You're back in control." },
          { id: "b", t: "Back off the power", s: "Wait for it to settle", cost: 20, r: "no record today." },
          { id: "c", t: "Push through on the normal controls", s: "Just hold on", cost: 35, r: "the controls stop working completely." } ],
        truth: "The plane had an adjustable tail, and moving it gave the pilot control back when the normal controls got heavy near the speed of sound." },
      { when: "The needle jumps", setup: "The speed needle jumps off the scale. The shaking suddenly goes smooth. The people on the ground hear a boom.",
        opts: [
          { id: "a", t: "Keep it quiet for now", s: "It's top secret", cost: 0, r: "The world doesn't find out for months." },
          { id: "b", t: "Do it again, faster", s: "Push your luck", cost: 15, r: "you run out of fuel before you land." },
          { id: "c", t: "Radio it in for everyone", s: "Shout about it", cost: 5, r: "the secret's out, and your bosses aren't happy." } ],
        truth: "He became the first pilot confirmed to fly faster than sound in level flight. The military kept it secret for months." }
    ],
    identify: { options: ["Chuck Yeager breaking the sound barrier (1947)", "The first flight of Concorde (1969)", "Yuri Gagarin's first spaceflight (1961)", "The first jet flight (1939)"],
      clues: ["It happened over a desert in California.", "The plane was the Bell X-1."] },
    bonus: { pre: "...the pilot named his rocket plane after his wife:", post: ". Over.", answer: "Glamorous Glennis", accept: ["glamorous glennis", "glamorous glenis"] },
    ending: "Chuck Yeager flew the Bell X-1 'Glamorous Glennis' faster than the speed of sound on 14 October 1947, with two broken ribs."
  },
  {
    id: "greatescape1944", codename: "Three Tunnels", brief: "Bring a spoon. You'll be digging.",
    stake: { label: "Escapers home free", start: 76, unit: "men", headline: "{v} of 76 escapers made it home." },
    story: "You're an officer in a prisoner-of-war camp built on sandy soil, with microphones buried in the ground to hear tunnelling. You're planning the biggest escape ever attempted.",
    steps: [
      { when: "Spring: The plan", setup: "One tunnel can be found and lost. You could dig several at once.",
        opts: [
          { id: "a", t: "Dig three tunnels at once", s: "If one's found, there's still two", cost: 0, r: "Three tunnels, three nicknames, a lot of missing bed boards." },
          { id: "b", t: "Dig one, fast", s: "All effort in one place", cost: 20, r: "the guards find it, and that's that." },
          { id: "c", t: "Escape over the wire instead", s: "Quicker than digging", cost: 30, r: "the searchlights get you first." } ],
        truth: "The prisoners dug three tunnels at the same time, each with its own nickname." },
      { when: "Hiding the sand", setup: "Every metre dug means bright yellow sand that looks nothing like the grey topsoil. The guards are looking for it.",
        opts: [
          { id: "a", t: "Hide it in trouser bags", s: "Scatter it as you walk around", cost: 0, r: "Hundreds of men shuffling about, leaking sand." },
          { id: "b", t: "Fill the empty tunnel", s: "Pack one tunnel with sand from another", cost: 5, r: "less sand to hide, but one less tunnel." },
          { id: "c", t: "Bury it under the huts", s: "Out of sight", cost: 15, r: "the guards check under the huts." } ],
        truth: "Men carried sand in bags hidden inside their trousers and scattered it as they walked around the camp. Later, they also packed sand into one of the unused tunnels." },
      { when: "March: Going early", setup: "The tunnel is ready. Spring is weeks away. It's freezing and there's snow on the ground, but there are no moonlit nights coming soon.",
        opts: [
          { id: "a", t: "Go now", s: "The next dark night is a month away", cost: 25, r: "Out into the snow, in the dark." },
          { id: "b", t: "Wait for summer", s: "Better weather on the run", cost: 0, r: "a long wait, but warm nights to walk in." },
          { id: "c", t: "Send only a few", s: "The best German speakers", cost: 10, r: "fewer chances, better odds each." } ],
        truth: "They went on a moonless night in late March, with snow on the ground and freezing weather." },
      { when: "Night: The tunnel's short", setup: "The first man pops his head up. The tunnel ends short of the trees, in the open, close to a guard tower.",
        opts: [
          { id: "a", t: "Carry on anyway", s: "Use a rope signal to time each man", cost: 25, r: "Slow, nervy, and it goes on for hours." },
          { id: "b", t: "Stop and dig further", s: "Come back another night", cost: 5, r: "you lose the dark night, but the tunnel stays secret." },
          { id: "c", t: "Send everyone at once", s: "A mass breakout", cost: 30, r: "the guard tower sees everyone." } ],
        truth: "The tunnel came up short of the woods. They carried on, using a rope to signal each man when it was safe to go, which slowed the escape badly." },
      { when: "Out: On the run", setup: "You're out, in the snow, in enemy country. Trains are watched. Roads are watched.",
        opts: [
          { id: "a", t: "Spread out in all directions", s: "Trains, roads, on foot", cost: 23, r: "Most are caught within days." },
          { id: "b", t: "Stay hidden in the woods for a week", s: "Let the search die down", cost: 15, r: "the cold gets you first." },
          { id: "c", t: "Head for the nearest neutral border", s: "All of you, same route", cost: 25, r: "they just watch that one route." } ],
        truth: "76 men got out. 73 were recaptured, and 50 of them were executed on Hitler's orders. Only three made it home." }
    ],
    identify: { options: ["The Great Escape from Stalag Luft III (1944)", "The Colditz glider plan (1945)", "The Wooden Horse escape (1943)", "The Libby Prison escape (1864)"],
      clues: ["It was later made into a famous film with a motorbike chase.", "The camp was called Stalag Luft III."] },
    bonus: { pre: "...the three tunnels were nicknamed Tom, Dick and", post: ". Over.", answer: "Harry", accept: ["harry"] },
    ending: "76 men escaped from Stalag Luft III through the tunnel 'Harry' on 24–25 March 1944. 73 were recaptured and 50 were executed. Only three reached freedom."
  }
);
window.YC_CASES.push(
  {
    id: "gimli1983", codename: "Dead Stick", brief: "Bit quiet up there, this one. Too quiet.",
    stake: { label: "People aboard", start: 69, unit: "people", headline: "{v} of 69 people walked away." },
    story: "You're the captain of a brand-new passenger jet flying across Canada at 41,000 feet, with 69 people on board. A warning sound you've never heard before goes off in the cockpit.",
    steps: [
      { when: "41,000 feet: The warning", setup: "A fuel pressure warning comes on. Minutes later, one engine stops, then the other. The plane's new fuel gauges weren't working before take-off, so the fuel was worked out by hand.",
        opts: [
          { id: "a", t: "Start gliding and find a runway", s: "Assume the engines aren't coming back", cost: 0, r: "The cockpit goes very quiet, but the plane is still flying." },
          { id: "b", t: "Keep trying to restart them", s: "Everything goes into the engines", cost: 40, r: "there's no fuel to restart with, and you've lost height you needed." },
          { id: "c", t: "Dive to force air through the engines", s: "Speed might spin them back up", cost: 50, r: "you swap precious height for nothing." } ],
        truth: "Both engines stopped at around 41,000 feet. The crew realised the tanks were empty and began gliding the jet." },
      { when: "Gliding: Where to?", setup: "The big city airport is too far away. Your first officer remembers an old air force base nearby that he used to fly from.",
        opts: [
          { id: "a", t: "Turn for the old air force base", s: "It's close, and he knows it", cost: 0, r: "You bank towards a runway you can actually reach." },
          { id: "b", t: "Stretch for the city airport", s: "Proper emergency crews are there", cost: 69, r: "you come down short, in the fields." },
          { id: "c", t: "Put it down on a highway", s: "There's one right below", cost: 25, r: "the traffic and the lampposts don't move out of the way." } ],
        truth: "The first officer knew a former air force base nearby, and they turned towards it." },
      { when: "Final approach: Too high", setup: "You'll reach the runway, but you're far too high and too fast, and with no engines you've got no easy way to slow down.",
        opts: [
          { id: "a", t: "Sideslip it down", s: "Cross the controls and drop like a glider", cost: 0, r: "The jet drops sideways and sheds height fast." },
          { id: "b", t: "Circle round once", s: "Bleed off the height in a loop", cost: 50, r: "you don't have the height to come round again." },
          { id: "c", t: "Dive, then pull up late", s: "Trade the height for speed", cost: 30, r: "you arrive far too fast and run out of runway." } ],
        truth: "The captain, an experienced glider pilot, put the jet into a sideslip to lose height quickly." },
      { when: "Touchdown: The runway", setup: "The old runway is now a racing strip, and today there are people and cars on it.",
        opts: [
          { id: "a", t: "Land and brake as hard as you can", s: "Stop before you reach them", cost: 0, r: "The nose wheel collapses, the jet grinds along on its nose, and it stops short of the crowd." },
          { id: "b", t: "Land on the grass beside it", s: "Keep away from the people", cost: 20, r: "the soft ground flips the jet." },
          { id: "c", t: "Aim long, for the far end", s: "Give them time to scatter", cost: 15, r: "you run out of strip and into the barriers." } ],
        truth: "The runway had become a drag-racing strip with people on it. The crew braked hard, the nose wheel collapsed, and the jet stopped before reaching them." },
      { when: "On the ground: Smoke", setup: "There's a small fire in the nose and smoke in the cabin.",
        opts: [
          { id: "a", t: "Get everyone off down the slides", s: "Now, all exits", cost: 0, r: "A few bumps and bruises on the slides, and everyone's out." },
          { id: "b", t: "Keep everyone seated", s: "It's only a small fire", cost: 10, r: "the smoke spreads faster than you thought." },
          { id: "c", t: "Use the front exits only", s: "Keep it orderly", cost: 5, r: "the queue backs up into the smoke." } ],
        truth: "People came down the emergency slides with only minor injuries, and the small fire was put out." }
    ],
    identify: { options: ["Air Canada Flight 143, the 'Gimli Glider' (1983)", "US Airways Flight 1549 (2009)", "British Airways Flight 9 (1982)", "Air Transat Flight 236 (2001)"],
      clues: ["It happened over Canada in 1983.", "The fuel had been worked out in the wrong units."] },
    bonus: { pre: "...the fuel had been worked out in pounds instead of", post: "...", answer: "kilograms", accept: ["kilograms", "kilogram", "kilos", "kg"] },
    ending: "On 23 July 1983 Air Canada Flight 143 ran out of fuel at 41,000 feet after a mistake converting between units. The crew glided it to a former air base at Gimli, Manitoba, and all 69 people on board survived."
  },
  {
    id: "united232", codename: "No Hydraulics", brief: "Hold on to something. Anything.",
    stake: { label: "People aboard", start: 296, unit: "people", headline: "{v} of 296 people survived." },
    story: "You're flying a big three-engine jet across the middle of America with 296 people on board. There's a loud bang from the back of the plane.",
    steps: [
      { when: "Cruise: The bang", setup: "The tail engine has blown apart, and the debris has cut through all three hydraulic systems. The control wheel does nothing at all.",
        opts: [
          { id: "a", t: "Steer with the two wing engines", s: "More power on one side, less on the other", cost: 0, r: "It's crude, but the plane starts to answer." },
          { id: "b", t: "Keep fighting the controls", s: "Something might come back", cost: 150, r: "nothing comes back, and the plane rolls over." },
          { id: "c", t: "Shut down one more engine", s: "Balance the plane out", cost: 200, r: "you've just lost half of what little control you had." } ],
        truth: "With the flight controls gone, the crew found they could only steer by changing the power on the two remaining engines." },
      { when: "Minutes later: Help on board", setup: "A training captain who has studied this kind of failure happens to be sitting in the cabin.",
        opts: [
          { id: "a", t: "Bring him up to work the throttles", s: "Four people flying one plane", cost: 0, r: "He kneels between the seats and takes the throttles." },
          { id: "b", t: "Leave him in his seat", s: "Too many cooks", cost: 60, r: "your hands are full and the plane keeps wandering." },
          { id: "c", t: "Ask him to calm the passengers", s: "Keep the cabin steady", cost: 40, r: "the cabin's calm, the cockpit isn't." } ],
        truth: "An off-duty training captain travelling as a passenger came forward and worked the throttles while the pilots flew." },
      { when: "40 minutes out: The cabin", setup: "There's time to warn the cabin crew and the passengers before you try to land.",
        opts: [
          { id: "a", t: "Brief everyone for a crash landing", s: "Brace positions, move people, plan the exits", cost: 0, r: "The cabin crew get everyone ready." },
          { id: "b", t: "Say nothing, avoid panic", s: "Keep it quiet until the end", cost: 30, r: "nobody's ready when it happens." },
          { id: "c", t: "Tell them it'll be a normal landing", s: "Keep spirits up", cost: 15, r: "people unbuckle too early." } ],
        truth: "The cabin crew prepared the passengers for a crash landing." },
      { when: "The approach: A runway", setup: "Air traffic control is guiding you towards a mid-sized airport. You can only turn one way reliably.",
        opts: [
          { id: "a", t: "Take whatever runway you can line up with", s: "Even a closed one", cost: 0, r: "You line up, more or less, with a runway that's been closed." },
          { id: "b", t: "Go for the main runway", s: "It's longer", cost: 60, r: "you can't make the turn to reach it." },
          { id: "c", t: "Put it down in a field", s: "Avoid the town", cost: 120, r: "the field isn't as flat as it looked." } ],
        truth: "They lined up with a closed runway, the only one they could reach." },
      { when: "The last seconds: Too fast", setup: "You're coming in far too fast and sinking quickly, with no proper way to slow down.",
        opts: [
          { id: "a", t: "Hold it as steady as you can", s: "Ride it all the way down", cost: 112, r: "A wing clips the runway and the plane breaks apart. But many people walk out of the cornfield." },
          { id: "b", t: "Cut the power right back", s: "Slow down at all costs", cost: 160, r: "the nose drops and you hit hard." },
          { id: "c", t: "Add power at the last moment", s: "Soften the landing", cost: 140, r: "the extra power swings the plane sideways." } ],
        truth: "The plane hit the runway hard, a wing touched first, and it broke apart and caught fire. 112 people died, but 184 survived." }
    ],
    identify: { options: ["United Airlines Flight 232, Sioux City (1989)", "Japan Airlines Flight 123 (1985)", "American Airlines Flight 191 (1979)", "Air Canada Flight 143 (1983)"],
      clues: ["It happened in Iowa in 1989.", "The crew steered using nothing but engine power."] },
    bonus: { pre: "...the training captain who came forward to help was Denny", post: "...", answer: "Fitch", accept: ["fitch"] },
    ending: "On 19 July 1989 United Airlines Flight 232 lost all its flight controls when its tail engine failed. Steering only with engine power, the crew reached Sioux City, Iowa. 112 people died and 184 survived."
  },
  {
    id: "dday1944", codename: "The Weather Man", brief: "Biggest call of the lot, this. No pressure.",
    stake: { label: "Chance of success", start: 100, unit: "%", headline: "The chance of success ended at {v}%." },
    story: "You're in charge of the biggest seaborne invasion ever planned. Thousands of ships and more than a hundred thousand troops are ready. Everything depends on the weather, the tides and the moon.",
    steps: [
      { when: "4 June: The forecast", setup: "Your chief weatherman says a storm is about to hit the Channel on the day you've picked. Ships are already loaded.",
        opts: [
          { id: "a", t: "Postpone by a day", s: "Hold the fleet in port", cost: 0, r: "The storm hits, and your ships are safely tied up." },
          { id: "b", t: "Go anyway", s: "You'll never get everyone ready again", cost: 40, r: "landing craft swamp in the storm." },
          { id: "c", t: "Cancel for a month", s: "Wait for a proper spell of good weather", cost: 25, r: "the secret starts to leak." } ],
        truth: "On the weatherman's advice, the invasion was postponed by 24 hours as a storm hit the Channel." },
      { when: "5 June: A gap", setup: "The weatherman now predicts a short break in the storm: just enough for one day. The next suitable tides are about two weeks away.",
        opts: [
          { id: "a", t: "Go on the 6th", s: "Take the gap", cost: 0, r: "The order goes out. There's no calling it back now." },
          { id: "b", t: "Wait two weeks for the next tides", s: "Better weather, maybe", cost: 40, r: "two weeks later, the worst Channel storm in decades blows in." },
          { id: "c", t: "Go on the 7th", s: "One more day to be sure", cost: 30, r: "the tides are wrong and the gap has closed." } ],
        truth: "The commander decided to go on 6 June. As it turned out, the later date would have run into a huge storm." },
      { when: "Before the landings: The decoy", setup: "The enemy expects you to land at the narrowest point of the Channel. You're going somewhere else.",
        opts: [
          { id: "a", t: "Keep a fake army 'aimed' at the narrow crossing", s: "Dummy camps, fake radio traffic", cost: 0, r: "Enemy reserves stay put, waiting for an attack that never comes." },
          { id: "b", t: "Pull everything to the real beaches", s: "Every soldier counts", cost: 30, r: "the enemy works out where you're really going." },
          { id: "c", t: "Drop the fake army now", s: "It's done its job", cost: 20, r: "reserves start moving towards your beaches." } ],
        truth: "A fake army, with dummy equipment and fake radio messages, kept the enemy expecting a landing at the narrowest crossing." },
      { when: "Night of the 5th: Paratroopers", setup: "You can drop paratroopers behind the beaches in the dark to seize bridges and roads.",
        opts: [
          { id: "a", t: "Drop them at night", s: "Grab the bridges before dawn", cost: 10, r: "Many land in the wrong places, but enough take their targets." },
          { id: "b", t: "Wait for daylight", s: "They'll land where they should", cost: 25, r: "they're shot out of the sky." },
          { id: "c", t: "Don't use them", s: "Keep them in reserve", cost: 20, r: "enemy tanks reach the beaches." } ],
        truth: "Paratroopers dropped in the dark. Many were scattered, but enough reached their targets." },
      { when: "Dawn: The tide", setup: "The beaches are covered in obstacles that are hidden at high tide.",
        opts: [
          { id: "a", t: "Land at low tide, just after dawn", s: "See the obstacles, clear them", cost: 0, r: "A long run up the sand, but the obstacles are in plain sight." },
          { id: "b", t: "Land at high tide", s: "Less beach to cross", cost: 30, r: "landing craft rip open on hidden obstacles." },
          { id: "c", t: "Land in the dark", s: "Surprise", cost: 20, r: "boats get lost and land in the wrong places." } ],
        truth: "The landings went in at low tide, soon after dawn, so the beach obstacles could be seen and cleared." }
    ],
    identify: { options: ["D-Day, the Normandy landings (1944)", "The Dieppe Raid (1942)", "Operation Market Garden (1944)", "The Gallipoli landings (1915)"],
      clues: ["It happened in June 1944.", "It was the largest seaborne invasion in history."] },
    bonus: { pre: "...after a long silence, the commander said: 'OK, let's", post: ".'", answer: "go", accept: ["go"] },
    ending: "On 6 June 1944 Allied forces landed in Normandy. General Eisenhower had delayed the invasion by a day on the advice of his chief meteorologist, James Stagg, and then chose to go in a short break in the weather."
  },
  {
    id: "petrov1983", codename: "False Dawn", brief: "Night shift. Nothing ever happens on the night shift.",
    stake: { label: "Chance of peace", start: 100, unit: "%", headline: "The chance of peace held at {v}%." },
    story: "You're the duty officer in a bunker that watches for nuclear missile launches. The Cold War is at its tensest in years. It's just after midnight.",
    steps: [
      { when: "Just after midnight: The alarm", setup: "The screen lights up: one enemy missile has been launched. The system says it's highly reliable.",
        opts: [
          { id: "a", t: "Don't report an attack yet", s: "Check it first", cost: 0, r: "You pick up the phone, but you don't say the word 'attack'." },
          { id: "b", t: "Report an attack now", s: "That's what the rules say", cost: 60, r: "the alert races up the chain of command." },
          { id: "c", t: "Wake everyone and wait", s: "Get a second opinion", cost: 10, r: "the panic in the room makes it harder to think." } ],
        truth: "The officer on duty didn't report it as an attack straight away." },
      { when: "Minutes later: More launches", setup: "Now the system shows five missiles. The siren is going and the screen says LAUNCH.",
        opts: [
          { id: "a", t: "Still don't believe it", s: "A real first strike would be hundreds, not five", cost: 0, r: "You keep your nerve." },
          { id: "b", t: "Five is enough, report it", s: "You can't take the risk", cost: 50, r: "leaders have minutes to decide whether to fire back." },
          { id: "c", t: "Shut the system down", s: "It's clearly broken", cost: 15, r: "now you're blind if it's real." } ],
        truth: "Even with five launches showing, he reasoned that a real first strike would involve many more missiles." },
      { when: "Waiting: The radar", setup: "Ground radar would see real missiles once they came over the horizon. But that takes precious minutes.",
        opts: [
          { id: "a", t: "Wait for the ground radar", s: "Real missiles will show up", cost: 0, r: "The radar screens stay empty." },
          { id: "b", t: "Don't wait", s: "By then it's too late", cost: 40, r: "the alert goes up with nothing to back it." },
          { id: "c", t: "Ask the satellites to re-check", s: "Same system, second look", cost: 10, r: "it shows the same false picture." } ],
        truth: "He relied on the fact that ground radars, which would detect real missiles, showed nothing." },
      { when: "The phone: Your report", setup: "Your superiors want to know what's going on.",
        opts: [
          { id: "a", t: "Tell them it's a system fault", s: "Stake your career on it", cost: 0, r: "You say it's a false alarm and hang up." },
          { id: "b", t: "Say you're not sure", s: "Let them decide", cost: 30, r: "they treat 'not sure' as 'yes'." },
          { id: "c", t: "Say nothing yet", s: "Wait until you know", cost: 20, r: "the silence is reported as an emergency." } ],
        truth: "He reported the alerts as a system malfunction." },
      { when: "Weeks later: Why?", setup: "Investigators want to know what fooled the satellites.",
        opts: [
          { id: "a", t: "Find the real cause", s: "Fix it so it never happens again", cost: 0, r: "It turns out to be sunlight bouncing off high clouds." },
          { id: "b", t: "Bury it", s: "Nobody needs to know", cost: 20, r: "the same fault fires again a year later." },
          { id: "c", t: "Blame the operators", s: "Easier than fixing it", cost: 15, r: "the fault stays in the system." } ],
        truth: "The false alarm turned out to be caused by sunlight reflecting off high-altitude clouds." }
    ],
    identify: { options: ["The Soviet satellite false alarm and Stanislav Petrov (1983)", "The Cuban Missile Crisis (1962)", "The Norwegian rocket incident (1995)", "Able Archer 83 (1983)"],
      clues: ["It happened in a Soviet bunker in September 1983.", "The satellites were fooled by sunlight on clouds."] },
    bonus: { pre: "...the Soviet early-warning satellite system was called", post: "...", answer: "Oko", accept: ["oko"] },
    ending: "On 26 September 1983 the Soviet early-warning system reported US missile launches. Duty officer Stanislav Petrov judged it a false alarm and didn't report an attack. It was later traced to sunlight reflecting off clouds."
  },
  {
    id: "apollo12", codename: "Lightning Strikes", brief: "You've heard it doesn't strike twice. Funny story.",
    stake: { label: "Mission success", start: 100, unit: "%", headline: "Mission success ended at {v}%." },
    story: "You're in mission control for a launch to the Moon. It's raining at the launch pad and there are heavy clouds overhead. Three astronauts are strapped in.",
    steps: [
      { when: "Launch day: The clouds", setup: "The weather is bad, but it's within the rules. The President has come to watch.",
        opts: [
          { id: "a", t: "Launch on schedule", s: "The rules allow it", cost: 10, r: "Thirty-six seconds in, lightning hits the rocket. Then again." },
          { id: "b", t: "Delay a day", s: "Wait for clearer skies", cost: 15, r: "the launch window slips and the landing site changes." },
          { id: "c", t: "Scrub for a month", s: "Not worth the risk", cost: 30, r: "the mission is pushed back and the programme loses momentum." } ],
        truth: "The rocket launched on schedule and was struck by lightning twice in the first minute." },
      { when: "Seconds later: Chaos", setup: "Every warning light in the spacecraft is on. The data coming down to you is nonsense. The rocket is still climbing.",
        opts: [
          { id: "a", t: "Don't abort yet", s: "The rocket's still flying fine", cost: 0, r: "You hold your nerve while everyone stares at you." },
          { id: "b", t: "Abort now", s: "Fire the escape tower", cost: 60, r: "the mission's over in a splash in the Atlantic." },
          { id: "c", t: "Tell the crew to start shutting things down", s: "Reduce the load", cost: 20, r: "you lose systems you needed." } ],
        truth: "The flight controllers didn't abort. The rocket itself was still flying normally." },
      { when: "Seconds later: The switch", setup: "One controller recognises the pattern of garbage data from a test months ago. He knows an obscure switch that might fix it.",
        opts: [
          { id: "a", t: "Tell the crew to flip it", s: "Trust him", cost: 0, r: "The crew are baffled, but one of them finds the switch. The data comes back." },
          { id: "b", t: "Ignore him", s: "No time for guesses", cost: 40, r: "you fly blind into orbit." },
          { id: "c", t: "Reset everything instead", s: "Turn it off and on again", cost: 25, r: "a full reset takes too long." } ],
        truth: "Controller John Aaron recognised the problem and called up an obscure switch setting. Astronaut Alan Bean found and flipped it." },
      { when: "In orbit: Checking", setup: "You're in orbit. Nobody knows if the lightning damaged anything you'll need later, like the parachutes.",
        opts: [
          { id: "a", t: "Check everything, then decide", s: "Go over the whole ship in orbit", cost: 0, r: "Everything checks out." },
          { id: "b", t: "Come straight home", s: "Don't push your luck", cost: 50, r: "the mission is over before it started." },
          { id: "c", t: "Head straight for the Moon", s: "Check on the way", cost: 15, r: "you find a problem when it's too late to turn back." } ],
        truth: "The crew and controllers checked the spacecraft over carefully in Earth orbit before committing to the Moon." },
      { when: "Decision: The Moon", setup: "There's no way to know for sure whether the parachutes were damaged. You'll only find out on the way home.",
        opts: [
          { id: "a", t: "Go for the Moon", s: "The checks look good", cost: 0, r: "They land on the Moon, right next to an old robot probe." },
          { id: "b", t: "Cancel the landing, just orbit the Moon", s: "Half a mission is safer", cost: 30, r: "you go all that way and don't land." },
          { id: "c", t: "Come home now", s: "Not worth it", cost: 50, r: "it's the safest possible failure." } ],
        truth: "Mission control gave the go, and the crew landed on the Moon close to an earlier robotic lander." }
    ],
    identify: { options: ["Apollo 12 (1969)", "Apollo 13 (1970)", "Apollo 11 (1969)", "Gemini 8 (1966)"],
      clues: ["It launched in November 1969.", "The rocket was hit by lightning, twice."] },
    bonus: { pre: "...the call from mission control was 'Try SCE to", post: "'.", answer: "Aux", accept: ["aux", "auxiliary"] },
    ending: "On 14 November 1969 Apollo 12 was struck by lightning twice during launch. Flight controller John Aaron's call to switch 'SCE to Aux' restored the data, and the crew went on to land on the Moon."
  },
  {
    id: "quecreek2002", codename: "Nine Down", brief: "Underground. Wet. Very wet.",
    stake: { label: "Miners alive", start: 9, unit: "miners", headline: "{v} of 9 miners came home." },
    story: "You're one of a crew of coal miners working about 240 feet underground. Your old maps say there's nothing but rock ahead.",
    steps: [
      { when: "Night shift: The breach", setup: "Your machine cuts into the wall and millions of gallons of water burst through. The maps were wrong: there's an old flooded mine right next door.",
        opts: [
          { id: "a", t: "Warn the other crew and run for high ground", s: "Get everyone moving now", cost: 0, r: "The other crew escape. You head for the highest point you can find." },
          { id: "b", t: "Run for the exit yourselves", s: "No time for anything else", cost: 4, r: "the water cuts you off on the way out." },
          { id: "c", t: "Try to block the hole", s: "Stop it at the source", cost: 6, r: "nothing can hold back that much water." } ],
        truth: "The miners warned a second crew, who got out, and then retreated to the highest ground they could reach." },
      { when: "Underground: Trapped", setup: "The water is rising and it's freezing. You're in a small pocket of air.",
        opts: [
          { id: "a", t: "Stay together, tied to each other", s: "Huddle for warmth, nobody gets lost", cost: 0, r: "You tie yourselves together and share body heat." },
          { id: "b", t: "Split up to find a way out", s: "Cover more ground", cost: 4, r: "two of you never make it back to the pocket." },
          { id: "c", t: "Try to swim out", s: "The exit can't be far", cost: 5, r: "the tunnels are full to the roof." } ],
        truth: "The miners tied themselves together so they'd stay together, and huddled to keep warm." },
      { when: "On the surface: Air", setup: "Rescuers have a rough idea where you might be. They can drill a small hole down first.",
        opts: [
          { id: "a", t: "Drill a narrow hole and pump air down", s: "Warm air and pressure to hold the water back", cost: 0, r: "Air comes down the pipe, and the miners tap back." },
          { id: "b", t: "Go straight for a big rescue shaft", s: "Don't waste time", cost: 3, r: "it takes days, and the air runs out first." },
          { id: "c", t: "Pump the water out first", s: "Drain the mine", cost: 2, r: "the water level barely moves." } ],
        truth: "Rescuers drilled a six-inch hole and pumped compressed, heated air down to the miners." },
      { when: "Day 2: The big drill", setup: "The rescue drill bit breaks deep underground. It could take hours to get it out.",
        opts: [
          { id: "a", t: "Bring in a second drill rig beside it", s: "Start another shaft now", cost: 0, r: "A second rig starts drilling while they fish out the broken bit." },
          { id: "b", t: "Wait for the bit to be fixed", s: "One shaft is enough", cost: 2, r: "the delay costs a day you didn't have." },
          { id: "c", t: "Give up on drilling, dig a tunnel", s: "Another way in", cost: 5, r: "it would take weeks." } ],
        truth: "A second drill rig was brought in while the broken bit was recovered, and the original shaft broke through." },
      { when: "Day 4: Coming up", setup: "The shaft is through. A narrow rescue capsule can bring you up one at a time.",
        opts: [
          { id: "a", t: "One by one in the capsule", s: "Slow, but sure", cost: 0, r: "The news comes up the shaft: all of them are alive." },
          { id: "b", t: "Two at a time", s: "Faster", cost: 2, r: "the capsule jams halfway." },
          { id: "c", t: "Wait until everyone's stronger", s: "They're exhausted", cost: 1, r: "the water rises again." } ],
        truth: "After about 77 hours underground, the miners were winched up one at a time in a rescue capsule. Every one of them survived." }
    ],
    identify: { options: ["The Quecreek Mine rescue, Pennsylvania (2002)", "The Copiapó mine rescue, Chile (2010)", "The Sago Mine disaster (2006)", "The Beaconsfield mine rescue (2006)"],
      clues: ["It happened in Pennsylvania in 2002.", "All of them were tied together underground."] },
    bonus: { pre: "...the news came up the shaft at last: all", post: " alive...", answer: "nine", accept: ["nine", "9"] },
    ending: "In July 2002 nine miners were trapped when they broke into a flooded old mine at Quecreek, Pennsylvania. After about 77 hours, all nine were brought up a rescue shaft alive."
  }
);
