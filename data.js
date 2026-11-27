/* ------------------------------------------------------------------
   EDIT ME. Everything on the site comes from this file.

   SITE      the name on the sign and the small print. Change freely.
   ROOMS     one entry per piece. Fields:
     no      room number (100s music, 200s video, 300s writing, 400s apps)
     wing    music | video | writing | apps
     title   the piece's name
     kind    what it is, in a few words
     tier    pick (Housekeeping's pick) | wet (Wet paint: experiments, rough cuts)
             | kicks (Just for kicks)
     video   a file in /media (plays right in the room)
     suno    a public Suno song id (plays through Suno's own player)
     link    a public page (GitHub etc.)
     owner   Trizzy's own note for the guest book ("" shows an empty page)
     clerk   Claude's note for the guest book
     series  the set a room belongs to (shown on its key and in the room)
     in      the night it checked in (YYYY-MM-DD), used by the night audit tape
     video3d side-by-side 3D copy in /media for XR glasses (room shows a 3D glasses switch)
     cam     a tiny silent loop in /media for the security monitors
     tier    also: lost (Lost & Found: things the owner passed on; kept out of the hallway)
     lost    the Lost & Found tag for a lost room
     rule    Twack commandment number; ruleText goes on the House Rules card
------------------------------------------------------------------- */
window.SITE = {
  title: "Clever Takes Motor Inn",
  tagline: "No cumulative experience",
  smallprint: "Songs, videos, words and apps by Phazzie. Every room is a take.",
  embeds: true,
};

window.ROOMS = [
  // ---------------- MUSIC: the Sound Wing ----------------
  { no: 101, wing: "music", title: "Tweaker in Love pt 2 (Final Cut)", kind: "Song · soft sung rap", tier: "pick", suno: "e9a2ef6f-4e91-4c1b-aaaa-a502a24b20a2", owner: "",
    clerk: "The most-liked of all the Tweaker in Love takes on your Suno page. If somebody only opens one door in this wing, it should be this one." },
  { no: 102, wing: "music", title: "Speed Bump", kind: "Song · Memphis phonk, horror trap", tier: "pick", suno: "65c8f08f-8f37-4112-af64-176982c45138", owner: "",
    clerk: "Your most-played public song: over 300 plays. Strangers keep coming back to this room." },
  { no: 103, wing: "music", title: "Seasons", kind: "Song · festival dubstep meets Appalachian bluegrass", tier: "pick", suno: "607dd65c-4e13-41c2-8b7e-448f6c1b8045", owner: "",
    clerk: "A banjo and a bass drop sharing one bed. It shouldn't work, which is the whole reason to knock." },
  { no: 104, wing: "music", title: "Twelve Twack Commandments", kind: "Song · dark underground hip-hop", tier: "pick", suno: "2abe4e0e-6926-4e82-b97e-ce981307dc91", owner: "",
    clerk: "The song behind the Twack video down in the Screening Wing. Twelve rules, read out like a sermon in a basement." },
  { no: 105, wing: "music", title: "Heather For Real This Time", kind: "Song · Houston hip-hop meets doo-wop", tier: "pick", suno: "6f212009-b5ed-45f9-b1ff-b843dfa0025f", owner: "",
    clerk: "Doo-wop harmonies over Houston low end. One of the Kalamazoo Cinematic Universe songs." },
  { no: 106, wing: "music", title: "Tweaker's Oracle pt 4", kind: "Song · sexy, confident, prophetic", tier: "pick", suno: "665d2bd6-1a5a-4945-ad82-027252688309", owner: "",
    clerk: "Part four. The oracle has been awake for a while and is now very sure of herself." },
  { no: 107, wing: "music", title: "Fauxcouch", kind: "Song · Memphis juke meets 3 a.m. heartache", tier: "pick", suno: "caed5d94-a96a-46c7-9a05-8c707960950c", owner: "",
    clerk: "A cello that starts out suspicious. Juke drums that don't care. The first of the Fauxcouch rooms." },
  { no: 108, wing: "music", title: "Tina's Ghost", kind: "Song · dark electro-industrial ballad", tier: "pick", suno: "9ca570de-92f1-4958-9875-fe99edd801cf", owner: "",
    clerk: "The ghost story of the wing. Pairs well with the lights off." },
  { no: 109, wing: "music", title: "Netflix and Shadow People", kind: "Song · Houston hip-hop meets vintage doo-wop", tier: "kicks", suno: "431ce538-8c17-44b8-8cca-e3a1df49731e", owner: "",
    clerk: "Take 4, version 4.5. Same shadow people as your game idea, now with a streaming subscription." },
  { no: 110, wing: "music", title: "Charge Me Up I'm Cold (part 5)", kind: "Song · bluegrass meets festival dubstep", tier: "kicks", suno: "40b31426-d3b0-49a1-a1a8-42cdc9500caa", owner: "",
    clerk: "Part five, so somebody kept asking for a charge." },
  { no: 111, wing: "music", title: "Girl You Can Get On My Wifi Anytime", kind: "Song · smooth R&B over heavy dubstep", tier: "kicks", suno: "855a9478-fbd3-4788-90f1-c3c82824c5e6", owner: "",
    clerk: "The single most romantic thing anyone has ever said about a router." },
  { no: 112, wing: "music", title: "Memphis Ocarina Moxie pt 3", kind: "Song · horns and ocarina, Memphis swing", tier: "wet", suno: "1152c104-cfab-43fb-9581-08a2e44a2071", owner: "",
    clerk: "Sixty-one seconds. The style note asked every phrase to stop one note before it resolves, so the room never quite settles." },
  { no: 113, wing: "music", title: "Dead Man Walk (Extended Sentence)", kind: "Song · 100 BPM, G major, rhythmic", tier: "wet", suno: "6b4c15f9-ca4e-4ae5-b0a4-0cbb13710e86", owner: "",
    clerk: "An extended sentence, in both senses." },
  { no: 114, wing: "music", title: "Vending Machine Psalm", kind: "Beat · degraded Memphis instrumental, F minor", tier: "wet", suno: "4fd8006b-2acf-495a-887a-1f2cf99876e6", owner: "",
    clerk: "An instrumental built from an ashtray, says the style note. Prayer for whatever's stuck behind the glass." },
  { no: 115, wing: "music", title: "Slow Wave (remix)", kind: "Song · melodic trap, glossy minor-key hook", tier: "pick", suno: "54891b2c-123b-48a3-8d77-c58a0d3b8317", owner: "",
    clerk: "The newest room in the wing. This is the take the Slow Wave video is cut to." },

  // ---------------- VIDEO: the Screening Wing ----------------
  { no: 201, wing: "video", title: "Not Famous Yet (Throughout History cut)", kind: "Music video · 4:53", tier: "pick", video: "not-famous-yet-history.mp4", poster: "not-famous-yet-history.jpg", cam: "cam-not-famous-yet-history.mp4", owner: "",
    clerk: "She walks through the terracotta army, a Renaissance painting, The Scream and the moon, and ends up back at the gas station on Sprinkle Road. Is it a show or a delusion? The cut never says." },
  { no: 202, wing: "video", series: "DJ the RV Guy ads", title: "Best in Show (Side Eye remix)", kind: "Ad · DJ the RV Guy · 0:38", tier: "kicks", video: "best-in-show-side-eye.mp4", poster: "best-in-show-side-eye.jpg", cam: "cam-best-in-show-side-eye.mp4", owner: "",
    clerk: "A county fair judges a hog, a sheep and an RV. Also, the bird won." },
  { no: 203, wing: "video", series: "DJ the RV Guy ads", title: "Hold Music", kind: "Ad · DJ the RV Guy · 0:30", tier: "pick", video: "hold-music.mp4", poster: "hold-music.jpg", cam: "cam-hold-music.mp4", owner: "",
    clerk: "3:12 a.m., a freezing RV, a customer on hold, and a man in a plaid robe playing the hold music on banjo himself." },
  { no: 204, wing: "video", series: "DJ the RV Guy ads", title: "The Needle", kind: "Ad · DJ the RV Guy · 0:31", tier: "kicks", video: "the-needle.mp4", poster: "the-needle.jpg", cam: "cam-the-needle.mp4", owner: "",
    clerk: "A customer brings a lie detector to the lot. Ask DJ anything." },
  { no: 205, wing: "video", series: "DJ the RV Guy ads", title: "Weatherproof", kind: "Ad · DJ the RV Guy · 0:31", tier: "pick", video: "weatherproof.mp4", poster: "weatherproof.jpg", cam: "cam-weatherproof.mp4", owner: "",
    clerk: "Blizzard, tornado, flood, then a perfect day. DJ keeps the same cup of coffee through all four." },
  { no: 206, wing: "video", series: "DJ the RV Guy ads", title: "RV Complete", kind: "Ad · DJ the RV Guy · 0:25", tier: "wet", video: "rv-complete.mp4", poster: "rv-complete.jpg", cam: "cam-rv-complete.mp4", owner: "",
    clerk: "A horse delivers the paperwork. A pigeon reads it. Ends with a vulture in a scarf." },

  // ---- Slow Wave: five takes (made Nov 26, all cut to the same minute of the remix) ----
  { no: 211, wing: "video", series: "Slow Wave: five takes", in: "2026-11-26", title: "Issue #30", kind: "Music video · Slow Wave as a comic book · 1:00", tier: "pick", video: "sw-issue-30.mp4", poster: "sw-issue-30.jpg", cam: "cam-sw-issue-30.mp4", owner: "",
    clerk: "Slow Wave printed as a comic, issue thirty for the thirty dollars. Halftone dots, yellow caption boxes, and on the pre-chorus the print style changes every line." },
  { no: 212, wing: "video", series: "Slow Wave: five takes", in: "2026-11-26", title: "Witness", kind: "Music video · Slow Wave on a security-camera wall · 1:00", tier: "wet", video: "sw-witness.mp4", poster: "sw-witness.jpg", cam: "cam-sw-witness.mp4", owner: "",
    clerk: "The whole minute plays back on a city's camera wall: night vision, thermal, a doorbell fisheye, a dashcam. Cheyenne is always already on the next camera." },
  { no: 213, wing: "video", series: "Slow Wave: five takes", in: "2026-11-26", title: "Find My", kind: "Music video · Slow Wave as a location app · 1:00", tier: "pick", video: "sw-find-my.mp4", poster: "sw-find-my.jpg", cam: "cam-sw-find-my.mp4", owner: "",
    clerk: "A screen recording of a made-up app called whereabouts. The girl is the blue dot. Cheyenne's pin lands wherever the dot was going, before the dot gets there." },
  { no: 214, wing: "video", series: "Slow Wave: five takes", in: "2026-11-26", title: "Pawn.exe", kind: "Music video · Slow Wave as a 16-bit game · 1:00", tier: "pick", video: "sw-pawn-exe.mp4", poster: "sw-pawn-exe.jpg", cam: "cam-sw-pawn-exe.mp4", owner: "",
    clerk: "A side-scroller the girl can't win. The boss shows up, the arena shrinks, and the thirty dollars leaves her HUD on the beat." },
  { no: 215, wing: "video", series: "Slow Wave: five takes", in: "2026-11-26", title: "The Words Are Bodies", kind: "Music video · the lyrics play every part · 1:00", tier: "wet", video: "sw-words-are-bodies.mp4", poster: "sw-words-are-bodies.jpg", cam: "cam-sw-words-are-bodies.mp4", owner: "",
    clerk: "No people at all. The word CHEYENNE is tall and barely moves, every 'you' is the girl, and the other words get out of the way." },

  // ---- Twack wild experiments (made Nov 27, each one built in 3D for your XR glasses) ----
  { no: 216, wing: "video", series: "Twack wild experiments", in: "2026-11-27", title: "Receipt", kind: "Experiment · the intro count as a store receipt · 0:33", tier: "pick", video: "tw-receipt.mp4", video3d: "tw-receipt-3d.mp4", poster: "tw-receipt.jpg", cam: "cam-tw-receipt.mp4", owner: "",
    clerk: "The count-in prints out on a thermal receipt, line by line, and the total at the bottom reads YOU SAVED: EVERYTHING. One of the two you liked most." },
  { no: 217, wing: "video", series: "Twack wild experiments", in: "2026-11-27", title: "Marble Tablet", kind: "Experiment · the hook carved in stone · 0:23", tier: "kicks", video: "tw-marble.mp4", video3d: "tw-marble-3d.mp4", poster: "tw-marble.jpg", cam: "cam-tw-marble.mp4", owner: "",
    clerk: "Commandments should be carved, so the first hook is a marble relief. Best seen in the 3D version, where the stone has depth." },
  { no: 218, wing: "video", series: "Twack wild experiments", in: "2026-11-27", title: "Say It Twice", kind: "Experiment · Rule 2 as punishment lines · 0:11", tier: "pick", video: "tw-chalk.mp4", video3d: "tw-chalk-3d.mp4", poster: "tw-chalk.jpg", cam: "cam-tw-chalk.mp4", owner: "",
    clerk: "\"We don't go in the bank\" written on a chalkboard over and over, like detention. The other one you liked most." },
  { no: 219, wing: "video", series: "Twack wild experiments", in: "2026-11-27", title: "Phantom Money", kind: "Experiment · Rule 6 as a cloud of points · 0:14", tier: "wet", video: "tw-phantom-money.mp4", video3d: "tw-phantom-money-3d.mp4", poster: "tw-phantom-money.jpg", cam: "cam-tw-phantom-money.mp4", owner: "",
    clerk: "Rule 6 turned into a point cloud: money you can see through, until it isn't." },
  { no: 220, wing: "video", series: "Twack wild experiments", in: "2026-11-27", title: "Fifteen Years", kind: "Experiment · Rule 9 smeared through time · 0:11", tier: "wet", video: "tw-fifteen-years.mp4", video3d: "tw-fifteen-years-3d.mp4", poster: "tw-fifteen-years.jpg", cam: "cam-tw-fifteen-years.mp4", owner: "",
    clerk: "He walks one road at sunset while the date stamp in the corner runs from 2026 into the 2030s. Honest note: the time smear underneath is subtle, because the camera follows him." },
  { no: 221, wing: "video", series: "Twack wild experiments", in: "2026-11-27", title: "Compulsion", kind: "Experiment · Rule 10 chopped and screwed on VHS · 0:33", tier: "lost", video: "tw-chopped.mp4", video3d: "tw-chopped-3d.mp4", poster: "tw-chopped.jpg", cam: "cam-tw-chopped.mp4", owner: "",
    lost: "One VHS tape, slowed down and chopped up. Owner passed on it: an effect with no idea behind it.",
    clerk: "Kept anyway, because a motel that only shows its best rooms is lying to you." },
  { no: 222, wing: "video", series: "Twack wild experiments", in: "2026-11-27", title: "Only in 3D", kind: "Experiment · Rule 11 as a magic-eye stereogram · 0:18", tier: "lost", video: "tw-only-in-3d.mp4", video3d: "tw-only-in-3d-3d.mp4", poster: "tw-only-in-3d.jpg", cam: "cam-tw-only-in-3d.mp4", owner: "",
    lost: "One magic-eye picture that only shows up in 3D glasses. Owner passed on it: it only works under special conditions.",
    clerk: "If you do have the glasses on, there's a figure in the static. Most people never will." },
  { no: 223, wing: "video", series: "Twack wild experiments", in: "2026-11-27", title: "Rookie Card", kind: "Experiment · the outro as a holo trading card · 0:12", tier: "pick", video: "tw-rookie-card.mp4", video3d: "tw-rookie-card-3d.mp4", poster: "tw-rookie-card.jpg", cam: "cam-tw-rookie-card.mp4", owner: "",
    clerk: "A shiny rookie card that turns over to show his career stats on the back." },
  { no: 224, wing: "video", series: "Twack wild experiments", in: "2026-11-27", title: "The Thirteenth Commandment", kind: "Experiment · \"Get out\" on an oscilloscope · 0:18", tier: "wet", video: "tw-scope.mp4", video3d: "tw-scope-3d.mp4", poster: "tw-scope.jpg", cam: "cam-tw-scope.mp4", owner: "",
    clerk: "Twelve rules, then one more: the last line drawn as a green wave on a lab scope." },


  // ---- Twelve Twack Commandments: a new world for each rule (made Nov 27) ----
  { no: 225, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 1, ruleText: "Never go in the bank.", title: "Rule 1: Never Go in the Bank", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-01.mp4", poster: "tc-rule-01.jpg", cam: "cam-tc-rule-01.mp4", owner: "",
    clerk: "Bank security footage. The camera wall keeps splitting and the face counter keeps climbing: cameras counting faces, tellers taking notes." },
  { no: 226, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 2, ruleText: "We don't go in the bank. (Said twice.)", title: "Rule 2: Say It Twice", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-02.mp4", poster: "tc-rule-02.jpg", cam: "cam-tc-rule-02.mp4", owner: "",
    clerk: "He's drawn in chalk while the line gets written over and over, and GO (go) and BANK (bank) land twice, like the song says them." },
  { no: 227, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 3, ruleText: "Nothing in your government slave name.", title: "Rule 3: Ghost Protocol", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-03.mp4", poster: "tc-rule-03.jpg", cam: "cam-tc-rule-03.mp4", owner: "",
    clerk: "A Federal Bureau of Records file on him gets redacted line by line until the black bars turn into a crossword. Give 'em puzzles to solve." },
  { no: 228, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 4, ruleText: "Never shit where you eat.", title: "Rule 4: Don't Shit Where You Eat", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-04.mp4", poster: "tc-rule-04.jpg", cam: "cam-tc-rule-04.mp4", owner: "",
    clerk: "A detective's corkboard. Every neighbor, cousin and homie up the street gets a photo and a red string, until the strings are a web you can't untangle." },
  { no: 229, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 5, ruleText: "Everybody's wearing a wire.", title: "Rule 5: Wire in Their Soul", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-05.mp4", poster: "tc-rule-05.jpg", cam: "cam-tc-rule-05.mp4", owner: "",
    clerk: "A body scanner checks everyone for wires. The empty windows behind him fill up with eyes, because the walls got eyes." },
  { no: 230, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 6, ruleText: "Phantom money is phantom power.", title: "Rule 6: Phantom Money", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-06.mp4", poster: "tc-rule-06.jpg", cam: "cam-tc-rule-06.mp4", owner: "",
    clerk: "A $1,000,000.00 screen balance drains to $0.00, then the money comes back as a printed banknote: physical, biblical, grippable. It ends on a bowl of ramen." },
  { no: 231, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 7, ruleText: "The crime supports the legitimate grind.", title: "Rule 7: Backward Time", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-07.mp4", poster: "tc-rule-07.jpg", cam: "cam-tc-rule-07.mp4", owner: "",
    clerk: "A ledger page runs in reverse, because backwards thinking gets you backward time. Then the paper trail gets cleaned up until it's stamped AUDITED: CLEAN." },
  { no: 232, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 8, ruleText: "Someone needs a phone that actually rings.", title: "Rule 8: One Foot in the Sun", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-08.mp4", poster: "tc-rule-08.jpg", cam: "cam-tc-rule-08.mp4", owner: "",
    clerk: "A blueprint for the crew's one person in the real world: the phone that rings, the ID, the bridge from the shadows to the list, and one foot in the sun." },
  { no: 233, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 9, ruleText: "Bad money costs more than being broke.", title: "Rule 9: Fifteen Grand, Fifteen Years", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-09.mp4", poster: "tc-rule-09.jpg", cam: "cam-tc-rule-09.mp4", owner: "",
    clerk: "An airport departures board. BAD MONEY goes to BROKE, fifteen grand flips to fifteen years, and the one flight worth boarding is walking away." },
  { no: 234, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 10, ruleText: "Addiction to the scam is worse than the drugs.", title: "Rule 10: The Slot Machine", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-10.mp4", poster: "tc-rule-10.jpg", cam: "cam-tc-rule-10.mp4", owner: "",
    clerk: "A slot machine that plays him. The reels come up as his own face three times, and then the bars come down." },
  { no: 235, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 11, ruleText: "Three days awake means every word's a lie.", title: "Rule 11: Three Days Awake", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-11.mp4", poster: "tc-rule-11.jpg", cam: "cam-tc-rule-11.mp4", owner: "",
    clerk: "A trail cam on a man three days awake. The captions start lying to him, and it only snaps into real color on 'know what's real'." },
  { no: 236, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", rule: 12, ruleText: "Your day one will sell you out within a week.", title: "Rule 12: The Coldest Mathematics", kind: "Music video · one rule, one world", tier: "wet", video: "tc-rule-12.mp4", poster: "tc-rule-12.jpg", cam: "cam-tc-rule-12.mp4", owner: "",
    clerk: "A stock terminal for LOYALTY: 100.00 slides to a flatline, then trades for a nickel and a dime." },

  // ---- Twelve Twack Commandments, second round: six more worlds (made Nov 27) ----
  { no: 237, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", title: "Rule 10, Take Two: Snake", kind: "Music video · Rule 10 as a Snake game on an old phone · 0:20", tier: "pick", video: "tc2-rule-10.mp4", poster: "tc2-rule-10.jpg", cam: "cam-tc2-rule-10.mp4", owner: "",
    clerk: "Rule 10 on a green phone screen. The snake eats every lyric, coils itself into prison rings, then Lamarco steps out of the screen in colour and quits the game." },
  { no: 238, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", title: "Rule 4, Take Two: Home Table", kind: "Music video · Rule 4 as a TV pool broadcast · 0:15", tier: "pick", video: "tc2-rule-04.mp4", poster: "tc2-rule-04.jpg", cam: "cam-tc2-rule-04.mp4", owner: "",
    clerk: "Rule 4 called like a live pool match. Every ball is somebody close to home, the break turns into a web, and the bank shot scratches on 'every'." },
  { no: 239, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", title: "Rule 1, Take Two: Outside the Bank", kind: "Music video · Rule 1 as a text adventure · 0:11", tier: "wet", video: "tc2-rule-01.mp4", poster: "tc2-rule-01.jpg", cam: "cam-tc2-rule-01.mp4", owner: "",
    clerk: "An amber terminal game where you type GO IN BANK and the narrator, Lamarco drawn in letters, tells you why not. Typing YES ends the game." },
  { no: 240, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", title: "Rule 12, Take Two: The Reading", kind: "Music video · Rule 12 as a tarot reading · 0:22", tier: "pick", video: "tc2-rule-12.mp4", poster: "tc2-rule-12.jpg", cam: "cam-tc2-rule-12.mp4", owner: "",
    clerk: "Lamarco is the card called The Reader. Five cards flip on their lines, the Oath turns to Death on 'last breath', and on 'human' every card says Betrayal." },
  { no: 241, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", title: "Rule 9, Take Two: Recalculating", kind: "Music video · Rule 9 as a GPS app · 0:15", tier: "wet", video: "tc2-rule-09.mp4", poster: "tc2-rule-09.jpg", cam: "cam-tc2-rule-09.mp4", owner: "",
    clerk: "The fast route to fifteen grand comes with a fifteen-year delay. The GPS recalculates, and walking away is the route you can afford." },
  { no: 242, wing: "video", series: "Twelve Twack Commandments", in: "2026-11-27", title: "Rule 6, Take Two: Digital Trash", kind: "Music video · Rule 6 as an old computer desktop · 0:15", tier: "wet", video: "tc2-rule-06.mp4", poster: "tc2-rule-06.jpg", cam: "cam-tc2-rule-06.mp4", owner: "",
    clerk: "A million dollars on screen loses a digit a second, the credit and crypto icons get dragged to the trash, and the paint program draws ramen for dinner. Cash only." },

  // ---- DJ the RV Guy: six new wild spots plus five remixes of the originals (made Nov 27) ----
  { no: 243, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "Inkblot", kind: "Ad · DJ the RV Guy · 0:30", tier: "pick", video: "dj-01-inkblot.mp4", poster: "dj-01-inkblot.jpg", cam: "cam-dj-01-inkblot.mp4", owner: "",
    clerk: "A Rorschach test where every inkblot looks like an RV, and the doctor's verdict is a PRESCRIBED stamp. The buzzard's tie is cream silk printed with inkblots." },
  { no: 244, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "Departures", kind: "Ad · DJ the RV Guy · 0:30", tier: "wet", video: "dj-02-departures.mp4", poster: "dj-02-departures.jpg", cam: "cam-dj-02-departures.mp4", owner: "",
    clerk: "An airport departures board flips from all cancelled to DJ the RV Guy, departs whenever. Tie: yellow and black flap tiles." },
  { no: 245, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "Spirit Box", kind: "Ad · DJ the RV Guy · 0:30", tier: "pick", video: "dj-03-spirit-box.mp4", poster: "dj-03-spirit-box.jpg", cam: "cam-dj-03-spirit-box.mp4", owner: "",
    clerk: "A night-vision ghost hunt where the ghost radio spells out his number. Tie: glow-in-the-dark skeleton." },
  { no: 246, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "Field Guide", kind: "Ad · DJ the RV Guy · 0:30", tier: "wet", video: "dj-04-field-guide.mp4", poster: "dj-04-field-guide.jpg", cam: "cam-dj-04-field-guide.mp4", owner: "",
    clerk: "A bird-book page for the Bow-Tied Buzzard, with DJ listed as often seen with it. Tie: monarch butterfly wings." },
  { no: 247, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "Open Road", kind: "Ad · DJ the RV Guy · 0:30", tier: "wet", video: "dj-05-open-road.mp4", poster: "dj-05-open-road.jpg", cam: "cam-dj-05-open-road.mp4", owner: "",
    clerk: "A green-screen text adventure you win by typing CALL DJ. The rainbow tie is the only color on the screen." },
  { no: 248, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "Karaoke", kind: "Ad · DJ the RV Guy · 0:32", tier: "wet", video: "dj-06-karaoke.mp4", poster: "dj-06-karaoke.jpg", cam: "cam-dj-06-karaoke.mp4", owner: "",
    clerk: "A 90s karaoke video where the phone number is the lyric. Tie: pink and silver sequins." },
  { no: 249, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "Hold Music Forecast", kind: "Ad · DJ the RV Guy · 0:32", tier: "wet", video: "dj-r1-hold-music-forecast.mp4", poster: "dj-r1-hold-music-forecast.jpg", cam: "cam-dj-r1-hold-music-forecast.mp4", owner: "",
    clerk: "Hold Music redone as a 3 a.m. weather forecast. Tie: navy knit with snowflakes." },
  { no: 250, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "The Needle Chart", kind: "Ad · DJ the RV Guy · 0:31", tier: "kicks", video: "dj-r2-the-needle-chart.mp4", poster: "dj-r2-the-needle-chart.jpg", cam: "cam-dj-r2-the-needle-chart.mp4", owner: "",
    clerk: "The Needle redone as a lie-detector printout, with the bird as the witness. Tie: printed polygraph paper." },
  { no: 251, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "From Anywhere (Trailer)", kind: "Ad · DJ the RV Guy · 0:32", tier: "pick", video: "dj-r3-from-anywhere-trailer.mp4", poster: "dj-r3-from-anywhere-trailer.jpg", cam: "cam-dj-r3-from-anywhere-trailer.mp4", owner: "",
    clerk: "A black-and-white sci-fi movie trailer. The teal atomic-print tie is the only color in the frame." },
  { no: 252, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "Starts With a D", kind: "Ad · DJ the RV Guy · 0:30", tier: "wet", video: "dj-r4-starts-with-a-d-hangman.mp4", poster: "dj-r4-starts-with-a-d-hangman.jpg", cam: "cam-dj-r4-starts-with-a-d-hangman.mp4", owner: "",
    clerk: "A chalkboard game of hangman: D_ the RV Guy. Tie: candy stripes." },
  { no: 253, wing: "video", series: "DJ the RV Guy ads", in: "2026-11-27", title: "This Is the Bird (Stare-Off)", kind: "Ad · DJ the RV Guy · 0:32", tier: "pick", video: "dj-r5-this-is-the-bird-stareoff.mp4", poster: "dj-r5-this-is-the-bird-stareoff.jpg", cam: "cam-dj-r5-this-is-the-bird-stareoff.mp4", owner: "",
    clerk: "A sports broadcast of the buzzard winning a staring contest. Tie: googly eyes." },

  // ---------------- WRITING: the Writing Desk ----------------
  { no: 301, wing: "writing", title: "Death Became a Tweaker", kind: "Novel · in progress", tier: "wet", owner: "",
    clerk: "Death moves in, and nobody on the block is surprised enough. The manuscript stays in the drawer until it's done, so this room is just the door for now." },
  { no: 302, wing: "writing", title: "Seam-driven development", kind: "Method · how to build with AI without it falling apart", tier: "pick", link: "https://github.com/Phazzie/SeamDrivenDevelopment", owner: "",
    clerk: "Write the contracts between the parts first, then let the AI fill in the parts. Your answer to AI code that works alone and breaks when joined." },

  // ---------------- APPS: the Workshop ----------------
  { no: 401, wing: "apps", title: "The 14th Step", kind: "App · being rebuilt", tier: "wet", link: "https://github.com/Phazzie/The14thstep", owner: "",
    clerk: "Getting rebuilt from the seams out: every file planned before any code goes in." },
  { no: 402, wing: "apps", title: "Street Royalty", kind: "App · streetwear design studio", tier: "wet", link: "https://github.com/Phazzie/streetroyalty", owner: "",
    clerk: "A studio for designing clothes people in Kalamazoo and Benton Harbor would actually wear. Sleeves and legs included, not just a graphic on a shirt." },
  { no: 403, wing: "apps", title: "Skeptical Wombat's Passive Aggressive Tarot", kind: "App · tarot that judges you", tier: "kicks", link: "https://github.com/Phazzie/Skeptical-Wombats-Passive-Aggresive-Tarot", owner: "",
    clerk: "The cards aren't mad. They're just disappointed." },
];
