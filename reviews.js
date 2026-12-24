// All reviews on review.jao.life live in this list.
// Add a new review as an object in the list below, then commit and push.
//
// kind:   movie, tv, book, game, music or other
// rating: a number from 0 to 5 (one decimal is fine), or null for no rating
// date:   optional YYYY-MM-DD (the day you post the review; leave it out to hide the date)
// body:   a list of strings: paragraphs, headings that start with "## ",
//         and bullet lines that start with "- "
// cover:   optional cover art URL; must start with "https://media.jao.life/"
// link:    optional page about the work; leave it out if there is none
// spoiler: optional true to hide the body behind a Show review button
// scores:  optional list of part scores, each { name: "Story", value: 4.5 }
// page:    to give a review its own link preview, copy review.html to
//          r/<slug>/index.html with the review's title, summary and cover in
//          the head, and add the slug to JAO_REVIEW_PAGES below
//
// Example:
// {
//   slug: "the-film-title-2026",
//   kind: "movie",
//   title: "The Film Title",
//   year: "2026",
//   creator: "Director Name",
//   date: "2026-12-21",
//   rating: 4,
//   summary: "One or two short lines for the card and the top of the review.",
//   cover: "https://media.jao.life/review/covers/example.jpg",
//   body: [
//     "First paragraph.",
//     "## A section heading",
//     "- A bullet point.",
//     "Second paragraph."
//   ],
//   link: "https://example.com/"
// }
// Slugs that have their own static page at r/<slug>/index.html for the link
// preview. Other reviews use review.html?slug=<slug>.
window.JAO_REVIEW_PAGES = ['avengers-doomsday-2026', 'frasier-1993-2004'];
window.JAO_REVIEWS = [
  {
    slug: "avengers-doomsday-2026",
    kind: "movie",
    title: "Avengers: Doomsday",
    year: "2026",
    creator: "Anthony and Joe Russo",
    rating: 1.3,
    summary: "How to Dismantle a Legacy in Real Time",
    cover: "https://media.jao.life/review/covers/avengers-doomsday.jpg",
    scores: [
      { name: "Story", value: 0.8 },
      { name: "Characters", value: 1.5 },
      { name: "Action", value: 1.2 },
      { name: "Visuals", value: 1.0 }
    ],
    body: [
      "Spoilers ahead for Avengers: Doomsday.",
      "If you ask me, Avengers: Doomsday isn’t just a misfire—it is a masterclass in how to systematically dismantle a cinematic legacy in real time. For nearly twenty years, Marvel Studios built one of the most cohesive, emotionally resonant sagas in modern pop culture. With this entry, Anthony and Joe Russo don’t just stumble; they actively strip away the weight, discipline, and earned emotion that once made the Avengers banner untouchable, reducing a generational phenomenon to hollow corporate nostalgia.",
      "From where I’m sitting, this is easily the worst MCU film of the lot—a 2.5-hour movie that feels like 6.5 hours, carrying a desperate, sweaty energy that openly telegraphs a studio trying to hit reset on a broken multiverse. It’s an ugly, uninspired Infinity War knock-off, not the franchise turnaround I was hoping for—just a bigger, uglier version of the same creative rut, and proof that you can ruin a legacy by trying to go back. It’s enough to make you feel doomed.",
      "## Coasting on a Title Instead of Writing a Story",
      "To me, the fatal flaw of Avengers: Doomsday started the moment the title was announced. When we first heard Doomsday, everyone instinctively projected the brilliance and trauma of Infinity War onto it—convinced that Doctor Doom was going to systematically break the universe and win.",
      "Rather than matching that expectation with actual, disciplined screenwriting, the Russo brothers held onto that feeling and treated it like a blank check:",
      "- Skipping the buildup: Instead of forcing the heroes into impossible moral or tactical corners, the script assumes we already buy into Doom’s dominance simply because the title promises it. Crucial history—Doom and Reed's friendship, Doom visiting Franklin uninvited, Doom giving a speech to the people of Latveria, how Doom even knows about the TVA or Loki, and the deal between the X-Men and Raimi worlds—all gets skipped or dumped in exposition. Ridiculous plot lurches and borderline gibberish storylines turn the new Avengers saga into a hollow, MacGuffin-stuffed misfire.",
      "- Mistaking inevitability for tension: In Infinity War, Thanos winning was devastating because every counter-move felt desperate and earned. In Doomsday, the \"Doom wins\" outcome feels pre-packaged on a whiteboard, leaving an unfocused, unengaging parody of the MCU's worst habits. All the careful planning of the Infinity Saga is completely missing—leaving the film feeling both overstuffed and shockingly empty at the same time.",
      "- Outsourced storytelling: The movie relies on our memory of what a great Avengers defeat feels like rather than writing one, and it feels like a messy production where disconnected scenes were shot without a finished script. It seems completely disinterested in the years of MCU storytelling that preceded it, and the promise of a better Avengers: Secret Wars isn't enough to save it. Even the villain origin—Steve's peaceful Endgame detour somehow triggering Doom's tragedy—feels paper-thin and disconnected from the multiverse rules the MCU already set up.",
      "## Erasing the Weight of What Came Before",
      "That laziness on the page bleeds straight into the franchise’s broader legacy. Avengers: Endgame was a rare, definitive farewell that gave its core heroes permanence and consequence. By dragging Robert Downey Jr. back into the fold as Doctor Doom—and dangling a \"Stark Solutions\" escape pod tease with a 2008-era variant and \"Back in Black\" at the end—alongside an overstuffed multiversal roster, the film sends an unmistakable message: nothing in this universe ever truly matters, and no goodbye is ever final. I can't even watch the end of Endgame the same way now that Steve's peaceful life gets retroactively knocked on and dragged back into the meat grinder. Doomsday isn't a movie; it's a Hail Mary pass in a steel mask, nothing but supersized fan service from a studio that simply can't or won't leave well enough alone.",
      "The crowning insult arrives in the final stretch, when the movie casually tries to resurrect the idea of Tony Stark—treating the most defining sacrifice in modern blockbuster history like an emergency lever to pull for cheap shock value. Instead of honoring its history, Doomsday cannibalizes it:",
      "- Nostalgia as a crutch: Rather than earning emotional payoffs, the script weaponizes familiar faces and musical cues for Pavlovian applause breaks—even undercutting Cyclops' iconic \"To me, my X-Men\" battle cry by immediately blasting the Avengers theme over it, and turning Tobey Maguire's mask removal into obvious applause bait. The stunt-casting of Robert Downey Jr. as Doctor Doom feels patronizing and unremarkable, pausing just to let fans clap rather than earning the moment.",
      "- Stakes reduced to zero: Nine major deaths or near-deaths—Loki killed off-screen, Scott Lang sacrificing himself with cell service across dimensions, Beast stabbed, Cyclops going out in the rubble, Nightcrawler, Thor impaled after six minutes with the Odin force—and none of it lands for me because the multiverse and off-screen cuts strip every loss of breathing room. The bulk of the film feels drab and uninteresting because no single character gets enough time for their personal stakes to actually matter. There are no permanent deaths and no permanent happy endings either; nothing matters anymore. The paradox is absurd: the stakes have never been higher, and the consequences have never been harder to take seriously.",
      "- Sacrificing the future for the past: An entire generation of newer characters—heroes who desperately needed the spotlight to carry the franchise forward—are sidelined in their own tentpole movie so the studio can cling to relics of the Infinity Saga.",
      "- Wasted setups and cut connective tissue: Scarlet Witch barely registers in this movie—she just shows up imprisoned in Doom's suspended-animation trophy room alongside Hulk, Captain Marvel, and Spider-Man, with Doom having already drained her powers off-screen. And the cutting room floor swallowed almost everything that could have given this movie texture: an extended Sentinel battle, Steve returning the Infinity Stones, a tribute to Chadwick Boseman's Black Panther, the real identities of the Latverian witches, Bucky's larger role in the story, more scenes with Yelena and Alexei, and a Reed Richards vs. Deadpool fight in the X-Mansion.",
      "- Characters vanishing without explanation: Right after the battle with the Sentinel, Mystique simply disappears from the movie altogether with zero follow-through.",
      "- Missing the point of the team: When the heroes split off into teams, the script doesn’t even try to explain why they are paired together—completely forgetting the character-driven chemistry that built Marvel in the first place. Even when Steve actually tells Yelena that Natasha was like family to her, it still feels rushed alongside how little space Steve and Bucky get for seventy years of history. It’s not enough just to bring characters we know to the dance; you have to give them some interesting moves on the floor.",
      "- Ignoring Doom’s own comic roots: In the comics, Boris is Doom’s loyal Latverian mentor, caretaker, and closest confidant—and even if rumors swirl about Doctor Strange being repurposed as Doom's right hand \"Boris,\" the film leaves that entire dynamic undercooked and absent where it counts.",
      "- The Patrick Stewart tribute mismatch: It is heartbreaking to see Patrick Stewart's final on-screen appearance reduced to a rushed side note, and even the tribute feels fractured—regular screenings only get the brief mid-credits dedication card (\"Our Professor. Our Captain. Our friend.\"), while the genuinely moving video tribute from his final day on set that debuted at the fan event and premiere was left online instead of attached to the theatrical release.",
      "## Spectacle Without a Soul",
      "Technically, Doomsday has all the hallmarks of a massive studio juggernaut—gigantic set pieces, Alan Silvestri’s thunderous score, and an unprecedented collision of the Avengers, Fantastic Four, and legacy X-Men. Yet none of it lands for me because there is no human core holding the frame together. Where Infinity War was anchored by a terrifyingly focused antagonist, Doomsday feels designed by committee—a desperate, overstuffed mess stalling for time until Avengers: Secret Wars.",
      "Even by the increasingly dismal aesthetic standards of latter-day MCU projects, I found this to be a profoundly ugly film. Every single element suffers from diminishing returns: it plays out in a consistently grim CGI murk with zero civilians to sell the illusion that anyone actually lives on these planets, edits jump jarringly from trophy rooms to throne rooms, and fights mostly amount to people hurling rocks, shields, and energy at each other. Chris Hemsworth's Thor still tries to carry the emotional weight, and the Cyclops suit looks great, but I sat through two-and-a-half hours of some otherwise very charming actors mired in gray CGI mush, wrestling with muddled multiverse logic. The quips aren't funny, the deaths feel trivial and impermanent, and the action is shot and edited without style or skill.",
      "And honestly, at this point we have to see \"The Russo Cut\" just to understand why they left the actual movie on the floor. With nearly an hour reportedly trimmed from a three-hour cut—stripping out Doom's backstory, his rise in Latveria, his occult practices, and critical connective tissue—the theatrical version feels less like a finished film and more like a butchered studio compromise.",
      "Ultimately, Doomsday only exists to remind you of movies you liked in the past and prepare you for future ones they hope you like too—acting like a load-bearing wall not for its own story, but just for the next movie on the release calendar. It is pure, soulless product with no identity of its own, stranding us in a dark, joyless, sloppy universe with no hope. The end of the universe has never been so boring—and for me, the best part of Doomsday is the end credits.",
      "## The Verdict",
      "It takes a special kind of creative hubris to look at one of the greatest modern movie legacies and trade its hard-won soul for pre-packaged hype and short-term fan service. Desperation wafts off Marvel's latest event in thick, pungent waves. At least the movie occasionally has the nerve to joke about its own shortcomings—even as Avengers: Doomsday fails to live up to the Avengers name and actively diminishes the chapters that made that name mean something in the first place. If you walk out wondering when the real story starts: enjoy waiting a year for payoff."
    ]
  },
  {
    slug: "frasier-1993-2004",
    kind: "tv",
    title: "Frasier",
    year: "1993–2004",
    creator: "David Angell, Peter Casey and David Lee",
    rating: 4.8,
    summary: "The Golden Standard of the Sophisticated Farce",
    cover: "https://media.jao.life/review/covers/frasier.jpg",
    scores: [
      { name: "Writing", value: 5 },
      { name: "Cast", value: 5 },
      { name: "Comedy", value: 4.8 },
      { name: "Heart", value: 4.6 }
    ],
    body: [
      "If you ask me, the original 1993–2004 run of Frasier is not merely one of the most successful spin-offs in television history—it is a masterclass in how to build, maintain, and elevate an 11-season comedy legacy without losing its soul. For over a decade and across 264 episodes on NBC, creators David Angell, Peter Casey, and David Lee took a pompous supporting barfly from Cheers and transformed him into the epicenter of American sitcom perfection. While most television shows collapse under the weight of their own longevity, the original Frasier remained a dizzyingly sharp, emotionally grounded, and relentlessly witty exploration of human insecurity, family friction, and intellectual vanity.",
      "From where I’m sitting, this 1993–2004 run remains the pinnacle of multi-cam network television—a masterwork of theatrical farce disguised as a Seattle radio psychiatrist's midlife crisis. Even when the series occasionally dragged during its mid-to-late years (especially around the transition into the post-Niles-and-Daphne courtship era), its baseline of writing, performance, and clockwork comedic timing was untouchable. It proved that television could be unapologetically erudite and endlessly accessible all at once, blending highbrow cultural snobbery with lowbrow slapstick in a way that hasn’t been replicated since.",
      "## A Masterclass in Farce and Ensemble Chemistry",
      "The bedrock of the original series' greatness was its insistence that comedy should move like a Swiss watch while breathing like a genuine human drama:",
      "- The Crane Brothers dynamic: The lightning-in-a-bottle pairing of Kelsey Grammer’s Frasier and David Hyde Pierce’s Niles was the show's greatest engine. Their competitive snobbery, shared eccentricities, and desperate desire for high-society validation masked a deep, touching fraternal devotion that anchored even the most ridiculous storylines.",
      "- Martin Crane as the anchor: John Mahoney’s blue-collar, beer-drinking, retired detective served as the perfect, essential counterweight to his pompous sons. Without Martin (and his battered recliner), the Crane boys would have been insufferable; with him, their pretensions became affectionate tragicomedy, reminding the audience that wisdom often wears flannel rather than Armani.",
      "- Daphne and Roz as necessary disruptors: Jane Leeves' quirky, psychic-tinged eccentricity as Daphne Moon and Peri Gilpin’s earthy, independent, wisecracking Roz Doyle prevented the series from becoming a boy's club. Roz, in particular, was the ultimate reality check for Frasier's romantic self-sabotage, while Daphne provided the emotional heart that tied the apartment together.",
      "- The anatomy of the perfect farce: Episodes like \"The Ski Lodge,\" \"Ham Radio,\" \"The Innkeepers,\" and \"An Affair to Forget\" are masterclasses in classical French farce adapted for 1990s television—intricate, multi-door misunderstandings executed with Olympic-level physical and verbal precision.",
      "## Writing, Heart, and the Cost of Longevity",
      "What separated the original run from its contemporaries was its willingness to let its characters hurt, fail, and genuinely grow over eleven seasons:",
      "- Earned emotional weight: For all the sherry, opera tickets, and wine club disputes, the show never hesitated to touch real grief, aging, and loneliness. Martin adjusting to physical vulnerability, Niles’ agonizing years of unrequited love, Frasier's recurring dread of being alone, and Roz balancing single motherhood gave the laughter genuine stakes.",
      "- The Niles and Daphne payoff: Very few shows successfully resolve a seven-year \"will-they-won't-they\" arc without destroying the tension, yet \"Something Borrowed, Someone Blue\" managed to stick the landing with high romantic stakes and devastating emotional consequences for Donny and Mel.",
      "- The late-season slump and recovery: While seasons 8 through 10 showed clear signs of creative fatigue after the departure of key writers (resulting in awkward arcs like Gertrude Moon's prolonged stay, Julia Wilcox, and Daphne's weight-gain subplot), season 11 brought back enough spark to guide the show home.",
      "- \"Goodnight, Seattle\": The 2004 series finale didn't resort to cheap gimmicks or unearned reset buttons; it chose bittersweet, mature progression, with Frasier finally leaving his comfortable cocoon to pursue a new chapter, honoring the show’s underlying philosophy that life requires taking risks.",
      "## The Architecture of Sound, Set, and Timing",
      "Technically and aesthetically, the original Frasier understood the intimacy and power of theatrical comedy:",
      "- The iconic Seattle penthouse: Apartment 1901 was practically a character in itself—the Coco Chanel replica sofa, the Eames chair, the view of the Space Needle, and Martin's duct-taped recliner. The physical layout allowed for seamless theatrical staging, door-slamming choreography, and subtle background gags.",
      "- The radio booth and closing theme: The ambient hum of KACL 780, the celebrity callers, and Bruce Miller and Darryl Phinnessee’s \"Tossed Salads and Scrambled Eggs\" closing theme—sung by Kelsey Grammer—gave the show an unmistakable, cozy, late-night atmosphere.",
      "- Verbal dexterity and timing: The scripts demanded vocabulary, classical music knowledge, and rhythmic precision that put immense trust in the audience, avoiding the dumbing-down common to network television.",
      "## The Verdict",
      "It takes an extraordinary degree of writing discipline and performance chemistry to keep an intellectual comedy fresh for eleven years, but the original Frasier made it look effortless. While lesser sitcoms age into dated relics, the Crane family's neuroses, heart, and high-wire farces remain timeless, poignant, and endlessly rewatchable. If you want to know how to sustain a legacy rather than dismantle one, this 1993–2004 run is the master blueprint."
    ]
  }
];
