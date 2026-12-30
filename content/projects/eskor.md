## Overview

Eskor is an offline app for scoring basketball and volleyball matches from a single phone. The host saves the teams and sets a PIN, and a scorer enters their name and that PIN to record the match from the first point to the final result.

I'm building it with Flutter, so Android and iPhone share one codebase. It is still in development.

## The challenge

A scorer sits courtside, watching the game and tapping quickly, often at a venue with no signal. That shaped three requirements:

- **Fast input:** recording what happened should take a tap or two
- **Forgiving:** a mistake noticed several plays later still has to be fixable
- **Offline:** nothing can depend on a server or a connection

I also wanted it to feel like a basketball video game while staying light enough for an ordinary phone. When the two conflict, performance comes first.

## The design

The game feel comes from oversized slanted numbers, dark panels and each team's own colour. These are flat shapes and text, which are cheap for a phone to draw.

Each sport has a scoring screen shaped by its rules:

- **Basketball:** pick a player, then tap +1, +2 or +3, with rebounds, assists, steals and fouls just below
- **Volleyball:** each team is one large tap area, followed by a prompt for who scored

## Key features

- Saved teams with a colour, jersey numbers and optional player names
- Basketball with quarters, overtime, a game clock, team fouls, timeouts and substitutions
- Volleyball set by set, with line-ups, serving, timeouts and substitutions
- Undo, plus an audit trail where earlier entries can be changed, cancelled or brought back, and missed ones added
- Finished matches can be reopened to correct them
- Player stats for each match

## Technical decisions

### The score is calculated, not stored

Every change to a match is saved as an action, with the scorer and the time. The score, fouls and player stats are all worked out from that list. Undo adds an action that cancels an earlier one and deletes nothing, so later entries stay intact. The same list is the audit trail, which means the trail and the score can't disagree.

### No accounts and no server

Everything is saved on the phone in SQLite, through Drift. Eskor works without signal and costs nothing to host. The trade-off is that a lost phone loses its matches, unless they were backed up to a file. That backup is still to be built.

### A PIN instead of sign-in

The host's PIN shows that a scorer was allowed to record, and the scorer's name shows who recorded what. It can't prove the name is right, which I accepted to keep the app usable without accounts.

## Where it stands

Teams, the host PIN, basketball scoring, volleyball scoring and the audit trail work today. Automated tests cover them and run on every push.

Still planned:

- Tournament brackets and team logos
- Player of the Game
- A scoreboard on a TV or monitor for the audience
- Short 3D moments, with scoring screens staying in 2D

I set targets for an ordinary phone with 6 GB of memory: 60 frames a second while scoring, under 300 MB of memory, opening in under 2 seconds and showing a new score within 100 ms. I have a script that measures all four, and I'm not claiming results yet.

I used Claude for the design drafts, the clickable mockup and technical research.
