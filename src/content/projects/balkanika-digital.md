---
title: Balkanika, the video game
category: Games
where: Own project
year: "2026, in design"
role: Game Designer
tools: [Unity 6.3, Steamworks]
summary: "The board game is turning into an online party game for Steam. Everyone gets a secret faction, draws their own policy, pitches it live at the podium and votes in real time."
cover: /images/balkanika-digital/cover.webp
links:
  - { label: "Back to the board game", url: /projects/balkanika-board/ }
order: 6
---

## From board to screen
The best moments of the board game were the arguments around the table. The Steam version keeps those and drops the cards, the board and the separate citizen role. Every player runs the game on their own computer and joins a lobby, so there's no shared screen and no streaming needed. It sits in the same family as PEAK, Gamble with Friends, Secret Hitler and Among Us, with round, goofy doodle characters in a made-up East European country.

## One round
1. **Parliament.** Players walk around freely and take a seat along the big central table. Once the round starts only your head can move.
2. **The policy.** A topic is drawn, like education. One player writes the policy on a whiteboard and the others vote on its tone, from grim to funny to populist.
3. **Drawing.** Everyone sketches their own take on the policy at the same time. In secret, each player also decides if their version is fraud or a good deed.
4. **The podium.** Each player is teleported to a lectern with a projector and pitches their drawing like a live slideshow. The character's mouth moves with their real voice. The host sets how long the pitch and the Q&A last.
5. **Live voting.** Votes stay open for the whole pitch and Q&A and can change at any moment. Each presenter gets their own vote, and not voting counts as abstaining.
6. **Free room.** After the vote everyone can walk around again, with proximity chat, to make deals away from the table.

## Secret factions
Every player gets a hidden faction with its own bonus and penalty. The Ghost Party can steal a vote each turn. The Veto can cancel a policy once per round and loses points for it. The Gamblers earn extra on fraud and lose big if they get caught. Your character's look is separate from your faction, so nobody can read your power from your outfit.

Alliances can be public even when powers stay hidden. You propose one from your private tab. When one ally wins a round, the other gets a smaller share, so voting doesn't turn into one block against another.

## Points and winning
Votes during your pitch decide how much your policy is worth, from 0 to 3 points, and fraud and good deeds are counted separately. You can win with absolute power by reaching 15 points and surviving two rounds alone without a fraud being exposed. You can also win with the perfect fraud, 15 fraud points that nobody uncovers. If nobody wins in time, the country collapses and everyone loses.

A public leaderboard hangs on the wall and updates live. A private tab holds your own notes about the other players and your secret choices.

## The tech plan
It will run on Unity 6.3 with Steamworks or Photon networking. Votes and scores go over a simple channel and movement over a fast one. The host keeps the real game state and only sends each player what they're allowed to see, so secret factions stay secret. Coins earned by playing buy cosmetics only. Paid DLC can add new factions, and players with and without it can always play together.

## Where it stands
It's a working design document for now. Half of the twelve factions still need new rules, because their old ones depended on board game parts that are gone. I still have to decide how a hidden fraud gets exposed, whether there's a citizen role at all, and how the round rewards balance out.
