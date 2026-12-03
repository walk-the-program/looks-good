# Product: Greenhouse 9
Platform: iphone
Purpose: A care companion for the plants you bought at Greenhouse 9: what to water today, what each plant likes, and notes from the nursery.
Core action: Tick off today's watering.
Tabs: Today, Plants, Notes

## Screen: Today
Job: See which plants need water today and mark them done.
Primary action: Mark watered
Chrome: tabbar
Fold: The date, the watering track, the three plants due and Mark watered sit above the tab bar.
Signature: The watering track fills green by days since the last water.
Content:
1. title: Thursday, 3 December | highlight: Thursday
2. progress: Watered this week | value: 0.6 | meta: 3 of 5 plants
3. list: Due today | rows: > Monstera, living room — water — every 9 days; Fiddle-leaf fig, bedroom — water — every 7 days; Snake plant, hallway — light water — every 21 days
4. callout: The fiddle-leaf fig dropped a leaf. Check the note before watering. | tone: warning | action: Open note
5. text: Next up: Pothos on Saturday, Peace lily on Monday. | muted: yes
6. action: Mark watered | meta: 3 plants | pin: bottom
States:
- Empty: "Nothing to water today. The next one is Pothos on Saturday."
- Loading: none; plants are stored on the phone.
- Error: none.
- First run: Add your first plant with the code on its pot label.

## Screen: Plants
Job: Browse everything you own from Greenhouse 9 and see how each is doing.
Primary action: Add plant
Chrome: tabbar
Fold: Search, the first four plants and Add plant.
Signature: none
Content:
1. field: Search plants | placeholder: Monstera, fern, pot code
2. segmented: Show | options: All; Due soon; Bright light; Low light | selected: All
3. list: Your plants | rows: > Monstera deliciosa — bright, indirect — watered 6 days ago; Fiddle-leaf fig — bright — watered 5 days ago; Snake plant — low to bright — watered 14 days ago; Pothos — any light — watered 3 days ago; Peace lily — medium — watered 2 days ago
4. stats: Collection | items: Plants = 5; Rooms = 4; Oldest = 14 months
5. action: Add plant | pin: bottom
States:
- Empty: "No plants yet. Scan the code on a pot label to add one."
- Loading: none.
- Error: "That code isn't one of ours. Check the label and try again."
- First run: none.

## Screen: Monstera
Job: Read the care plan for one plant and log a watering.
Primary action: Log watering
Chrome: topbar
Fold: Name, watering track, schedule and Log watering.
Signature: The watering track.
Content:
1. title: Monstera deliciosa | highlight: Monstera
2. progress: Days since water | value: 0.67 | meta: day 6 of 9
3. stats: Care plan | items: Water = every 9 days; Light = bright, indirect; Pot = 22 cm terracotta; Bought = 14 Apr
4. toggle: Remind me the day before | on: yes | meta: 8 am
5. chart: Water log, last six waterings | points: 9,8,9,10,9,9
6. text: Let the top 5 cm of soil dry between waterings. Wipe the big leaves monthly. | muted: yes
7. action: Log watering | pin: bottom
States:
- Empty: "No waterings logged yet."
- Loading: none.
- Error: none.
- First run: none.

## Screen: Notes
Job: Read what the nursery has told you about your plants and ask for a repotting visit.
Primary action: Book a repotting visit
Chrome: tabbar
Fold: The newest note and the booking button.
Signature: none
Content:
1. callout: Repotting season starts in March. Book early for large plants. | tone: info | action: See dates
2. list: From the nursery | rows: > Fiddle-leaf fig: leaf drop is normal after a move — 28 Nov; Snake plant: let it dry out fully — 12 Nov; Pothos: trim above a node to bush out — 30 Oct
3. text: Greenhouse 9 is open Wednesday to Sunday, 9 to 5. | muted: yes
4. action: Book a repotting visit | pin: bottom
States:
- Empty: "No notes yet."
- Loading: none.
- Error: none.
- First run: none.
