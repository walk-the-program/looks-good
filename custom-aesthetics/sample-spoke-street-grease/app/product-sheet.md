# Product: Spoke Street
Platform: iphone
Purpose: The service log for your bike at Spoke Street Cycles: what was done, what is due and the next slot to book.
Core action: Book the next service.
Tabs: Bikes, History, Book

## Screen: Bikes
Job: See each bike you keep at the shop and whether anything is overdue.
Primary action: Book a service
Chrome: tabbar
Fold: The two bikes and the overdue callout sit above the tab bar.
Signature: Every bike is a ticket stub with a number badge and a dashed tear line.
Content:
1. title: Your bikes | highlight: bikes
2. list: On file | rows: > Cross-Check, 54 cm — steel touring — last serviced 14 Oct; Brompton M6L — folding — last serviced 2 Mar; Kids' 20 inch — single speed — never
3. callout: The Brompton is 9 months past its yearly service. | tone: error | action: Book now
4. stats: Cross-Check | items: Mileage = 2,840 km; Chain wear = 0.5 %
5. action: Book a service | pin: bottom
States:
- Empty: "No bikes on file. Bring yours in and we'll tag it."
- Loading: none.
- Error: "Couldn't reach the shop. Your log is saved on this phone."
- First run: Enter the number on your work-order tag.

## Screen: History
Job: Read exactly what was done to a bike and what it cost.
Primary action: Share with the shop
Chrome: tabbar
Fold: The Cross-Check's last three visits.
Signature: Each visit is a stub, newest first.
Content:
1. segmented: Bike | options: Cross-Check; Brompton; Kids' | selected: Cross-Check
2. list: Service history | rows: > 14 Oct — Full service: chain, cassette, brake pads — £148; 3 Jun — Gear tune and true rear wheel — £42; 19 Feb — New tyres and tubes — £76; ~~12 Nov~~ 19 Nov — Brake bleed — £30
3. chart: Spend per year | points: 96,310,218,296
4. text: Next due: chain check at 3,400 km, about 6 weeks away. | muted: yes
5. action: Share with the shop | pin: bottom
States:
- Empty: "Nothing logged for this bike yet."
- Loading: none.
- Error: none.
- First run: none.

## Screen: Book
Job: Pick a service, a bike and a drop-off day.
Primary action: Confirm booking
Chrome: tabbar
Fold: Service type, day and Confirm booking.
Signature: none
Content:
1. segmented: Service | options: Safety check; Full service; Wheel true | selected: Full service
2. list: Drop-off day | rows: > Tue 8 Dec — 5 slots left; Wed 9 Dec — 2 slots left; Thu 10 Dec — full; Sat 12 Dec — 3 slots left
3. field: Note for the mechanic | value: Rear brake squeals on long hills
4. toggle: Text me when it's ready | on: yes | meta: 07700 900123
5. stats: Estimate | items: Labour = £90; Parts = from £20; Ready in = 2 days
6. action: Confirm booking | pin: bottom
States:
- Empty: none.
- Loading: Checking the shop's calendar.
- Error: "That day just filled up. Pick another."
- First run: none.
