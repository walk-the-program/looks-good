# Product: Blue Hour
Platform: mac
Purpose: The listening app for Blue Hour Records: browse the catalogue, play an album and read its liner notes.
Core action: Play an album.
Tabs: Catalogue, Album, Liner notes, Queue

## Screen: Catalogue
Job: Find an album in the label's catalogue by number, artist or year.
Primary action: Play
Chrome: sidebar
Fold: Search, the sort control and the first eight catalogue rows.
Signature: Every row carries its catalogue number in small caps.
Content:
1. field: Search the catalogue | placeholder: Artist, title or BH number
2. segmented: Sort | options: Number; Artist; Year | selected: Number
3. list: Catalogue | rows: > BH-014 — Low Light, Early, Mara Quillen Quartet — 1961; BH-013 — Harbour Notes, Tobias Reyes Trio — 1960; BH-012 — Slow Tide, Imani Okafor — 1960; BH-011 — The Last Train Home, Edwin Marsh Sextet — 1959; BH-010 — Three Rooms, Lena Vance — 1958; BH-009 — Brass and Rain, Cato Mbeki Quintet — 1958
4. action: Play | meta: Space
5. list: Series | rows: > All releases; Reissues; Live sessions | column: side
6. stats: Catalogue | items: Albums = 38; Artists = 21; Years = 1955 to 1968 | column: inspector
States:
- Empty: "The catalogue is loading for the first time."
- Loading: Fetching the catalogue.
- Error: "Couldn't reach Blue Hour Records. Showing the albums on this Mac."
- First run: none.

## Screen: Album
Job: See one album's tracks, personnel and session details and start it.
Primary action: Play album
Chrome: sidebar
Fold: Title, personnel, the first six tracks and Play album.
Signature: The playing track gets a brass marker beside its number.
Content:
1. title: Low Light, Early | highlight: Early
2. text: Mara Quillen Quartet — BH-014 — recorded 11 January 1961, Studio B | muted: yes
3. action: Play album | meta: 41 min
4. list: Side A | rows: > 1 — Low Light, Early — 6:12; 2 — Kettle Song — 4:48; 3 — For Odalys — 7:30; 4 — Hush, Then Laugh — 5:02
5. list: Side B | rows: 5 — Harbour Steps — 6:40; 6 — The Quiet Hour — 8:15; 7 — Low Light, Late — 3:22
6. list: Personnel | rows: Mara Quillen — tenor saxophone; Ines Dahl — piano; Walter Obi — bass; Sam Pruett — drums | column: inspector
States:
- Empty: none.
- Loading: Opening the album.
- Error: "This album isn't downloaded and you're offline."
- First run: none.

## Screen: Liner notes
Job: Read the essay and credits that came with the record.
Primary action: Download notes
Chrome: sidebar
Fold: The title, the opening paragraphs and the credits.
Signature: A drop cap opens the first paragraph.
Content:
1. title: The night Mara Quillen waited | highlight: waited
2. text: The session was booked for noon and began at four, because the pianist's train was late and nobody minded. | size: large
3. text: By the time the lights were low, the quartet had found the slow tempo that runs through the whole record. Quillen asked for one take of the title tune and kept it. | muted: no
4. callout: Notes by Hollis Ward, reprinted from the 1961 sleeve. | tone: info
5. list: Credits | rows: Producer — Ada Brennan; Engineer — Tom Lindqvist; Cover — Ruth Okonkwo; Pressing — 180 gram reissue | column: inspector
6. link: Download notes as PDF
States:
- Empty: "No notes were printed with this record."
- Loading: none.
- Error: none.
- First run: none.

## Screen: Queue
Job: See what plays next and change the order.
Primary action: Clear queue
Chrome: sidebar
Fold: The now-playing row and the next five tracks.
Signature: The brass marker sits beside the playing track.
Content:
1. progress: Now playing: For Odalys | value: 0.38 | meta: 2:51 of 7:30
2. list: Up next | rows: > 4 — Hush, Then Laugh — 5:02; 5 — Harbour Steps — 6:40; 6 — The Quiet Hour — 8:15; BH-013 — Harbour Notes, side A — 22:10
3. toggle: Play the whole album | on: yes | meta: stops at the end of side B
4. text: Queue length 53 minutes. | muted: yes
5. action-secondary: Clear queue
States:
- Empty: "Nothing queued. Pick an album from the catalogue."
- Loading: none.
- Error: none.
- First run: none.
