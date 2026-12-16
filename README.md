# Orbital Mechanics Co.

A starship repair shop management game. Start with a two-bay garage on a dusty planet and grow into a five-bay orbital dock. You diagnose faults, quote customers, haggle, manage mechanics and deal with shady random events.

The game is plain HTML, CSS and JavaScript with no build step: `index.html` loads `css/style.css` and the scripts in `js/`. Serve the folder with GitHub Pages (or any static server) and open `index.html`. Saves stay in the browser's local storage.

## How to play

1. **Waiting room:** greet customers, listen to what they think is wrong, and bring their ship into a bay. Busy? Ask them to wait. Upgrades like a coffee machine or holo-TV keep them patient.
2. **Workshop:** scan the ship's systems to find the real faults. Customers aren't always right, and scans can miss things. Click the ship to lend a hand.
3. **Quote:** choose which fixes to include, set your markup, and present the quote. Haggle if the customer pushes back.
4. **Repair:** assign mechanics to the bay. They can make mistakes, so check their work before handing the ship back.
5. **Office:** your desk. The StarDOS 95 computer handles mail, staff, hiring, equipment, the ledger, property upgrades, your manager and your GalaxyNet reviews.

Missed faults and botched repairs come back to hurt your reputation a day or two later. Wages and rent are paid every night at 20:00.

Keyboard: `Space` pauses or resumes. `1`, `2` and `3` switch between the office, the workshop and the waiting room.

## Versions

| Version | Date | Changes |
|---|---|---|
| v3 | 2026-12-16 | Full retro restyle that fits 1080p and ultrawide screens without scrolling; sound effects and pop-ups; two bays and two mechanics from the start; far fewer walk-ins, customers who wait much longer (even overnight if you ask), and faster repairs you can speed up by clicking the ship; equipment wears down and can be serviced; the front desk is now a waiting room with seven upgrades and an OPEN/CLOSED sign; the office is a whole desk with clickable props; a redesigned neon workshop with hovering ships, sparks and a holo status screen; a command prompt on the office computer (explore it yourself). |
| v2 | 2026-12-15 | Slower pace and a steadier clock; fewer, more patient customers; scan checkboxes and Scan all; nine ship types across the three property tiers, plus custom work requests; GalaxyNet reviews with reply templates; a new front desk with a neon shop sign; a working Start menu with Run, Shut Down, Notepad, Recycle Bin, wallpapers and a screensaver; sticky notes that track your progress; a more detailed workshop; a warmer welcome. |
| v1 | 2026-12-15 | First playable release: front desk, workshop and office views; diagnosis, quoting and haggling; staff with skills, traits, morale, fatigue and leave; equipment; three property tiers (1, 3 and 5 bays); a manager who can automate the work; random events; delayed reputation effects. |
