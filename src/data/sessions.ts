export type SessionType = 'art' | 'music' | 'movement' | 'sensory' | 'special';

export interface Session {
  id: string;
  date: string;
  name: string;
  type: SessionType;
  excludedCentres?: string[];
  // Big playdate — marketed harder, more participation expected. Shown with
  // an asterisk on the calendar. Alternate Saturdays are big playdates.
  big?: boolean;
}

export const SESSION_TYPES: Record<SessionType, { label: string; color: string }> = {
  art: { label: 'Art', color: 'session-chip-art' },
  music: { label: 'Music & Storytelling', color: 'session-chip-music' },
  movement: { label: 'Movement', color: 'session-chip-movement' },
  sensory: { label: 'Sensory', color: 'session-chip-sensory' },
  special: { label: 'Special', color: 'session-chip-special' },
};

export const FEBRUARY_2026_SESSIONS: Session[] = [
  { id: '1', date: '2026-02-02', name: 'Dust & Swirl', type: 'art' },
  { id: '2', date: '2026-02-03', name: 'Messy Kitchen', type: 'sensory' },
  { id: '3', date: '2026-02-04', name: 'Brown Bear Beats', type: 'music' },
  { id: '4', date: '2026-02-05', name: 'Build it Big', type: 'movement' },
  { id: '5', date: '2026-02-07', name: 'Around the World', type: 'special', excludedCentres: ['Indiranagar', 'JP Nagar'] },
  { id: '6', date: '2026-02-09', name: 'Grains Table', type: 'sensory' },
  { id: '7', date: '2026-02-10', name: 'Bunny Grooves', type: 'music' },
  { id: '8', date: '2026-02-11', name: 'Follow the Tracks', type: 'movement' },
  { id: '9', date: '2026-02-12', name: 'Dust & Swirl', type: 'art' },
  { id: '10', date: '2026-02-14', name: 'Play Based Learning at Openhouse', type: 'special' },
  { id: '11', date: '2026-02-16', name: 'Sticky & Squishy', type: 'art' },
  { id: '12', date: '2026-02-17', name: 'Messy Kitchen', type: 'sensory' },
  { id: '13', date: '2026-02-18', name: 'Brown Bear Beats', type: 'music' },
  { id: '14', date: '2026-02-19', name: 'Build it Big', type: 'movement' },
  { id: '15', date: '2026-02-21', name: 'Grains Table', type: 'sensory' },
  { id: '16', date: '2026-02-23', name: 'Bunny Grooves', type: 'music' },
  { id: '17', date: '2026-02-24', name: 'Follow the Tracks', type: 'movement' },
  { id: '18', date: '2026-02-25', name: 'Grains Table', type: 'sensory' },
  { id: '19', date: '2026-02-26', name: 'Sticky & Squishy', type: 'art' },
  { id: '20', date: '2026-02-28', name: 'Brown Bear Beats', type: 'music' },
];

export const MARCH_2026_SESSIONS: Session[] = [
  { id: 'm1', date: '2026-03-02', name: 'Glow & Shadow', type: 'art' },
  { id: 'm3', date: '2026-03-04', name: 'Warm & Cold Splash', type: 'sensory' },
  { id: 'm4', date: '2026-03-05', name: 'Fly High', type: 'movement' },
  { id: 'm5', date: '2026-03-07', name: 'Smell & Sniff', type: 'sensory' },
  { id: 'm6', date: '2026-03-09', name: 'Spider Wiggle', type: 'music' },
  { id: 'm7', date: '2026-03-10', name: 'Smell & Sniff', type: 'sensory' },
  { id: 'm8', date: '2026-03-11', name: 'Tunnel Adventure', type: 'movement' },
  { id: 'm9', date: '2026-03-12', name: 'Muddy & Greeny', type: 'art' },
  { id: 'm11', date: '2026-03-14', name: 'Warm & Cold Splash', type: 'sensory' },
  { id: 'm12', date: '2026-03-16', name: 'Fly High', type: 'movement' },
  { id: 'm13', date: '2026-03-17', name: 'Bugs & Bee Sounds', type: 'music' },
  { id: 'm14', date: '2026-03-18', name: 'Glow & Shadow', type: 'art' },
  { id: 'm16', date: '2026-03-21', name: 'Messy Kitchen', type: 'sensory' },
  { id: 'm17', date: '2026-03-23', name: 'Spider Wiggle', type: 'music' },
  { id: 'm18', date: '2026-03-24', name: 'Tunnel Adventure', type: 'movement' },
  { id: 'm19', date: '2026-03-25', name: 'Glow & Shadow', type: 'art' },
  { id: 'm20', date: '2026-03-26', name: 'Bugs & Bee Sounds', type: 'music' },
  { id: 'm21', date: '2026-03-28', name: 'Grains Table', type: 'sensory' },
  { id: 'm22', date: '2026-03-30', name: 'Muddy & Greeny', type: 'art' },
  { id: 'm23', date: '2026-03-31', name: 'Fly High', type: 'movement' },
];

export const APRIL_2026_SESSIONS: Session[] = [
  { id: 'a1', date: '2026-04-01', name: 'Stars & Moon', type: 'art' },
  { id: 'a2', date: '2026-04-02', name: 'Little Bird Songs', type: 'music' },
  { id: 'a3', date: '2026-04-04', name: 'Rainbow Swirl', type: 'art', excludedCentres: ['WFH'] },
  { id: 'a4', date: '2026-04-06', name: 'Paint the Ocean Blue', type: 'special' },
  { id: 'a5', date: '2026-04-07', name: 'Glowing Fish Day', type: 'special' },
  { id: 'a6', date: '2026-04-08', name: 'Sea Animal Rescue Day', type: 'special' },
  { id: 'a7', date: '2026-04-09', name: 'Baby Turtles on the Shore', type: 'special' },
  { id: 'a8b', date: '2026-04-11', name: 'Rainbow Swirl', type: 'art' },
  { id: 'a9', date: '2026-04-13', name: 'Baby Beluga Sings', type: 'special' },
  { id: 'a10', date: '2026-04-15', name: 'Ocean Beats', type: 'music' },
  { id: 'a11', date: '2026-04-16', name: 'Soft Things Basket', type: 'sensory' },
  { id: 'a12', date: '2026-04-18', name: 'Stars & Moon', type: 'art' },
  { id: 'a13', date: '2026-04-20', name: 'Busy Builders', type: 'movement' },
  { id: 'a14', date: '2026-04-21', name: 'Bubble Pop Up', type: 'sensory' },
  { id: 'a15', date: '2026-04-22', name: 'Sticky & Squishy', type: 'art' },
  { id: 'a16', date: '2026-04-23', name: 'Little Bird Songs', type: 'music' },
  { id: 'a17', date: '2026-04-25', name: 'Dust & Swirl', type: 'art' },
  { id: 'a18', date: '2026-04-27', name: 'Soft Things Basket', type: 'sensory' },
  { id: 'a19', date: '2026-04-28', name: 'Ocean Beats', type: 'music' },
  { id: 'a20', date: '2026-04-29', name: 'Busy City Runners', type: 'movement' },
];

export const MAY_2026_SESSIONS: Session[] = [
  { id: 'my1', date: '2026-05-02', name: 'Busy Builders', type: 'movement' },
  { id: 'my2', date: '2026-05-04', name: 'Ocean Beats', type: 'music' },
  { id: 'my3', date: '2026-05-05', name: 'Bubble Pop Up', type: 'sensory' },
  { id: 'my4', date: '2026-05-06', name: 'Busy City Runners', type: 'movement' },
  { id: 'my5', date: '2026-05-07', name: 'Rainbow Swirl', type: 'art' },
  { id: 'my6', date: '2026-05-09', name: 'Warm & Cold Splash', type: 'sensory' },
  { id: 'my7', date: '2026-05-11', name: 'Butterfly Songs', type: 'music' },
  { id: 'my8', date: '2026-05-12', name: 'Nature Press', type: 'art' },
  { id: 'my9', date: '2026-05-13', name: 'Jungle Beats', type: 'music' },
  { id: 'my10', date: '2026-05-14', name: 'Traffic Light Movers', type: 'movement' },
  { id: 'my11', date: '2026-05-16', name: 'Mixing Bowls', type: 'sensory' },
  { id: 'my12', date: '2026-05-18', name: 'Butterfly Songs', type: 'music' },
  { id: 'my13', date: '2026-05-19', name: 'Paint the Ocean Blue', type: 'special' },
  { id: 'my14', date: '2026-05-20', name: 'Glowing Fish Day', type: 'special' },
  { id: 'my15', date: '2026-05-21', name: 'Sea Animal Rescue Day', type: 'special' },
  { id: 'my16', date: '2026-05-23', name: 'Baby Beluga Sings', type: 'special' },
  { id: 'my17', date: '2026-05-25', name: 'Rainbow Swirl', type: 'art' },
  { id: 'my18', date: '2026-05-26', name: 'Jungle Beats', type: 'music' },
  { id: 'my19', date: '2026-05-27', name: 'Push it Pull It', type: 'movement' },
  { id: 'my20', date: '2026-05-28', name: 'Traffic Light Movers', type: 'movement' },
  { id: 'my20a', date: '2026-05-29', name: 'Sticky & Squishy', type: 'art' },
  { id: 'my21', date: '2026-05-30', name: 'Rip & Stick', type: 'art' },
];

export const JUNE_2026_SESSIONS: Session[] = [
  { id: 'jn1', date: '2026-06-01', name: 'Dust & Swirl', type: 'art' },
  { id: 'jn2', date: '2026-06-02', name: 'Messy Kitchen', type: 'sensory' },
  { id: 'jn3', date: '2026-06-03', name: 'Brown Bear Beats', type: 'music' },
  { id: 'jn4', date: '2026-06-04', name: 'Build it Big', type: 'movement' },
  { id: 'jn5', date: '2026-06-05', name: 'Muddy & Greeny', type: 'sensory' },
  { id: 'jn6', date: '2026-06-06', name: 'Sticky & Squishy', type: 'art' },
  { id: 'jn7', date: '2026-06-08', name: 'Bunny Grooves', type: 'music' },
  { id: 'jn8', date: '2026-06-09', name: 'Follow the Tracks', type: 'movement' },
  { id: 'jn9', date: '2026-06-10', name: 'Grains Table', type: 'sensory' },
  { id: 'jn10', date: '2026-06-11', name: 'Dust & Swirl', type: 'art' },
  { id: 'jn11', date: '2026-06-13', name: 'Brown Bear Beats', type: 'music' },
  { id: 'jn12', date: '2026-06-15', name: 'Build it Big', type: 'movement' },
  { id: 'jn13', date: '2026-06-16', name: 'Sticky & Squishy', type: 'art' },
  { id: 'jn14', date: '2026-06-17', name: 'Messy Kitchen', type: 'sensory' },
  { id: 'jn15', date: '2026-06-18', name: 'Bunny Grooves', type: 'music' },
  { id: 'jn16', date: '2026-06-20', name: 'Follow the Tracks', type: 'movement' },
  { id: 'jn17', date: '2026-06-22', name: 'Grains Table', type: 'sensory' },
  { id: 'jn18', date: '2026-06-23', name: 'Dust & Swirl', type: 'art' },
  { id: 'jn19', date: '2026-06-24', name: 'Brown Bear Beats', type: 'music' },
  { id: 'jn20', date: '2026-06-25', name: 'Build it Big', type: 'movement' },
  { id: 'jn21', date: '2026-06-27', name: 'Muddy & Greeny', type: 'sensory' },
  { id: 'jn22', date: '2026-06-29', name: 'Sticky & Squishy', type: 'art' },
  { id: 'jn23', date: '2026-06-30', name: 'Bunny Grooves', type: 'music' },
];

// Fridays (03, 10, 17, 24, 31) and Sundays (05, 12, 19, 26) are holidays —
// no session, so those dates are simply absent. The same session runs at
// every centre each day.
export const JULY_2026_SESSIONS: Session[] = [
  { id: 'jl1', date: '2026-07-01', name: 'Glow & Shadow', type: 'art' },
  { id: 'jl2', date: '2026-07-02', name: 'Warm & Cold Splash', type: 'sensory' },
  { id: 'jl3', date: '2026-07-04', name: 'Fly High', type: 'movement' },
  { id: 'jl4', date: '2026-07-06', name: 'Smell & Sniff', type: 'sensory' },
  { id: 'jl5', date: '2026-07-07', name: 'Spider Wiggle', type: 'music' },
  { id: 'jl6', date: '2026-07-08', name: 'Mixing Bowls', type: 'sensory' },
  { id: 'jl7', date: '2026-07-09', name: 'Tunnel Adventure', type: 'movement' },
  { id: 'jl8', date: '2026-07-11', name: 'Rainbow Swirl', type: 'art' },
  { id: 'jl9', date: '2026-07-13', name: 'Bubble Pop Up', type: 'sensory' },
  { id: 'jl10', date: '2026-07-14', name: 'Busy City Runners', type: 'movement' },
  { id: 'jl11', date: '2026-07-15', name: 'Bugs & Bee Sounds', type: 'music' },
  { id: 'jl12', date: '2026-07-16', name: 'Stars & Moon', type: 'art' },
  { id: 'jl13', date: '2026-07-18', name: 'Mixing Bowls', type: 'sensory' },
  { id: 'jl14', date: '2026-07-20', name: 'Spider Wiggle', type: 'music' },
  { id: 'jl15', date: '2026-07-21', name: 'Busy City Runners', type: 'movement' },
  { id: 'jl16', date: '2026-07-22', name: 'Nature Press', type: 'art' },
  { id: 'jl17', date: '2026-07-23', name: 'Bugs & Bee Sounds', type: 'music' },
  { id: 'jl18', date: '2026-07-25', name: 'Warm & Cold Splash', type: 'sensory' },
  { id: 'jl19', date: '2026-07-27', name: 'Stars & Moon', type: 'art' },
  { id: 'jl20', date: '2026-07-28', name: 'Fly High', type: 'movement' },
  { id: 'jl21', date: '2026-07-29', name: 'Glow & Shadow', type: 'art' },
  { id: 'jl22', date: '2026-07-30', name: 'Smell & Sniff', type: 'sensory' },
];

export const AUGUST_2026_SESSIONS: Session[] = [
  { id: 'au1', date: '2026-08-01', name: 'Butterfly Band', type: 'music' },
  { id: 'au2', date: '2026-08-03', name: 'Little Garden', type: 'sensory' },
  { id: 'au3', date: '2026-08-04', name: 'Little Lamb Tunes', type: 'music' },
  { id: 'au4', date: '2026-08-05', name: 'Busy City Runners', type: 'movement' },
  { id: 'au5', date: '2026-08-06', name: 'Frost & Shine', type: 'art' },
  { id: 'au6', date: '2026-08-08', name: 'Independence Day Playdate', type: 'special' },
  { id: 'au7', date: '2026-08-10', name: 'Barnyard Beats', type: 'music' },
  { id: 'au8', date: '2026-08-11', name: 'Gumboot Stomp', type: 'movement' },
  { id: 'au9', date: '2026-08-12', name: 'Cupcake Dots', type: 'art' },
  { id: 'au10', date: '2026-08-13', name: 'Sand Dune Scoop', type: 'sensory' },
  { id: 'au11', date: '2026-08-17', name: 'Traffic Light Movers', type: 'movement' },
  { id: 'au12', date: '2026-08-18', name: 'Mix It Up', type: 'art' },
  { id: 'au13', date: '2026-08-19', name: 'Petal Bloom Basket', type: 'sensory' },
  { id: 'au14', date: '2026-08-20', name: 'Tick Tock Mouse', type: 'music' },
  { id: 'au15', date: '2026-08-22', name: 'The Very Messy Dino', type: 'art' },
  { id: 'au16', date: '2026-08-24', name: 'Nature Press', type: 'art' },
  { id: 'au17', date: '2026-08-25', name: 'Soft Things Basket', type: 'sensory' },
  { id: 'au18', date: '2026-08-26', name: 'Ocean Beats', type: 'music' },
  { id: 'au19', date: '2026-08-27', name: 'Busy Builders', type: 'movement' },
  { id: 'au20', date: '2026-08-29', name: 'Welcome to the Circus', type: 'movement' },
  { id: 'au21', date: '2026-08-31', name: 'Mixing Bowls', type: 'sensory' },
];

// Fridays and Sundays are holidays (absent). Mon 14 Sep is also a holiday
// (day after Ganesh Chaturthi). For now, EVERY Saturday is a BIG playdate
// (5th Penguin Waddles, 12th Ganesh Chaturthi, 19th The Tiger Who Came to
// Tea, 26th Taco Party Playdate).
export const SEPTEMBER_2026_SESSIONS: Session[] = [
  { id: 'sp1', date: '2026-09-01', name: 'Frost & Shine', type: 'art' },
  { id: 'sp2', date: '2026-09-02', name: 'Sand Dune Scoop', type: 'sensory' },
  { id: 'sp3', date: '2026-09-03', name: 'Barnyard Beats', type: 'music' },
  { id: 'sp4', date: '2026-09-05', name: 'Penguin Waddles', type: 'movement', big: true },
  { id: 'sp5', date: '2026-09-07', name: 'Cupcake Dots', type: 'art' },
  { id: 'sp6', date: '2026-09-08', name: 'Petal Bloom Basket', type: 'sensory' },
  { id: 'sp7', date: '2026-09-09', name: 'Gumboot Stomp', type: 'movement' },
  { id: 'sp8', date: '2026-09-10', name: 'Welcome to the Circus', type: 'movement' },
  { id: 'sp9', date: '2026-09-12', name: 'Ganesh Chaturthi Special', type: 'special', big: true },
  { id: 'sp10', date: '2026-09-15', name: 'Paw Patrol', type: 'art' },
  { id: 'sp11', date: '2026-09-16', name: 'Sand Dune Scoop', type: 'sensory' },
  { id: 'sp12', date: '2026-09-17', name: 'Penguin Waddles', type: 'movement' },
  { id: 'sp13', date: '2026-09-19', name: 'The Tiger Who Came to Tea', type: 'music', big: true },
  { id: 'sp14', date: '2026-09-21', name: 'Frost & Shine', type: 'art' },
  { id: 'sp15', date: '2026-09-22', name: 'Petal Bloom Basket', type: 'sensory' },
  { id: 'sp16', date: '2026-09-23', name: 'Barnyard Beats', type: 'music' },
  { id: 'sp17', date: '2026-09-24', name: 'Gumboot Stomp', type: 'movement' },
  { id: 'sp18', date: '2026-09-26', name: 'Taco Party Playdate', type: 'sensory', big: true },
  { id: 'sp19', date: '2026-09-28', name: 'Cupcake Dots', type: 'art' },
  { id: 'sp20', date: '2026-09-29', name: 'Sand Dune Scoop', type: 'sensory' },
  { id: 'sp21', date: '2026-09-30', name: 'Barnyard Beats', type: 'music' },
];

export const OCTOBER_2026_SESSIONS: Session[] = [
  { id: 'oc1', date: '2026-10-01', name: 'Ocean Beats', type: 'music' },
  { id: 'oc2', date: '2026-10-03', name: 'Stars & Moon', type: 'art' },
  { id: 'oc3', date: '2026-10-05', name: 'The Very Messy Dino', type: 'sensory' },
  { id: 'oc4', date: '2026-10-06', name: 'Little Print Makers', type: 'art' },
  { id: 'oc5', date: '2026-10-07', name: 'Tunnel Adventure', type: 'movement' },
  { id: 'oc6', date: '2026-10-08', name: 'Tick Tock Mouse', type: 'music' },
  { id: 'oc7', date: '2026-10-10', name: 'Rainbow Swirl', type: 'special' },
  { id: 'oc8', date: '2026-10-12', name: 'Digging Day', type: 'sensory' },
  { id: 'oc9', date: '2026-10-13', name: 'Brown Bear Beats', type: 'music' },
  { id: 'oc10', date: '2026-10-14', name: 'Fly High', type: 'movement' },
  { id: 'oc11', date: '2026-10-15', name: 'Butterfly Band', type: 'music' },
  { id: 'oc12', date: '2026-10-17', name: 'Navratri Special', type: 'special', big: true },
  { id: 'oc13', date: '2026-10-19', name: 'The Very Messy Dino', type: 'sensory' },
  { id: 'oc14', date: '2026-10-20', name: 'Little Print Makers', type: 'art' },
  { id: 'oc15', date: '2026-10-22', name: 'Tick Tock Mouse', type: 'music' },
  { id: 'oc16', date: '2026-10-24', name: 'Cupcake Dots', type: 'art' },
  { id: 'oc17', date: '2026-10-26', name: 'Taco Party Playdate', type: 'sensory' },
  { id: 'oc18', date: '2026-10-27', name: 'Digging Day', type: 'sensory' },
  { id: 'oc19', date: '2026-10-28', name: 'Brown Bear Beats', type: 'music' },
  { id: 'oc20', date: '2026-10-29', name: 'Fly High', type: 'movement' },
  { id: 'oc21', date: '2026-10-31', name: 'Halloween Special', type: 'special', big: true },
];

export const NOVEMBER_2026_SESSIONS: Session[] = [
  { id: 'nv1', date: '2026-11-02', name: 'Glow & Shadow', type: 'art' },
  { id: 'nv2', date: '2026-11-03', name: 'Warm & Cold Splash', type: 'sensory' },
  { id: 'nv3', date: '2026-11-04', name: 'Penguin Waddles', type: 'movement' },
  { id: 'nv4', date: '2026-11-05', name: 'Bugs & Bee Sounds', type: 'music' },
  { id: 'nv5', date: '2026-11-07', name: 'Cleaning Drive', type: 'sensory' },
  { id: 'nv7', date: '2026-11-11', name: 'Welcome to the Circus', type: 'movement' },
  { id: 'nv8', date: '2026-11-12', name: 'Messy Kitchen', type: 'sensory' },
  { id: 'nv9', date: '2026-11-14', name: "Children's Day Carnival", type: 'special', big: true },
  { id: 'nv10', date: '2026-11-16', name: 'Penguin Waddles', type: 'movement' },
  { id: 'nv11', date: '2026-11-17', name: 'Bugs & Bee Sounds', type: 'music' },
  { id: 'nv12', date: '2026-11-18', name: 'Grains Table', type: 'sensory' },
  { id: 'nv13', date: '2026-11-19', name: 'Muddy & Greeny', type: 'art' },
  { id: 'nv14', date: '2026-11-21', name: 'The Magic Show', type: 'music' },
  { id: 'nv15', date: '2026-11-23', name: 'Warm & Cold Splash', type: 'sensory' },
  { id: 'nv16', date: '2026-11-24', name: 'Welcome to the Circus', type: 'movement' },
  { id: 'nv17', date: '2026-11-25', name: 'Glow & Shadow', type: 'art' },
  { id: 'nv18', date: '2026-11-26', name: 'Brown Bear Beats', type: 'music' },
  { id: 'nv19', date: '2026-11-28', name: 'Muddy & Greeny', type: 'art' },
  { id: 'nv20', date: '2026-11-30', name: 'Penguin Waddles', type: 'movement' },
];

export const DECEMBER_2026_SESSIONS: Session[] = [
  { id: 'dc1', date: '2026-12-01', name: 'Paw Patrol', type: 'art' },
  { id: 'dc2', date: '2026-12-02', name: 'Cleaning Drive', type: 'sensory' },
  { id: 'dc3', date: '2026-12-03', name: 'Little Bird Songs', type: 'music' },
  { id: 'dc4', date: '2026-12-05', name: 'Little Wheels Rolling', type: 'movement' },
  { id: 'dc5', date: '2026-12-07', name: 'Stars & Moon', type: 'art' },
  { id: 'dc6', date: '2026-12-08', name: 'Taco Party Playdate', type: 'sensory' },
  { id: 'dc7', date: '2026-12-09', name: 'The Tiger Who Came to Tea', type: 'music' },
  { id: 'dc8', date: '2026-12-10', name: 'Follow the Tracks', type: 'movement' },
  { id: 'dc9', date: '2026-12-12', name: 'Dust & Swirl', type: 'art' },
  { id: 'dc10', date: '2026-12-14', name: 'Bubble Pop Up', type: 'sensory' },
  { id: 'dc11', date: '2026-12-15', name: 'Jungle Beats', type: 'music' },
  { id: 'dc12', date: '2026-12-16', name: 'Traffic Light Movers', type: 'movement' },
  { id: 'dc13', date: '2026-12-17', name: 'Frost & Shine', type: 'art' },
  { id: 'dc14', date: '2026-12-19', name: 'Messy Kitchen', type: 'sensory' },
  { id: 'dc15', date: '2026-12-21', name: 'Barnyard Beats', type: 'music' },
  { id: 'dc16', date: '2026-12-22', name: 'Fly High', type: 'movement' },
  { id: 'dc17', date: '2026-12-23', name: 'Nature Press', type: 'art' },
  { id: 'dc18', date: '2026-12-24', name: 'Christmas Session', type: 'special', big: true },
  { id: 'dc19', date: '2026-12-25', name: 'Christmas Session', type: 'special', big: true },
];

// ─────────────────────────────────────────────────────────────────────────
// Adding a month? Add its *_SESSIONS array, register it in BOTH maps below,
// and append it to BASELINE_MONTHS in sessions.integrity.test.ts.
// That test runs as a `prebuild` gate — if a month or its sessions ever go
// missing, the build fails and the bad version cannot deploy. Never delete a
// month here (past months stay for reference/history).
// ─────────────────────────────────────────────────────────────────────────
export const ALL_SESSIONS: Record<string, Session[]> = {
  'February 2026': FEBRUARY_2026_SESSIONS,
  'March 2026': MARCH_2026_SESSIONS,
  'April 2026': APRIL_2026_SESSIONS,
  'May 2026': MAY_2026_SESSIONS,
  'June 2026': JUNE_2026_SESSIONS,
  'July 2026': JULY_2026_SESSIONS,
  'August 2026': AUGUST_2026_SESSIONS,
  'September 2026': SEPTEMBER_2026_SESSIONS,
  'October 2026': OCTOBER_2026_SESSIONS,
  'November 2026': NOVEMBER_2026_SESSIONS,
  'December 2026': DECEMBER_2026_SESSIONS,
};

export const AVAILABLE_MONTHS = [
  'February 2026',
  'March 2026',
  'April 2026',
  'May 2026',
  'June 2026',
  'July 2026',
  'August 2026',
  'September 2026',
  'October 2026',
  'November 2026',
  'December 2026',
];

export interface SessionActivity {
  name: string;
  description: string;
  // Optional — some plans give only a description + goal.
  setup?: string[];
  whatToSay?: string[];
  goal?: string;
  // Optional safety note, shown as its own labelled block.
  safety?: string;
  // Optional differentiation, shown when present.
  ifNotReady?: string;
  ifReadyForMore?: string;
  // Optional zone grouping + station role (e.g. the Halloween carnival zones).
  // `zone` is a small label shown as a chip ("monster mess"); `primary` marks the
  // main station for a zone, `optional` marks an alternative / extra station.
  zone?: string;
  primary?: boolean;
  optional?: boolean;
  // Optional numbered how-to steps, shown as an ordered list.
  steps?: string[];
  // Optional printables / downloads, shown as download buttons.
  links?: { label: string; url: string }[];
  // Optional teacher / prep note, shown as its own block.
  note?: string;
  // Optional extra reference photos, shown as a small captioned gallery under the
  // main image (image file served from /session-images/<slug>/<src>).
  gallery?: { src: string; caption: string }[];
}

export interface SessionPlan {
  overview: string;
  // Optional session-level "big goals" line, shown under the overview.
  bigGoals?: string;
  // Optional — some plans jump straight to activities.
  freePlay?: {
    purpose: string;
    setup: string[];
    teacherModels: string;
    whatToSay: string[];
  };
  activities: SessionActivity[];
  materials: string[];
  // Optional multi-age variants (e.g. Navratri / Halloween). When present, the
  // plan page shows an age-band toggle; each band has its own overview /
  // activities / materials. For these plans the top-level overview/activities/
  // materials act as a fallback only (the toggle drives what is shown).
  ageBands?: AgeBand[];
}

export interface AgeBand {
  band: string;   // key, e.g. "1-3"
  label: string;  // shown on the toggle, e.g. "ages 1–3"
  overview: string;
  bigGoals?: string;
  activities: SessionActivity[];
  materials: string[];
}

export const SESSION_PLANS: Record<string, SessionPlan> = {
  "Children's Day Carnival": {
    overview: `Elmer Colour Carnival — a joyful Children's Day celebration of colour, kindness and a little happy mess. Families build a giant patchwork Elmer, watch colours meet and change, make an Elmer hat, and write a love card. Use the age toggle for the ages 1–3 and ages 3–5 versions. Come in your most colourful clothes, decorate the entrance with bunting, and set up a photo corner. No food, no dance.`,
    activities: [],
    materials: [],
    ageBands: [
      {
        band: "1-3", label: "ages 1–3",
        overview: `Elmer Colour Carnival · ages 1–3 (parent-paired, ~60 min). A colourful Children's Day celebration for parents and children. Timing: free play 10 min, story circle 6, activity 1 10, activity 2 9, activity 3 12, activity 4 8, closing photo and take-homes 5.`,
        bigGoals: `colour play · the Elmer story · make · little love`,
        activities: [
          {
            name: `Free Play: Colour Floor (10 min, as families arrive)`,
            description: `Invite families into messy, open colour play, where there is no right way to make a mark. Children dab and press with sponges, brushes and hands on one big shared sheet.`,
            setup: [`One giant sheet of paper taped to the floor`, `Shallow trays of red, yellow, blue and white washable paint`, `Big sponges, chunky brushes, and hands`, `Aprons on, and a hand-washing spot by the door`, `Nothing resets mid-session — swap the sheet when it is full`],
            whatToSay: [`Dab.`, `Squish.`, `Red.`, `Yellow.`, `Your turn.`],
            note: `Teacher models: dab a yellow sponge once, pause, then press a blue hand once and pause. Parents copy once, then pause and let the child explore.`,
            goal: `Spot colours through hands-on play, and try simple art tools.`,
          },
          {
            name: `Story Circle: Elmer, Told (6 min)`,
            description: `Hold up a patchwork elephant picture, and a grey elephant picture for the herd. If you hold Elmer by David McKee, show the cover and a few pictures — the colourful Elmer, the grey Elmer in the herd, and the colourful herd at the end. Tell the story in your own words (stage directions in brackets).`,
            note: `"This is Elmer. Elmer is an elephant. But Elmer is not a grey elephant. Elmer is a patchwork elephant! Yellow, orange, red, pink, purple, blue, green. Point to the colours with me. [Point to each colour and let children name or point.]\n\nAll the other elephants are grey. Big, grey elephants. Stomp, stomp, stomp. [Gently stomp feet on the floor.] They stomp along together.\n\nElmer is not grey. Elmer is every colour. And Elmer is the funniest elephant of all. He makes everyone laugh. Ha, ha, ha! [Laugh.]\n\nBut one day, Elmer feels a little bit sad. 'I wish I was grey like everyone else,' says Elmer. So Elmer finds some berries and rubs them all over. Rub, rub, rub. [Rub arms.] Now Elmer is grey! He walks back to the herd. Stomp, stomp, stomp. Nobody notices.\n\nBut something is wrong. It is very, very quiet. Nobody is laughing at all. Elmer can't keep it in any more. He takes a big breath and shouts, 'BOO!' [Shout; children jump.] The elephants jump! And then they laugh. Ha, ha, ha!\n\nThen it starts to rain. Pitter-patter. [Tap fingers on the floor.] The rain washes the grey away. Wash, wash, wash. And there's Elmer, every colour again!\n\nThe elephants cheer for Elmer, in all his colours. And every year, they have a special colour day, when all the elephants paint themselves bright. [Wave arms in the air.] And today is our special colour day too. Everyone is different. Everyone belongs. And every colour makes our carnival brighter."`,
            goal: `Meet the story of the carnival — everyone is different, everyone belongs.`,
          },
          {
            name: `Giant Elmer Mosaic (10 min, whole group)`,
            description: `Families build one big patchwork Elmer together. Part 1 (child): Pick squares and press them into the outline. Part 2 (parent and child): Choose a patch together, such as "let's make the ear pink", then step back and look at the whole Elmer.`,
            setup: [`A giant Elmer outline on sticky-side-up contact paper, taped down at the edges on the floor`, `Large tissue squares in every colour in big bowls — no glue needed, nothing resets`],
            whatToSay: [`Press.`, `Pink.`, `Patch.`, `Elmer.`],
            goal: `Spot colours through hands-on play, and create patterns.`,
            safety: `Keep the squares large and watch for mouthing.`,
            ifNotReady: `Press a handful of squares anywhere, with no choosing.`,
            ifReadyForMore: `Choose a colour by name when asked.`,
          },
          {
            name: `Elmer's Magic Colour Surprises (9 min)`,
            description: `Children watch what happens when colours meet. Part 1 (child): Push the colours together with flat hands. Part 2 (parent and child): Guess the new colour before squishing, then name it.`,
            setup: [`One sealed, double-bagged heavy-duty zip bag per child, pre-made by staff`, `Each holds two colours at opposite ends — washable paint thinned with clear aloe vera gel: yellow + blue (green), red + yellow (orange), red + blue (purple)`, `Tape all four edges to the table or a window`],
            whatToSay: [`Squish.`, `Push.`, `Meet.`, `Surprise!`, `New colour.`],
            goal: `Spot colours through hands-on play.`,
            safety: `Children never open the bags. Remove any bag that leaks.`,
            ifNotReady: `Pat the bag instead of pushing.`,
            ifReadyForMore: `Compare two bags and spot the different new colours.`,
          },
          {
            name: `Make Your Own Elmer Hat (12 min, take-home)`,
            description: `Children decorate a patchwork Elmer hat to wear. Part 1 (child): Glue squares on the headband to make patchwork. Part 2 (parent and child): Attach the ears and trunk together, wear the hat, and let the child lift the trunk and peek out.`,
            setup: [`Pre-cut card headband strips, large paper ears, and a trunk strip per child`, `Glue sticks and tissue or paper squares`, `Large stick-on foam eyes (3 cm or bigger), not small googly eyes`],
            whatToSay: [`Stick.`, `Ears.`, `Trunk.`, `Look at you!`, `Elmer!`],
            goal: `Try simple art tools.`,
            safety: `Staff staple the headband to fit at the end and cover the staples with tape. Write the child's name inside.`,
            ifNotReady: `Use a pre-glued headband and press on a few squares.`,
            ifReadyForMore: `Stick the ears and trunk on themselves.`,
          },
          {
            name: `Little Love Cards (8 min, take-home)`,
            description: `Children make a colourful card full of little love for someone special. Part 1 (child): Scribble on the front and stick hearts. Part 2 (parent and child): The parent writes a thank-you line inside, and the child chooses who to give it to. Closing (5 min): Everyone puts on their hats for a group photo in front of the mosaic. Hand over the hat and the card.`,
            setup: [`One pre-folded card per child, chunky crayons and large foam heart stickers`],
            whatToSay: [`Scribble.`, `Heart.`, `For you.`, `Thank you.`, `Love.`],
            goal: `Create lines, dots and patterns.`,
            ifNotReady: `Stickers only, with the parent scribbling alongside.`,
            ifReadyForMore: `Draw dots around the edge.`,
          },
        ],
        materials: [`Giant paper Elmer outline, large tissue squares (~5–6 cm), sticky-side-up contact paper, a large paper sheet for the floor`, `Red, yellow, blue and white washable paint, big sponges, chunky brushes, aprons`, `Heavy-duty zip bags, thinned washable paint, clear aloe vera gel`, `Card headband strips, pre-cut paper ears and trunks, large stick-on foam eyes, glue sticks`, `Pre-folded cards, chunky crayons, large foam heart stickers`, `A patchwork elephant picture and a grey elephant picture, or the Elmer picture book if you have a copy`, `Bunting for the entrance; a photo corner. Take-homes stay under ₹100`],
      },
      {
        band: "3-5", label: "ages 3–5",
        overview: `Elmer Colour Carnival · ages 3–5 (~60 min). The same celebration, with more for children to do on their own — grown-ups help when asked, and children lead. Timing: free play 8 min, story circle 7, activity 1 10, activity 2 10, activity 3 12, activity 4 8, closing photo and take-homes 5.`,
        bigGoals: `mix colours · the Elmer story · design · write`,
        activities: [
          {
            name: `Free Play: Colour Floor (8 min, as families arrive)`,
            description: `Invite families into open colour play, where children try ideas and mix colours as they like. Muffin tins are there as mixing pots for anyone who wants to make a new colour.`,
            setup: [`One giant sheet of paper taped to the floor`, `Shallow trays of red, yellow, blue and white washable paint`, `Rollers, sponge dabbers, chunky brushes, and hands`, `Muffin tins nearby as mixing pots`, `Aprons on, and a hand-washing spot by the door`],
            whatToSay: [`Dab.`, `Roll.`, `Mix.`, `What colour now?`, `Your turn.`],
            note: `Teacher models: dab yellow, dab blue beside it, and drag them together to make green. Pause and ask "what colour now?" Parents watch, then let the child explore.`,
            goal: `Mix and name colours, and use art tools with control.`,
          },
          {
            name: `Story Circle: Elmer, Read (7 min)`,
            description: `Read Elmer by David McKee aloud (~6 min). Pause on three pages to ask: "what colour is Elmer?", "why is it so quiet?" (before the "Boo"), and "what happens when it rains?" If you don't hold a copy, tell the story in your own words (~4 min, in the note).`,
            note: `"This is Elmer. Elmer is an elephant, but Elmer is not grey like the other elephants. Elmer is a patchwork elephant: yellow, orange, red, pink, purple, blue, green, black and white. [Ask: which colour can you see first?]\n\nAll the other elephants are grey. They walk along together. Stomp, stomp, stomp. Elmer is the happiest, funniest elephant in the herd. He loves to play jokes and make everyone laugh.\n\nBut one day, Elmer begins to wonder what it would be like to be grey. [Ask: have you ever wanted to be like someone else?] So he finds some berries and rubs them all over himself until he is grey from trunk to tail.\n\nNow Elmer looks just like the other elephants. He walks back to the herd. Nobody notices him. But something feels strange. It is very, very quiet. [Ask: why do you think it is so quiet?] Nobody is laughing at all.\n\nElmer cannot bear it. He takes a big breath and shouts, 'BOO!' The elephants jump in surprise. And then they laugh and laugh.\n\nThen rain begins to fall. [Ask: what do you think the rain does to the grey berries?] The rain washes the grey away, and there is Elmer, every colour again. The herd cheers. They decide to have a special colour day every year, when all the elephants paint themselves bright. [Ask: what colours would you paint yourself?]"`,
            goal: `Meet the story of the carnival — everyone is different, everyone belongs.`,
          },
          {
            name: `Giant Elmer Mosaic (10 min, whole group)`,
            description: `Families build one big patchwork Elmer together, with children making the choices. Part 1 (child): Choose colours, tear squares and fill a section. Part 2 (parent and child): Agree a pattern for one patch, such as red, blue, red, blue, and check it together. Adults help only when asked.`,
            setup: [`A giant Elmer outline on paper, taped to the floor or tables, with four families around each section`, `Bowls of tissue strips and squares (children tear their own; pre-cut squares there for anyone who needs them)`, `Glue sticks, or diluted white school glue with brushes — no food-based paste`, `Pattern cards showing simple colour patterns (red, blue, red, blue); the eye and trunk are outlined`],
            whatToSay: [`Tear.`, `Stick.`, `Pattern.`, `Red, blue, red, blue.`, `Which colour next?`],
            goal: `Make and copy a colour pattern, and use glue and tearing with control.`,
            ifNotReady: `Use pre-cut squares and stick them freely; the parent holds the paper steady.`,
            ifReadyForMore: `Make a three-colour pattern along a row.`,
          },
          {
            name: `Elmer's Magic Colour Surprises (10 min)`,
            description: `Children predict, then watch what happens when colours meet. Part 1 (child): Choose two colours, say what they think will happen, then squish and watch. Part 2 (parent and child): Name the new colour together and colour in the circle on the chart.`,
            setup: [`One clear, double-bagged heavy-duty zip bag per child`, `Small pots of two or three thinned-paint colours with small spoons`, `Children spoon two colours into opposite ends; an adult presses out the air, seals the bag and tapes all four edges to the table`, `A chart card with circles to colour in, per child`],
            whatToSay: [`Predict.`, `Squish.`, `Meet.`, `New colour.`, `What happened?`],
            goal: `Predict and test what happens when colours mix, and name the new colour.`,
            safety: `Children never open the bags. Remove any bag that leaks. Wash hands afterwards.`,
            ifNotReady: `Use a bag the staff have already filled.`,
            ifReadyForMore: `Add one spoon of white to a bag and notice the lighter colour.`,
          },
          {
            name: `Make Your Own Elmer Hat (12 min, take-home)`,
            description: `Children design and make an Elmer hat to wear. Part 1 (child): Tear or cut squares, decide the pattern on the band, cut out the ears and draw or stick the eye. Part 2 (parent and child): The parent helps fit and fix the headband; the child curls the trunk and attaches it. Wear the hat and peek out from behind the trunk.`,
            setup: [`Pre-cut card headband strips, paper with ear outlines, and a trunk strip per child`, `Tissue and paper to tear or cut, glue sticks, markers and large foam eyes`, `Child-safe round-tipped scissors, with an adult always near`],
            whatToSay: [`Tear.`, `Snip.`, `Stick.`, `My pattern.`, `Look at you!`],
            goal: `Use scissors, glue and markers with control, and make a pattern.`,
            safety: `Staff staple the headband to fit at the end and cover the staples with tape. Write the child's name inside.`,
            ifNotReady: `Use pre-cut ears and squares, and stick them freely.`,
            ifReadyForMore: `Cut out the ears from the outline alone, and repeat the colour pattern across the band.`,
          },
          {
            name: `Little Love Cards (8 min, take-home)`,
            description: `Children make a colourful card full of love for someone special. Part 1 (child): Draw the person the card is for, add a pattern border, and trace or copy a letter or word. Part 2 (parent and child): The child says "I love you because ___" and the parent writes it; the child reads it out loud before giving the card. Closing (5 min): Everyone puts on their hats for a group photo in front of the mosaic. Hand over the hat and the card.`,
            setup: [`One pre-folded card per child, crayons, paper hearts and foam heart stickers`, `A dotted "love" and "thank you" to trace on a few cards`],
            whatToSay: [`Draw.`, `Heart.`, `Who is it for?`, `I love you because.`, `Thank you.`],
            goal: `Draw lines, dots and patterns, and begin to mark-make and write.`,
            ifNotReady: `Stickers and scribbles, with the parent writing the message.`,
            ifReadyForMore: `Write the first letter of their own name on the card.`,
          },
        ],
        materials: [`Giant paper Elmer outline, tissue strips and squares (tear or cut to ~3–4 cm), glue sticks, diluted white school glue and paste brushes, pattern cards`, `A large paper sheet for the floor, red, yellow, blue and white washable paint, rollers, sponge dabbers, chunky brushes, muffin tins for mixing, aprons`, `Clear zip bags, small pots of thinned paint and aloe vera gel with small spoons, colour chart cards, crayons`, `Card headband strips, paper with ear outlines, trunk strips, child-safe round-tipped scissors, markers, glue sticks, large foam eyes`, `Pre-folded cards, crayons, paper hearts, foam heart stickers`, `The Elmer picture book if you have a copy`, `Bunting for the entrance; a photo corner. Take-homes stay under ₹100`],
      },
    ],
  },
  'Cleaning Drive': {
    overview: `A sensory playdate where little helpers wash, wipe, scrub and tidy. Children explore soapy water, squishy gloves, suds and spray, and sort natural things from rubbish.`,
    bigGoals: `soapy, squishy and spray textures · wash, wipe and scrub · sort nature from rubbish`,
    freePlay: {
      purpose: `To invite children in through warm soapy water, and let them choose what to wash, how, and for how long.`,
      setup: [
        `Two shallow tubs on a waterproof mat at child height — one with a little warm soapy water, one with clear water`,
        `A towel mat and a tray for clean things`,
        `Plastic animals, small trucks, cups, spoons and large plastic blocks — all too big to swallow and nothing breakable`,
        `Sponges, soft cloths, chunky scrub brushes and a small jug`,
        `Optional: smear a little washable paint on a few items so there is dirt to wash off`,
        `Keep the water shallow; an adult stays beside the tubs, with towels close`,
      ],
      teacherModels: `The teacher squeezes a sponge into the soapy tub, scrubs a plastic animal slowly, rinses it, and puts it on the towel. Then the teacher pauses — parents watch, copy once, then pause and let the child explore.`,
      whatToSay: [`Scrub.`, `Bubbles.`, `Rinse.`, `Dry.`, `Your turn.`],
    },
    activities: [
      {
        name: `Glove Hands (8 min)`,
        description: `Children paint on squishy water-filled gloves, then wash the "germs" away with soap. Part 1 (child): Paint on the glove with fingers or a brush, and squish the water-filled fingers to watch the paint move. Part 2 (parent and child): The parent sprinkles a pinch of glitter "germs" on the child's palms, kept away from faces, and they wash together with soap and warm water and watch the glitter go.`,
        setup: [
          `Before the session, staff fill thick non-latex gloves with water, double-glove them, knot and leak-check them`,
          `Lay one glove per child in a rimmed tray with a towel underneath`,
          `Offer washable paint in small pots with chunky brushes`,
          `Have a bowl of warm soapy water ready, and fine glitter for the "germs" (not pepper)`,
        ],
        whatToSay: [`Squish.`, `Paint.`, `Soap.`, `Rub, rub, rub.`, `Clean hands.`],
        goal: `Explore different textures.`,
        ifNotReady: `Skip the paint. Squish the plain glove, then wash hands together.`,
        ifReadyForMore: `Wash the paint off the glove with a soapy sponge before washing hands.`,
      },
      {
        name: `Clean the River (8 min)`,
        description: `Children fish paper and foil rubbish out of a dry blue-fabric river with strainers, tongs or hands. Part 1 (child): Pick out the rubbish and put it in the basket. Part 2 (parent and child): The parent asks "Does this belong in the river?" and they sort together — stones stay and paper goes.`,
        setup: [
          `Lay a winding strip of blue fabric on the floor and tape the edges`,
          `Place large smooth pebbles, large shells and leaves in it`,
          `Scatter scrunched paper and foil balls through it, each bigger than a golf ball with no sharp edges`,
          `Put one basket for rubbish and one for the tools beside it`,
        ],
        whatToSay: [`Rubbish.`, `Pick.`, `Basket.`, `Stones stay.`, `River.`],
        goal: `Notice differences in nature and rubbish.`,
        ifNotReady: `Hands only, with three or four big balls.`,
        ifReadyForMore: `Use tongs.`,
      },
      {
        name: `Mirror Shine (7 min)`,
        description: `Children cover an unbreakable mirror in suds, wipe it clear and watch their own face reappear. Part 1 (child): Spread suds with hands, then wipe in big circles and look for a face. Part 2 (parent and child): Take turns wiping a small clear window. The parent asks "Who's in the mirror?"`,
        setup: [
          `One acrylic mirror per child or pair, flat on a tray with a towel underneath and the edges taped smooth`,
          `Make light suds in a bowl and have soft cloths ready`,
          `Optional smell moment: two pots of soap, one unscented and one lightly lemon, to sniff before starting`,
        ],
        whatToSay: [`Suds.`, `Wipe.`, `Round and round.`, `Who's that?`, `Shiny.`],
        goal: `Explore different textures.`,
        ifNotReady: `The parent's hand guides the child's hand with the cloth.`,
        ifReadyForMore: `Draw a smile in the suds with one finger before wiping.`,
      },
      {
        name: `Chalk Wipe-Off (7 min)`,
        description: `Children scribble on a board with chalk, then spray and sponge it clean. Part 1 (child): Make big scribbles with chalk. Part 2 (parent and child): Spray together, with the child's hand on top of the parent's, then sponge it clean.`,
        setup: [
          `A low black board flat on a table or the floor, or a tray version`,
          `Low-dust chunky chalk and one easy-squeeze spray bottle, half-filled, per pair`,
          `Add a sponge and a towel`,
          `Children squeeze or the parent sprays, always pointing down at the board and away from faces; reset takes about 30 seconds — wipe the board dry`,
        ],
        whatToSay: [`Scribble.`, `Spray.`, `Sponge.`, `Gone!`, `Again.`],
        goal: `Explore different textures.`,
        ifNotReady: `Skip the bottle and wipe with a wet sponge.`,
        ifReadyForMore: `The child sprays a target circle drawn on the board.`,
      },
    ],
    materials: [
      `Two shallow tubs, a waterproof mat, towels, sponges, soft cloths, chunky scrub brushes and a small jug`,
      `Plastic animals, small trucks, plastic cups and spoons, large plastic blocks`,
      `Thick non-latex gloves, washable paint, chunky brushes, a white tray, mild soap and fine glitter`,
      `Blue fabric, large smooth pebbles, large shells, leaves, scrunched paper and foil balls, strainers, tongs and two baskets`,
      `An acrylic mirror, low-dust chalk, a black board and a small spray bottle`,
    ],
  },
  'The Magic Show': {
    overview: `A gentle magic show for little ones. Children squish magic playdough to find a hidden colour, listen to a told story about Mimi and her magic hat, decorate a wand, and sing along while waving it.`,
    bigGoals: `squish and reveal · a magic-hat story · decorate a wand · sing and act`,
    freePlay: {
      purpose: `To invite children in with a surprise to find, by squeezing and pulling white playdough until a hidden colour appears.`,
      setup: [
        `Wrap a large ball of coloured dough completely inside white dough — one per child plus spares in baskets, on a low table or mats`,
        `Open two or three balls first so the colour shows`,
        `Use soft, non-toxic dough, and wipe hands afterwards`,
        `Play The Magic Show Song softly so it is familiar before Activity 3`,
      ],
      teacherModels: `The teacher pulls one white ball apart slowly, pauses at the reveal and gasps "ooh". Parents copy once, then pause and let the child try.`,
      whatToSay: [`Squeeze.`, `Pull.`, `Open.`, `Surprise!`, `Your turn.`],
    },
    activities: [
      {
        name: `Mimi and the Magic Hat (8 min)`,
        description: `A told story with no book. Children tap the hat, say the magic word and see what comes out. Part 1 (child): Each child taps the hat, says "Abracadabra!" and pulls out one item. Part 2 (parent and child): The parent and child play peek-a-boo with the scarf, taking turns to hide behind it.`,
        setup: [
          `Hide the scarf, soft rabbit and bell in the hat or a lidded box — everything too big to swallow`,
          `Families sit in a semi-circle on mats`,
        ],
        note: `The story (about 3 minutes) — told, not read. Repeat each "Tap, tap, tap / Swish, swish, swish / Abracadabra!" exactly, so children know it by the second round (stage directions in brackets): "This is Mimi. Mimi is a magician. Today Mimi is doing a magic show, just for you. Mimi has a magic hat. Shall we look inside? [Tilt the hat away so the inside looks dark.] It looks empty. Nothing in there at all. But this is a magic hat, and Mimi knows how to make the magic come. First, Mimi taps the hat. Tap, tap, tap. [Children tap the floor or their knees.] Then Mimi waves her wand. Swish, swish, swish. [Everyone waves.] Then Mimi says the magic word. Abracadabra! [Everyone says it.] [Pause. Reach in slowly.] Something is coming out of the hat. It's soft. It's long. It's a scarf! A silky, silky scarf. Swish, swish, swish. [Float it over the children and let them reach.] 'More magic!' says Mimi. Tap, tap, tap. Swish, swish, swish. Abracadabra! Something is hopping in the hat. Hop, hop, hop. [Bounce the soft rabbit up out of the hat.] It's a bunny! Hello, bunny. Hop, hop, hop, all around the circle. [Hop it to a few children and back to Mimi.] 'More magic!' says Mimi. Tap, tap, tap. Swish, swish, swish. Abracadabra! Listen. What's that sound? [Ring the hidden bell softly before you show it.] Ting, ting, ting. It's a bell! A shiny, ringing bell. Ting-a-ling-a-ling. Quietly: ting. Now loudly: TING! [Let each child have one ring, with a parent holding the bell.] Now the hat is empty again. But Mimi has one last trick. Mimi picks up the silky scarf and hides behind it. Where is Mimi? [Pause.] Peek-a-boo! There's Mimi! Mimi bows. 'Thank you, thank you!' says Mimi. 'The show is over. But now it's your turn to do magic. Who would like to tap the hat?'"`,
        whatToSay: [`Tap.`, `Abracadabra!`, `Swish.`, `Ting.`, `Peek-a-boo!`],
        goal: `Make sounds and hear or see what happens, and copy everyday sounds.`,
        ifNotReady: `Watch from the parent's lap, with one item shown at a time.`,
        ifReadyForMore: `The child hides an item in the hat, then "magics" it out.`,
      },
      {
        name: `Decorate Your Magic Wand (10 min)`,
        description: `Children decorate their own wand with a foam star, stickers and ribbons. Part 1 (child): Choose and stick foam stickers along the wand. Part 2 (parent and child): The parent ties or tapes the ribbon on while the child holds the wand, then they test it by waving it and saying "Abracadabra!"`,
        setup: [
          `One chunky stick with rounded ends per child, with a large foam star already stuck on top by staff`,
          `Offer large foam stickers (not small gems) and ribbons cut to about 25 cm`,
          `Tear tape in advance and put each child's name on their stick`,
          `Optional: staff fix one large chunky bell to the ribbon so the wand rings`,
        ],
        whatToSay: [`Stick.`, `Star.`, `Ribbon.`, `Wave.`, `Magic wand!`],
        goal: `Make sounds and hear or see what happens — ribbons move, and the bell rings if fitted.`,
        ifNotReady: `Stick one sticker and the parent adds the rest.`,
        ifReadyForMore: `The child peels and sticks the foam stickers alone.`,
      },
      {
        name: `The Magic Show Song (6 min)`,
        description: `Children wave their own wand and sing along to a short, playful song about a magician. The song runs a little over a minute, so play it twice. The magic appears in counts of "1, 2, 3", revealing a rabbit, a dove, scarves, stars and a teddy, and ends with a laugh, a clap and a cheer. Part 1 (child): Wave, count and watch for the reveals. Part 2 (parent and child): The parent counts "1, 2, 3" with the child, then they wave together and cheer.`,
        setup: [
          `Families sit on mats with wands in hand and a speaker nearby`,
          `The teacher watches the video once beforehand`,
          `Props are optional: soft rabbit, white scarf for the dove, coloured scarves, foam star, teddy`,
        ],
        links: [{ label: `The Magic Show Song (video)`, url: `https://youtu.be/fJUugTP6buQ` }],
        whatToSay: [`Wave.`, `One, two, three.`, `Surprise!`, `Hooray!`, `Again.`],
        goal: `Sing and act familiar songs and rhymes, and see things appear.`,
        ifNotReady: `Sit on a lap and watch the teacher wave. The wand is optional.`,
        ifReadyForMore: `Hold up the matching prop on each reveal.`,
      },
      {
        name: `Abracadabra Sound Show (8 min)`,
        description: `Children sing the Magic Wand Song, then tap, wave and clap, and turn into a frog, a train, an elephant or a helicopter — with the sounds! Part 1 (child): Copy the tap, wave, clap and each change. Part 2 (parent and child): The parent waves a wand over the child — "Abracadabra, you're a frog!" — then the child waves the wand over the parent.`,
        setup: [
          `Open floor with soft mats around the edge, and space between children`,
          `The teacher does the actions along with the video, adding the sound for each change (ribbit, choo choo, a trumpet, whirr)`,
          `Pause the video if children want to keep going`,
        ],
        steps: [
          `Tap the wand three times.`,
          `Wave it in the air.`,
          `Clap three times.`,
          `Tap on your head, then your knee.`,
          `Turn into a frog (hop), a train (chugging arms), an elephant (swinging trunk arm), then a helicopter (spinning arms) — with the sounds!`,
        ],
        links: [{ label: `Magic Wand Song (video)`, url: `https://youtu.be/woY86zyTpCA` }],
        whatToSay: [`Abracadabra!`, `Ribbit.`, `Choo choo.`, `Whirr.`, `Freeze.`],
        goal: `Copy everyday sounds, and sing and act familiar songs and rhymes.`,
        ifNotReady: `Do only the frog, with the parent copying.`,
        ifReadyForMore: `The child chooses the next change and leads it.`,
      },
    ],
    materials: [
      `White and coloured non-toxic playdough`,
      `A big hat with a dark lining or a lidded box, a silky scarf, a soft toy rabbit and a chunky bell`,
      `Chunky wooden sticks with rounded ends, large foam stars, large foam stickers, ribbons cut to about 25 cm and pre-torn tape`,
      `A speaker and soft mats`,
      `Optional: large chunky bells for the wands, and props for the song (white scarf, coloured scarves, foam star, teddy)`,
    ],
  },
  "Navratri Special": {
    overview: "Navratri Playdate — flowers, colours, dress up and a big family garba. Use the age toggle for the ages 1–3 and ages 3–5 versions.",
    activities: [],
    materials: [],
    ageBands: [
      {
        band: "1-3", label: "ages 1–3",
        overview: "Navratri Playdate · ages 1–3 (parent-paired, 1 hour). Settle in with a flower urli, sing two garba songs, paint a photo frame, mix a coconut-jaggery snack, and dance garba together.",
        bigGoals: "decorate · eat · dance",
        activities: [
          {
            name: "Flower Urli Decoration (0–8 min)",
            description: "Urlis with water at a low table near the entrance. Baskets of whole flower heads beside them — one colour for this age. Children pick and drop flowers into the water as families arrive. No pattern pressure, just placing and watching.",
            setup: ["at centre · 2–3 shallow urlis, baskets", "to buy · fresh flowers (marigolds, roses)"],
            whatToSay: ["Flower.", "Drop.", "Float.", "More."],
            safety: "Shallow water (2–3 cm); towels underneath; wipe hands before moving on.",
          },
          {
            name: "Circle Time (8–15 min)",
            description: "Name tags, quick intro, housekeeping. Sing both songs with ribbons and shakers. Frame: \"Today we paint a photo frame, make a yummy snack, and dance garba together!\" (Song 1: \"Come here, my dear, Navratri aayi\" — to the tune of Come Here My Dear Krishna Kanhaiya. Song 2: \"Navratri aayi Navratri aayi\" — to the tune of Diwali Aayee.)",
            setup: ["at centre · speaker, bell, name tags", "to buy · ribbons (one per child), baby shakers"],
            whatToSay: ["Hello!", "Shake it!", "Navratri aayi!"],
          },
          {
            name: "Navratri Photo Frame (15–30 min)",
            description: "Each child gets a pre-made craft-stick diamond frame. Two steps: paint the sticks with a wide brush (one or two bright colours), then press on mirrors, bindi stickers, foam dots, and sequins. Set aside to dry. Educators write the child's name on the back.",
            setup: ["to buy · washable paint, wide brushes, flat-backed craft mirrors, bindi stickers, foam dots, sequins; craft sticks, coloured paper, yarn, small beads, strong glue (adult use)", "to be made · pre-make the diamond frames (sticks glued into a diamond, coloured paper behind, a bead string and yarn tassel) — one per child; children only paint and decorate on the day; make one finished sample to display", "at centre · drying rack, aprons"],
            whatToSay: ["Paint.", "Stick.", "Shiny!", "Press.", "Your frame."],
            goal: "Explore colour and simple decorating, and take home a keepsake",
            safety: "Washable paint, aprons on. All stickers and mirrors are large and flat-backed — supervise mouthing. Frames are pre-made by adults — no loose sticks for children.",
            ifNotReady: "Parent holds the frame steady; child presses stickers on.",
            ifReadyForMore: "Paint carefully, choose colour combinations, place mirrors in a pattern.",
          },
          {
            name: "Navratri Snack Bowl (30–40 min)",
            description: "Each child or pair gets a small bowl. Serving bowls of thick poha flakes, desiccated coconut, and powdered jaggery in the centre. Children scoop poha into their bowl, sprinkle coconut and jaggery on top, mix with hands or a spoon, and eat together. Add a tiny pinch of cardamom for the smell.",
            setup: ["to buy · thick poha flakes, desiccated coconut, powdered jaggery, cardamom powder, small bowls, spoons", "to be made · pre-portion poha, coconut and jaggery into serving bowls", "at centre · trays, bowls, sanitiser, tissues"],
            whatToSay: ["Scoop.", "Sprinkle.", "Mix.", "Yummy.", "More?"],
            safety: "Check allergies beforehand (coconut). Thick poha flakes are soft — no choke risk. Wash hands before and after. Seated while eating. Wipes ready.",
          },
          {
            name: "Family Garba Party (40–55 min)",
            description: "Everyone dressed in festive clothes. Ribbons and shakers handed out, garba playlist on, volume up. Educators lead simple moves — clap-clap, walk-walk, turn. Parents and children dance together. No dandiya sticks for this age — ribbons only. Let children come and go as they please. Keep the energy up — repeat songs, encourage everyone.",
            setup: ["to buy · ribbons (one per child), baby shakers", "at centre · speaker + garba playlist; festive clothes"],
            whatToSay: ["Dance!", "Clap.", "Turn.", "Everybody!", "Navratri!"],
            safety: "Clear the room of all craft materials, paint, and drying frames before starting. Ribbons not around necks. Shoes off.",
          },
          {
            name: "Goodbye (55–60 min)",
            description: "Thank-you, goodbye song, photos in festive clothes. Each child takes their painted photo frame (check it's dry — if not, an educator wraps it carefully). Takeaway: a painted and decorated Navratri photo frame.",
          },
        ],
        materials: ["to be bought · fresh flowers (marigolds, roses — mixed), 2–3 shallow urlis, baskets; craft sticks, coloured paper, yarn, small beads, strong glue (adult use); washable paint, wide brushes, flat-backed craft mirrors, bindi stickers, foam dots, sequins; thick poha flakes, desiccated coconut, powdered jaggery, cardamom powder, small bowls, spoons; ribbons (one per child), baby shakers; name tags, aprons, wipes", "to be made · pre-make the photo frames before the session (children only paint and decorate on the day); make one finished sample to display; set up urlis with water at the entrance; pre-portion poha, coconut and jaggery into serving bowls", "existing at centre · mats, cushions, trays, bowls, bins, speaker, bell, sanitiser, tissues, drying rack"],
      },
      {
        band: "3-5", label: "ages 3–5",
        overview: "Navratri Playdate · ages 3–5 (1 hour). Art, make, eat, dance. Make a rangoli with coloured powder, fold a dancing fan doll, top a chickpea sundal snack, decorate your own dandiya, then dress up and dance garba with them.",
        bigGoals: "art · make · eat · dance",
        activities: [
          {
            name: "Circle Time (0–8 min)",
            description: "Name tags, intros, housekeeping. Sing both songs — this age sings along and does the actions (clap high, clap low, turn). Frame: \"Today we make a rangoli, a dancing doll, eat sundal, and decorate our own dandiya — then we all dance garba together!\"",
            setup: ["at centre · speaker, bell, name tags; festive clothes"],
            whatToSay: ["Navratri aayi!", "Clap high, clap low.", "Turn!"],
          },
          {
            name: "Rangoli Powder Art (8–22 min)",
            description: "Each child gets a printed rangoli design sheet on a tray or newspaper. Squeeze glue along the printed lines — slowly, following the design. Then sprinkle coloured rangoli powder over the glue. Tap and tilt the sheet to dust off excess powder. The glued lines hold the colour — a proper rangoli to keep.",
            setup: ["to buy · squeeze glue bottles (one per child or pair), coloured rangoli powder (red, yellow, green, orange, pink)", "to be made · print rangoli design sheets (simple, clear lines — not too intricate for this age), one per child; dry-run the glue + powder before the session (the glue must squeeze a clean, visible line and the powder must stick and dust off cleanly)", "at centre · shallow trays or newspaper, aprons"],
            whatToSay: ["Squeeze along the line.", "Sprinkle.", "Tap it off.", "Look — your rangoli!"],
            goal: "Follow a line with a tool and make a rangoli to keep",
            safety: "Rangoli powder is non-toxic but can be dusty — do this in a well-ventilated area or outdoors if possible. Aprons on. Supervise squeezing — too much glue makes a mess, too little won't hold. Wash hands after.",
            ifNotReady: "Educator traces some glue lines, child sprinkles the powder.",
            ifReadyForMore: "Use multiple colours in different sections, fill some areas solid.",
          },
          {
            name: "Make Your Own Fan Doll (22–35 min)",
            description: "Each child gets pre-cut coloured paper strips. Accordion-fold the strips into a pleated fan (the skirt). Fan out into a half-circle. Glue a pre-cut card circle head on top. Add pipe-cleaner arms. Decorate with craft mirrors, bindi stickers, foam dots, and googly eyes. Draw a face.",
            setup: ["to buy · coloured paper strips, pre-cut card circle heads, pipe cleaners, flat-backed craft mirrors, bindi stickers, foam dots, googly eyes, glue sticks", "to be made · pre-cut the coloured paper strips for fan skirts; pre-fold one sample fan doll to display", "at centre · stapler (adult use), child-safe scissors"],
            whatToSay: ["Fold — back and forth.", "Fan it out.", "Stick her face on.", "Give her mirrors.", "She's dancing!"],
            goal: "Fold and assemble a figure, and make individual choices",
            safety: "Craft mirrors flat-backed (no sharp edges). Adult handles the stapler. Bindi stickers large size. Supervise googly eyes with persistent mouthers.",
            ifNotReady: "Educator pre-folds the skirt — child assembles and decorates only.",
            ifReadyForMore: "Fold their own skirt, choose colour combos, add a dupatta from a scrap of fabric.",
          },
          {
            name: "Navratri Snack Bowl (35–43 min)",
            description: "Each child gets a small bowl of pre-boiled seasoned chickpea sundal. Serving bowls of grated coconut, fresh coriander, and halved lemons in the centre. Children top their sundal — sprinkle coconut, add coriander, squeeze lemon. Mix and eat together.",
            setup: ["to buy · chickpeas, grated coconut, fresh coriander, lemons (halved), small bowls, spoons", "to be made · pre-boil and season the chickpea sundal (temper with mustard, curry leaves, salt — before the session, served room temperature); pre-portion the toppings into serving bowls", "at centre · trays, sanitiser, tissues"],
            whatToSay: ["Sprinkle coconut.", "Squeeze the lemon.", "Mix it up.", "How's your sundal?"],
            safety: "Check allergies beforehand. Lemon halves — an adult squeezes for younger 3s if needed. Wash hands before and after. Seated while eating. Wipes ready.",
          },
          {
            name: "Decorate, Dress Up & Dance! (43–57 min)",
            description: "Make dandiya (8 min): two dowels or cardboard tubes per child. Wrap with coloured tape, tie on ribbons, stick pom-poms and stickers. Dance (6 min): clear the room, everyone in festive clothes, playlist on. Educators lead basic dandiya choreography — tap sticks together, walk in a circle, turn, tap again. Parents and children dance together. Keep it joyful — the choreography is a guide, not a test. Close with a big \"Navratri aayi!\" and hands together.",
            setup: ["to buy · wooden dowels or thick cardboard tubes (two per child, ~30 cm), coloured tape, ribbon, pom-poms, stickers", "to be made · cut dowels to dandiya length (~30 cm); sand rough edges", "at centre · speaker + garba playlist; festive clothes"],
            whatToSay: ["Wrap it.", "Stick it.", "Ready to dance?", "Tap-tap!", "Walk.", "Turn.", "Louder!", "Everybody!"],
            safety: "Sand rough dowel edges beforehand — cardboard tubes are safer if in doubt. Dandiya with parents only at this age. Tap sticks together, not at faces. Clear all craft materials, rangoli powder, and food before dancing.",
            ifNotReady: "Educator wraps the base layer — child adds ribbon and stickers.",
            ifReadyForMore: "Wrap the full stick, create a colour pattern, match the pair.",
          },
          {
            name: "Goodbye (57–60 min)",
            description: "Thank-you, goodbye song, photos in festive clothes with dandiya. Each child takes home their dandiya pair, fan doll, and rangoli powder art. Takeaway: decorated dandiya sticks, a fan doll, and a rangoli powder-art sheet.",
          },
        ],
        materials: ["to be bought · printed rangoli design sheets (one per child), squeeze glue bottles, coloured rangoli powder (assorted), shallow trays or newspaper; coloured paper strips (fan skirts), pre-cut card circle heads, pipe cleaners, flat-backed mirrors, bindi stickers, foam dots, googly eyes, glue sticks; chickpeas, grated coconut, fresh coriander, lemons (halved), small bowls, spoons; wooden dowels or thick cardboard tubes (two per child, ~30 cm), coloured tape, ribbon, pom-poms, stickers; name tags, aprons, wipes", "to be made · print rangoli design sheets (simple, clear lines); pre-fold one sample fan doll; pre-cut coloured paper strips; cut dowels to length (~30 cm); pre-boil and season the chickpeas (before the session, served room temperature); pre-portion toppings into serving bowls; one finished sample of each activity on display", "existing at centre · mats, cushions, trays, bins, speaker, bell, sanitiser, tissues, drying rack, child-safe scissors, stapler (adult use)"],
      },
    ],
  },
  "Halloween Special": {
    overview: "Halloween Carnival Playdate — spooky, silly and full of surprises. Four themed zones (Monster Mess, Ghost Alley, Witch's Den, Pumpkin Patch) with hands-on stations, a photo booth and a costume parade to finish. Use the age toggle for the ages 1–3, 3–5 and 5–8 versions. Come dressed up!",
    activities: [],
    materials: [],
    ageBands: [
      {
        band: "1-3", label: "ages 1–3",
        overview: "Halloween Carnival · ages 1–3 (parent-paired, 1 hour). Monsters, ghosts and witches across four zones with 2–3 stations each. Families rotate freely after circle time; stations are self-paced, no-reset or quick-reset. A costume parade and photo booth to finish.",
        bigGoals: "sensory · games · movement",
        activities: [
          {
            name: "Entry & Settle (0–8 min)",
            description: "Spooky-fun music playing at the door. Check names, hand out name tags. Families take a photo at the Halloween photo booth. Children explore while others arrive. Self-guided entry activities (an instruction board at each): Pin the Black Cat — a large black-cat poster on the wall, a velcro tail to pin, a scarf for blindfolding. Mystery Box — a large cardboard box covered in paper with a hand-hole; inside: shredded paper, felt shreds, newspaper balls, dried leaves. Reach in and feel.",
            setup: ["at centre · scissors, tape, marker", "to buy · velcro dots, a scarf for blindfolding (or a dupatta from the centre)", "DIY · large pumpkin cutout + small orange pumpkin sticky notes (feedback board); black-cat poster + cardboard tail with velcro; large cardboard box covered in paper with a hand-hole, filled with shredded paper, felt shreds, newspaper balls, dried leaves; streamers + chart paper for the photo-booth backdrop"],
          },
          {
            name: "Circle Time (8–15 min)",
            description: "Welcome, intros, housekeeping. Songs: 1) a hello song of choice, 2) There's A Spider On The Floor — The Kiboomers, 3) Halloween Freeze Dance — The Kiboomers. Frame: \"We have four spooky zones today — monsters, ghosts, witches, and pumpkins! You can go to any zone you like. At the end we do our costume parade!\" Welcome script: \"Welcome to the Halloween Carnival! We have four zones — Monster Mess over here, Ghost Alley over there, Witch's Den here, and Pumpkin Patch there. After our songs, you can go to any zone in any order. Don't forget — costume parade at the end!\"",
            setup: ["at centre · speaker, projector, floor cushions"],
          },
          {
            name: "Monster Mess · Monster Roll & Paint",
            description: "Drop balls into a shallow tray of washable paint. Roll them around by tilting the tray. Lift the paper out to see the pattern. Replace the paper for the next child. (Zone music: This Is Halloween.)",
            setup: ["at centre · soft baby balls, plastic plates (as paint trays), aprons", "to buy · washable paint (if not in stock)", "DIY · large paper sheets (chart paper cut to tray size)"],
            whatToSay: ["Drop.", "Roll.", "Tilt.", "Look!"],
            safety: "Washable paint, aprons on.",
            ifNotReady: "Parent tilts, child watches the roll.",
            ifReadyForMore: "Try two colours, roll in different directions.",
          },
          {
            name: "Monster Mess · Feed the Monster",
            description: "Children throw scrunched newspaper balls through the monster's mouth. A bucket behind catches everything — tip back into the basket for the next child.",
            setup: ["at centre · marker, paint", "DIY · a large cardboard box painted with a monster face and a mouth hole; a bucket behind to catch items; scrunched newspaper balls"],
            whatToSay: ["Feed.", "Throw.", "In!", "More."],
            safety: "Mouth hole large enough that no child tries to climb through.",
          },
          {
            name: "Monster Mess · Monster Slime Squish",
            description: "Children squish, press and push the eyes around inside the sealed bag. Continuous — wipe the bag and hand to the next child.",
            setup: ["to buy · ziplock bags, cornflour, food colouring, googly eyes, strong tape", "to be made · cornflour + water + food colouring + googly eyes in ziplock bags; tape all four edges shut"],
            whatToSay: ["Squish.", "Push.", "Find the eyes."],
            safety: "⚠ Test every bag's seal before the session. If a bag leaks, remove it immediately.",
          },
          {
            name: "Ghost Alley · Ghost Cup Towers",
            description: "Draw ghost faces on white cups. Children stack, build towers, knock them down, stack again. Self-resetting — multiple children at once. (Zone music: The Pink Panther Theme.)",
            setup: ["to buy · white paper cups", "at centre · black marker"],
            whatToSay: ["Stack.", "Tall!", "Knock!", "Again."],
          },
          {
            name: "Ghost Alley · Sticky Spiderweb",
            description: "Stretch wide tape sticky-side-out across a hula hoop. Children throw soft balls and newspaper balls — they stick to the web. Peel off, throw again. Continuous.",
            setup: ["at centre · a small hula hoop, soft baby balls", "to buy · wide packing tape (if not in stock)", "DIY · scrunched newspaper balls"],
            whatToSay: ["Throw.", "Stuck!", "Peel.", "Again."],
          },
          {
            name: "Ghost Alley · Wrap the Mummy",
            description: "A cardboard mummy cutout with googly eyes, propped against a wall or on a table. Children wind white crepe streamers around it. Unwind for the next child or have several cutouts.",
            setup: ["to buy · white crepe streamers, googly eyes", "DIY · cardboard mummy cutouts with googly eyes glued on"],
            whatToSay: ["Wrap.", "Round and round.", "Mummy!"],
            safety: "Streamers not around children's necks. Demonstrate wrapping on the cutout only, not on people.",
          },
          {
            name: "Witch's Den · Witch Hat Ring Toss",
            description: "Children toss rings onto the witch hats. Pick up rings, next child goes. Continuous. (Zone music: Witches' Brew — Hap Palmer.)",
            setup: ["at centre · ring tossing rings (already in inventory)", "to buy · black chart paper (if not in stock)", "DIY · roll black chart paper into cone witch hats"],
            whatToSay: ["Toss.", "On the hat!", "Try again."],
          },
          {
            name: "Witch's Den · Pumpkin Patch Dig",
            description: "Children dig through shredded crepe paper to find hidden wooden blocks and ping-pong-ball ghosts. Drop finds into a sorting bowl. Toss everything back in and shake the tray — resets itself.",
            setup: ["at centre · wooden blocks, measuring cups/scoops, a tray, bowls, black marker", "to buy · orange and black crepe paper, ping-pong balls", "DIY · draw ghost faces on the ping-pong balls; shred crepe paper and fill the tray"],
            whatToSay: ["Dig.", "Find.", "What is it?", "More."],
          },
          {
            name: "Witch's Den · Build a Spider",
            description: "Each child gets a pipe-cleaner spider with eight legs and a yarn-ball body. A pattern card shows which coloured beads go on each leg. Children thread beads onto the legs to match the pattern. One spider per child — take home.",
            setup: ["to buy · pipe cleaners, large coloured beads", "DIY · wind yarn into small balls for spider bodies; hand-draw pattern cards on card"],
            whatToSay: ["Thread.", "Match.", "Next leg.", "Your spider."],
            safety: "Beads must be large — no choke risk for this age. Supervise mouthing. Fold sharp pipe-cleaner ends inward.",
          },
          {
            name: "Pumpkin Patch · Playdough Pumpkins",
            description: "Children squish, poke, roll and build orange pumpkin faces with googly eyes and pipe-cleaner stems. Continuous — multiple children at once.",
            setup: ["at centre · clay tools, cookie cutters, craft sticks", "to buy · googly eyes, green pipe cleaners (from the same bulk packs as the spider station)", "DIY · homemade playdough — 1 cup flour, ½ cup salt, 1 tbsp oil, orange food colouring, water"],
            whatToSay: ["Squish.", "Poke.", "Eyes.", "Pumpkin!"],
            safety: "Playdough non-toxic but supervise mouthing. Fold pipe-cleaner ends.",
          },
          {
            name: "Costume Parade (48–55 min)",
            description: "Gather everyone. Children walk a mini runway in their costumes. Educators announce fun titles — \"Cutie Witch,\" \"Captain Boo,\" \"Tiniest Monster.\" Every child gets a title. Photos along the runway. Keep it joyful — no competition, just celebration.",
          },
          {
            name: "Goodbye (55–60 min)",
            description: "Thank-you, quick goodbye. Families fill a pumpkin sticky note on the feedback board on the way out. Takeaway: a bead-match spider and a monster roll & paint sheet.",
          },
        ],
        materials: ["to buy · white paper cups, ziplock bags, cornflour, food colouring (orange, green), googly eyes (bulk), pipe cleaners (bulk), large coloured beads (bulk), orange and black crepe paper, ping-pong balls, white crepe streamers, wide packing tape (if not in stock), black chart paper (if not in stock), washable paint (if not in stock)", "already at centre · ring tossing rings, hula hoops, soft balls, paint brushes, plastic plates and bowls, cookie cutters, clay tools, craft sticks, measuring cups, scoops, wooden blocks, floor cushions, speaker, projector, marker, tape, scissors, aprons", "DIY · monster face box, mummy cutouts, photo-booth backdrop, feedback board, scrunched newspaper balls, mystery box, black-cat poster, yarn spider bodies, homemade orange playdough"],
      },
      {
        band: "3-5", label: "ages 3–5",
        overview: "Halloween Carnival · ages 3–5 (1 hour). Four themed zones — Monster Mess, Ghost Alley, Witch's Den and Pumpkin Patch. Each zone leads with its primary station (the craft to run), followed by 2–3 optional carnival stations you can set up if you have the space and hands. Free rotation after circle time; a costume parade to finish.",
        bigGoals: "craft · games · movement",
        activities: [
          {
            name: "Entry & Settle (0–8 min)",
            description: "Spooky-fun music playing at the door. Check names, hand out name tags. Families take a photo at the Halloween photo booth. Children explore while others arrive. Self-guided entry activities (an instruction board at each): Pin the Black Cat — a large black-cat poster on the wall, a velcro tail to pin, a scarf for blindfolding. Mystery Box — a large cardboard box covered in paper with a hand-hole; inside: shredded paper, felt shreds, newspaper balls, dried leaves. Reach in and feel.",
            setup: ["at centre · scissors, tape, marker", "to buy · velcro dots", "DIY · large pumpkin cutout + small orange pumpkin sticky notes (feedback board); black-cat poster + cardboard tail with velcro; large cardboard box covered in paper with a hand-hole, filled with shredded paper, felt shreds, newspaper balls, dried leaves; streamers + chart paper for the photo-booth backdrop"],
          },
          {
            name: "Circle Time (8–15 min)",
            description: "Welcome, intros, housekeeping. For this age: read a short spooky story (to be provided — cast on the projector where available). Frame the carnival: \"Four spooky zones — Monster Mess, Ghost Alley, Witch's Den and Pumpkin Patch. Go wherever you like, in any order! Costume parade at the end!\"",
            setup: ["at centre · speaker, projector, floor cushions"],
            whatToSay: ["Four spooky zones — go to any one!", "Try everything.", "Costume parade on the runway at the end!"],
          },
          {
            name: "Monster Bookmarks",
            zone: "monster mess",
            primary: true,
            description: "Silly monster bookmarks with ribbon tails and a funny reading quote (15–20 min). Children choose and arrange pre-cut shapes, decorate, add ribbon tails, then pick a reading-monster quote for the back.",
            setup: ["to buy · colourful ribbon strips (~15–20 cm, two per child), large googly eyes, stickers (optional)", "at centre · glue sticks, crayons / sketch pens / washable markers, cardstock or thick coloured paper", "DIY · pre-cut monster body shapes (circles, rectangles, ovals); pre-cut eyes, mouths, teeth, horns, arms, antennae; print the small monster quote strips"],
            steps: [
              "Pick your monster — choose one colourful pre-cut body.",
              "Give it a funny face — add eyes, horns, teeth and a mouth; try the pieces in different places.",
              "Decorate — add dots, stripes, spots and patterns with crayons or markers.",
              "Make it a bookmark — glue two ribbon strips to the back so they hang below the body as tails.",
              "Give it a voice — the teacher reads a few funny quotes; the child chooses one and the teacher sticks it to the back.",
              "Meet the reading monsters — show the bookmarks and give them funny names.",
            ],
            goal: "Fine-motor craft, creativity and a love of reading.",
            note: "Quote strips to print: \"I gobble books for breakfast!\" · \"Boo! I love books!\" · \"I am a reading monster!\" · \"Books are my favourite treats!\" · \"Too cute to spook!\" · \"Read me a monster story!\". Use thick paper and reinforce the ribbon tails at the back so the bookmark lasts. Avoid loose small parts for this age.",
          },
          {
            name: "Monster Mess — more carnival stations",
            zone: "monster mess",
            optional: true,
            description: "Optional roll-aim-build stations to add alongside the bookmarks. Zone music: This Is Halloween.",
            setup: ["at centre · soft baby balls, plastic plates (as paint trays), aprons, marker, tape", "to buy · washable paint (if not in stock), velcro dots", "DIY · chart-paper sheets cut to tray size; a cardboard monster-face box with a small mouth hole + a bucket behind + scrunched newspaper balls + a taped throw line; a velcro board + pre-cut felt/card features (eyes, mouths, horns, teeth) in all shapes"],
            steps: [
              "Monster Roll & Paint — drop soft balls into paint, roll by tilting the tray, then lift the paper to reveal the pattern. Layer two colours.",
              "Feed the Monster — throw scrunched newspaper balls into the monster box's mouth from behind the tape line.",
              "Build a Monster Face — design the silliest or scariest face on the velcro board, then peel off for the next child — instant reset.",
            ],
            safety: "Washable paint, aprons on. Mouth hole large enough that no child tries to climb through. Velcro features palm-size or larger — no tiny loose parts.",
          },
          {
            name: "Ghost Alley — carnival challenge (printable game)",
            zone: "ghost alley",
            primary: true,
            description: "A ready-to-run four-alley mini-game with a dice station and collectible ghost points. Roll a dice to pick an alley, beat the challenge, earn a ghost point. Collect 5 points to be crowned champion. Everything you need to print is linked below.",
            links: [
              { label: "ghost alley board (A4 pdf)", url: "/halloween-printables/ghost-alley-board.pdf" },
              { label: "full ghost alley kit — board, signs, tokens & collector cards (pdf)", url: "/halloween-printables/ghost-alley-kit.pdf" },
            ],
            setup: [
              "to print · the board, station signs, ghost-point tokens and collector cards (from the kit linked above)",
              "to buy · 6 white paper cups, a soft ball, white balloons, large plastic spoons, pretend spiders",
              "DIY · ghost faces on the cups; black coffin cards + folded supports; floor tape + start/finish signs; a timer",
              "Dice mapping — 1 Knockdown · 2 Balloon Keep-Up · 3 Spider Spoon Race · 4 Coffin Tower · 5 player's choice · 6 teacher's choice.",
            ],
            steps: [
              "Ghost Knockdown — roll a soft ball to knock down six ghost cups from 1 m; knock at least 2 for a point.",
              "Ghost Balloon Keep-Up — tap a ghost balloon and keep it off the ground for 10 seconds for a point.",
              "Spider Spoon Race — carry a pretend spider on a spoon along a straight 3 m line; drops are okay, just pick it up.",
              "Coffin Tower — stack 3 black coffin cards into a freestanding tower for a point.",
              "Ghost Points — hand a ghost token after each challenge; collect 5 on the card to be crowned champion.",
            ],
            gallery: [
              { src: "/session-images/halloween-special/ghost-balloon.jpg", caption: "ghost balloon keep-up 🎈" },
              { src: "/session-images/halloween-special/spider-spoon.jpg", caption: "spider spoon race 🕷️" },
              { src: "/session-images/halloween-special/coffin-tower.jpg", caption: "coffin tower ⚰️" },
              { src: "/session-images/halloween-special/ghost-tokens.jpg", caption: "ghost points 👻" },
            ],
            note: "Let the dice decide each child's path — it keeps the surprise and reduces queues (if an alley is busy, roll again). Cooperative for this age — no disqualifying timers.",
          },
          {
            name: "Mummy Wrap",
            zone: "ghost alley",
            primary: true,
            description: "A gentle, giggly toilet-paper mummy wrap — cooperative, no timer pressure.",
            setup: ["to buy · soft toilet-paper rolls or white crepe-paper streamers"],
            steps: [
              "In small teams, gently wrap one child as a mummy.",
              "Cover the body but leave the face open.",
              "Cheer when the mummy is wrapped — everyone's a winner!",
            ],
            goal: "Teamwork, coordination and lots of giggles.",
            safety: "Streamers never around necks; wrap the body only.",
          },
          {
            name: "Ghost Alley — more carnival stations",
            zone: "ghost alley",
            optional: true,
            description: "Optional bowl-and-build stations. Zone music: The Pink Panther Theme.",
            setup: ["at centre · soft baby balls, black marker, tape, a small hula hoop", "to buy · white paper cups, wide packing tape (if not in stock), white crepe streamers, googly eyes", "DIY · scrunched newspaper balls; a taped throw line; cardboard mummy cutouts with googly eyes"],
            steps: [
              "Ghost Bowling — arrange ghost cups in a triangle, roll a ball to knock them down, count, set them up again.",
              "Sticky Spiderweb — throw newspaper balls at a tape web on a hula hoop and count how many stick.",
              "Wrap the Mummy — wind streamers around a cardboard mummy cutout; unwind for the next child.",
            ],
            safety: "Streamers never around necks; demonstrate on the cutout only.",
          },
          {
            name: "Witch's Den — Witch's Wild Hair",
            zone: "witch's den",
            primary: true,
            description: "A witchy corner — give a witch a wild yarn hairstyle, then name her and invent a spell.",
            setup: ["to buy · thick yarn in different colours; star, moon and Halloween stickers", "at centre · glue sticks, crayons and markers, A4 cardstock", "DIY · pre-cut witch hats and face shapes (one per child)"],
            steps: [
              "Choose a pre-cut witch face and hat.",
              "Pick yarn for the hairstyle — long, short, curly or colourful.",
              "Glue the yarn onto the cardstock and arrange the face and hat.",
              "Decorate the hat with stars, moons and patterns.",
              "Draw eyes, a nose and a funny expression.",
              "Give your witch a name and invent a magical spell.",
            ],
            goal: "Imagination and storytelling.",
          },
          {
            name: "Witch's Den — The Apprentice Wizards' Magic Potion",
            zone: "witch's den",
            primary: true,
            description: "A print-&-play Halloween counting game — brew a bubbling potion by counting out the right number of spooky ingredients (spider web, eyeball, maggot, pumpkin, bone). For this age, play Level 1 (numbers 1–6).",
            links: [
              { label: "the apprentice wizards' magic potion — print & play (pdf)", url: "/halloween-printables/magic-potion-game.pdf" },
            ],
            setup: ["to print · one potion mat per child, the recipe cards for your level, and the ingredient-token sheets (print several copies; laminate for repeat play)", "to buy · a dice"],
            steps: [
              "Give each wizard a potion mat and spread the ingredient tokens in a tray everyone can reach.",
              "Draw a recipe card — each one lists ingredients with a number shown on dice.",
              "Read the dice, count the dots, and add that many of each ingredient to your potion.",
              "Check your brew — count again and match it to the card. Your potion is ready!",
              "Tip the ingredients back and draw a new recipe to play again.",
            ],
            goal: "Counting collections, one-to-one matching, and reading dice.",
            note: "Play together (2 players): one child is the witch and reads the ingredients aloud; the other adds them to the potion, then they check the brew together against the card.",
          },
          {
            name: "Witch's Den — more carnival stations",
            zone: "witch's den",
            optional: true,
            description: "Optional toss-snip-thread stations. Zone music: Witches' Brew (Hap Palmer).",
            setup: ["at centre · ring-toss rings (in inventory), child-safe scissors", "to buy · black chart paper (if not in stock), pipe cleaners, large coloured beads", "DIY · cone witch hats rolled from black chart paper; paper witch faces with long paper-strip hair; yarn-ball spider bodies + hand-drawn pattern cards"],
            steps: [
              "Witch Hat Ring Toss — toss rings onto cone witch hats placed a little apart.",
              "Witch Haircut — cut and style a paper witch's long paper-strip hair with child-safe scissors (own sheet each).",
              "Build a Spider — thread beads onto eight pipe-cleaner legs following a pattern card, then attach a yarn-ball body (take home).",
            ],
            safety: "Child-safe, rounded-tip scissors. Beads large for this age; fold pipe-cleaner ends.",
          },
          {
            name: "Pumpkin Patch — My Little Pumpkin Friend (clay)",
            zone: "pumpkin patch",
            primary: true,
            description: "A little air-dry clay pumpkin friend to sculpt and take home.",
            setup: ["to buy · orange air-dry clay (pre-coloured), green air-dry clay for stems", "at centre · blunt clay modelling tools, craft sticks, paper plates or trays"],
            steps: [
              "Roll a ball of orange clay and flatten the bottom.",
              "Press curved lines around the ball to make pumpkin ridges.",
              "Add a small green stem on top.",
              "Use the tools to make eyes, a nose and a funny mouth.",
              "Give your pumpkin a name and leave it to dry.",
            ],
            goal: "Sculpting, fine-motor control and pride in a take-home make.",
          },
          {
            name: "Costume Parade (48–55 min)",
            description: "Children walk a mini runway in their costumes. Educators announce fun titles — \"Cutie Witch,\" \"Captain Boo,\" \"Tiniest Monster.\" Every child gets a title. Photos along the runway. Joyful, no competition.",
          },
          {
            name: "Goodbye (55–60 min)",
            description: "Thank-you, quick goodbye, a pumpkin sticky note on the feedback board. Takeaways: a monster bookmark, a witch with wild hair and a little clay pumpkin friend.",
          },
        ],
        materials: [
          "come in costume!",
          "entry & settle · scissors, tape, marker, velcro dots; DIY — a pumpkin feedback board + sticky-notes, a black-cat poster + velcro tail, a textured mystery box, a photo-booth backdrop",
          "circle time · speaker, projector, floor cushions",
          "monster bookmarks (primary) · ribbon strips (two per child), large googly eyes, glue sticks, crayons/markers, cardstock, printed quote strips; DIY — pre-cut monster bodies + features",
          "monster optional · soft balls, plastic-plate paint trays, aprons, washable paint, chart paper, a velcro board + pre-cut features, a monster-face box + newspaper balls",
          "ghost alley game (primary) · printed board + signs + tokens + collector cards (kit), 6 ghost-face cups, a soft ball, white balloons + a timer, plastic spoons + pretend spiders, black coffin cards, floor tape",
          "mummy wrap (primary) · soft toilet-paper rolls or crepe streamers",
          "ghost optional · white paper cups, soft balls, a hula hoop + packing tape, newspaper balls, cardboard mummy cutouts + crepe streamers + googly eyes",
          "witch's wild hair (primary) · pre-cut witch hats & faces, coloured yarn, glue sticks, crayons/markers, stickers, cardstock",
          "magic potion game (primary) · printed potion mats + recipe cards + ingredient tokens (laminated), a dice",
          "witch optional · ring-toss rings, black chart paper (witch hats), child-safe scissors, paper witch faces with paper-strip hair, pipe cleaners + beads + yarn",
          "clay pumpkins (primary) · orange & green air-dry clay, blunt clay tools, craft sticks, trays",
          "costume parade · a runway + a camera · goodbye · pumpkin sticky-notes",
          "printables · the ghost alley board & kit (ghost alley station) and the magic potion counting game (witch's den station) — download links in the app",
        ],
      },
      {
        band: "5-8", label: "ages 5–8",
        overview: "Halloween Carnival · ages 5–8 (1 hour). A proper carnival across four themed zones — Monster Mess, Ghost Alley, Witch's Den and Pumpkin Patch. Each zone leads with its primary station (the craft or game to run), followed by 2–3 optional carnival stations with scoring and leaderboards. Free rotation; a costume parade to finish. Come dressed up!",
        bigGoals: "craft · games · challenge",
        activities: [
          {
            name: "Entry & Settle (0–8 min)",
            description: "Spooky-fun music playing at the door. Check names, hand out name tags. Families take a photo at the Halloween photo booth. Children explore while others arrive. Self-guided entry activities (an instruction board at each): Pin the Black Cat — a large black-cat poster on the wall, a velcro tail to pin, a scarf for blindfolding. Mystery Box — a large cardboard box covered in paper with a hand-hole; inside: shredded paper, felt shreds, newspaper balls, dried leaves. Reach in and feel.",
            setup: ["at centre · scissors, tape, marker", "to buy · velcro dots", "DIY · large pumpkin cutout + small orange pumpkin sticky notes (feedback board); black-cat poster + cardboard tail with velcro; large cardboard box covered in paper with a hand-hole, filled with shredded paper, felt shreds, newspaper balls, dried leaves; streamers + chart paper for the photo-booth backdrop"],
          },
          {
            name: "Circle Time (8–15 min)",
            description: "Welcome, intros, housekeeping. For this age: read a spooky story (cast on the projector). Frame: \"Four zones — Monster Mess, Ghost Alley, Witch's Den and Pumpkin Patch. Visit them in any order. Some stations have scoreboards — see if you can get your name to the top. Costume parade at the end — and if you build a costume piece in Monster Mess, you can wear it on the runway!\"",
            setup: ["at centre · speaker, projector, floor cushions"],
            whatToSay: ["Four zones — go in any order.", "Some stations have leaderboards — try to top them.", "Costume parade at the end!"],
          },
          {
            name: "Monster Bookmarks",
            zone: "monster mess",
            primary: true,
            description: "Design-your-own monster bookmarks with ribbon tails and an invented reading quote (20–30 min). Children draw, cut and build their own monster, then write its quote.",
            setup: ["to buy · colourful ribbons (~15–20 cm, two per child), googly eyes; optional — stickers, pom-poms, washi tape", "at centre · coloured cardstock & craft paper, child-safe scissors, pencils & erasers, glue sticks, sketch pens/crayons/markers", "DIY · small paper strips for writing monster quotes"],
            steps: [
              "Imagine your monster — decide how many eyes, horns, teeth, arms and wings it has.",
              "Draw the pieces — sketch a monster body and its features on coloured paper.",
              "Cut it out — carefully cut the body, eyes, horns, teeth, arms and details.",
              "Assemble & decorate — arrange, glue together and add patterns, spots and stripes.",
              "Attach the ribbons — glue two ribbon strips to the back so they hang below the body.",
              "Give it a reading personality — choose a quote or invent one, write it on a strip and attach it.",
              "Monster introductions — introduce the monster, share its name and read its quote.",
            ],
            goal: "Design thinking, fine-motor craft and a love of reading.",
            note: "Quote ideas: \"I came for the boos, stayed for the books!\" · \"Brains before bites — read first!\" · \"Reading makes me monstrously smart!\" · \"I like big books and I cannot lie!\" · \"Beware! This monster is booked!\". Key difference from 3–5: this age designs, draws, cuts and invents their own quotes.",
          },
          {
            name: "Monster Mess — more carnival stations",
            zone: "monster mess",
            optional: true,
            description: "Optional spray-build-wear stations. Zone music: This Is Halloween.",
            setup: ["at centre · spray bottles, scissors, tape, aprons", "to buy · liquid glitter, washable paint (if not in stock), velcro dots, elastic, coloured tape (if not in stock)", "DIY · large monster outlines on chart paper; spray bottles of diluted coloured water + tissue paper pieces; a velcro board + a bigger, weirder set of pre-cut features; card + pipe cleaners + an adult-operated stapler + sample costume pieces"],
            steps: [
              "Spray & Sparkle Monsters — stick tissue over a monster outline, spray with coloured water so it bleeds and blends, add liquid glitter.",
              "Build a Monster Face — the velcro board with a bigger, weirder feature set: build the scariest, then the silliest.",
              "Make a Monster Costume Piece — design one wearable thing (claws, a horn headband, a tail) to wear in the parade.",
            ],
            safety: "Coloured water + liquid glitter, non-toxic; aprons on. Stapler: adults only. Elastic on a headband or wrist only — never tight around the neck.",
          },
          {
            name: "Ghost Alley — carnival challenge (printable game)",
            zone: "ghost alley",
            primary: true,
            description: "A ready-to-run four-alley mini-game with a dice station and collectible ghost points, with scoring for this age. Roll a dice to pick an alley, beat the challenge, earn ghost points. Collect 8 to be crowned champion. Everything you need to print is linked below.",
            links: [
              { label: "ghost alley board (A4 pdf)", url: "/halloween-printables/ghost-alley-board.pdf" },
              { label: "full ghost alley kit — board, signs, tokens & collector cards (pdf)", url: "/halloween-printables/ghost-alley-kit.pdf" },
            ],
            setup: [
              "to print · the board, station signs, ghost-point tokens and collector cards (from the kit linked above)",
              "to buy · 6 white paper cups, a soft ball, white balloons, large plastic spoons, pretend spiders",
              "DIY · ghost faces on the cups; black coffin cards + folded supports; floor tape + start/finish signs; a timer",
              "Dice mapping — 1 Knockdown · 2 Balloon Keep-Up · 3 Spider Spoon Race · 4 Coffin Tower · 5 player's choice · 6 teacher's choice.",
            ],
            steps: [
              "Ghost Knockdown — roll a soft ball from 2 m: 3–4 cups = 1 point, 5–6 = 2.",
              "Ghost Balloon Keep-Up — keep a ghost balloon up: 20 seconds = 1 point, 30 seconds = 2.",
              "Spider Spoon Race — carry a spider on a spoon over 5 m with two turns: finish = 1 point, no drops = 2.",
              "Coffin Tower — build with coffin cards: 2 levels = 1 point, 3 levels = 2.",
              "Ghost Points — collect tokens on the card; reach 8 to be crowned champion.",
            ],
            gallery: [
              { src: "/session-images/halloween-special/ghost-balloon.jpg", caption: "ghost balloon keep-up 🎈" },
              { src: "/session-images/halloween-special/spider-spoon.jpg", caption: "spider spoon race 🕷️" },
              { src: "/session-images/halloween-special/coffin-tower.jpg", caption: "coffin tower ⚰️" },
              { src: "/session-images/halloween-special/ghost-tokens.jpg", caption: "ghost points 👻" },
            ],
            note: "Let the dice decide each child's path — it keeps the surprise and reduces queues (if an alley is busy, roll again). Add bonus points and a leaderboard for this age.",
          },
          {
            name: "Mummy Wrap",
            zone: "ghost alley",
            primary: true,
            description: "A timed toilet-paper mummy-wrap race in teams.",
            setup: ["to buy · toilet-paper rolls", "at centre · a 2-minute timer"],
            steps: [
              "Split into teams and choose a mummy.",
              "On GO! wrap your mummy completely before time runs out.",
              "Wrap the head but leave an opening for the face.",
              "The team with the best-wrapped mummy in 2 minutes wins.",
            ],
            goal: "Teamwork, coordination and lots of giggles.",
            note: "Make it harder: drop the timer and require careful wrapping — if the paper tears, unwrap and start again with the same roll. Or blindfold the wrappers and set a 5-minute timer.",
            safety: "Streamers never around necks; wrap the body only.",
          },
          {
            name: "Ghost Alley — more carnival stations",
            zone: "ghost alley",
            optional: true,
            description: "Optional scored stations with a leaderboard. Zone music: The Pink Panther Theme.",
            setup: ["at centre · soft baby balls, black marker, tape", "to buy · white paper cups, a 60-second sand timer, white crepe streamers, googly eyes", "DIY · a whiteboard/paper leaderboard; a large life-size cardboard mummy mounted securely on the wall"],
            steps: [
              "Ghost Bowling — more cups, wider triangle, further line; write your name and knockdown count on the scorecard.",
              "Ghost Tower Challenge — build the tallest ghost-cup tower before a 60-second timer, then log your height on the leaderboard.",
              "Life-Size Mummy Wrap — wrap a life-size mummy head to toe with crepe streamers.",
            ],
            safety: "Streamers never around necks; mummy mounted securely so it can't fall.",
          },
          {
            name: "Witch's Den — Halloween Board Game",
            zone: "witch's den",
            primary: true,
            description: "A printed-and-laminated Halloween board game — roll, move and do what the square says.",
            setup: ["to buy · a dice and player counters per group", "DIY · print and laminate the Halloween board game (reusable)"],
            steps: [
              "Each child picks a counter and places it at START.",
              "Take turns rolling the dice and moving along the board.",
              "Do what the square you land on says.",
              "Complete Halloween questions or challenges — name spooky creatures, make witch sounds, describe a costume.",
              "Follow special squares — move forward, go back or miss a turn.",
              "The first player to reach FINISH wins.",
            ],
            goal: "Turn-taking, following rules and spooky thinking.",
          },
          {
            name: "Witch's Den — The Apprentice Wizards' Magic Potion",
            zone: "witch's den",
            primary: true,
            description: "A print-&-play Halloween counting game — brew a bubbling potion by counting out the right number of spooky ingredients (spider web, eyeball, maggot, pumpkin, bone). For this age, play Level 2 (adds bones, counting to 10).",
            links: [
              { label: "the apprentice wizards' magic potion — print & play (pdf)", url: "/halloween-printables/magic-potion-game.pdf" },
            ],
            setup: ["to print · one potion mat per child, the Level 2 recipe cards, and the ingredient-token sheets (print several copies; laminate for repeat play)", "to buy · two dice (for numbers to 10)"],
            steps: [
              "Give each wizard a potion mat and spread the ingredient tokens in a tray everyone can reach.",
              "Draw a recipe card — each one lists ingredients with a number shown on dice.",
              "Read the two dice, count all the dots, and add that many of each ingredient to your potion.",
              "Check your brew — count again and match it to the card. Your potion is ready!",
              "Tip the ingredients back and draw a new recipe to play again.",
            ],
            goal: "Counting collections to 10, one-to-one matching, and reading dice & number words.",
            note: "Play together (2 players): one child is the witch and reads the ingredients aloud; the other adds them to the potion, then they check the brew together against the card.",
          },
          {
            name: "Witch's Den — more carnival stations",
            zone: "witch's den",
            optional: true,
            description: "Optional toss-layer-snip stations. Zone music: Witches' Brew (Hap Palmer).",
            setup: ["at centre · ring-toss rings (in inventory), funnels (three sizes), measuring spoons, child-safe scissors", "to buy · black chart paper (if not in stock), small bottles/jars with caps, coloured rice, coloured sand, glitter powder", "DIY · cone witch hats at three distances + a scorecard; hand-written recipe cards + pre-filled labelled ingredient containers; paper witch faces with long paper-strip hair"],
            steps: [
              "Witch Hat Ring Toss — smallest rings, furthest distances; closest hat = 1, middle = 3, farthest = 5.",
              "Mystery Potion Bottle — follow a recipe card to layer dry ingredients into a bottle with funnels and spoons, then cap it (take home).",
              "Witch Haircut — full creative control: cut, curl the strips around a pencil, layer and fringe, as wild as they like.",
            ],
            safety: "All potion ingredients dry, non-toxic and non-edible; funnels keep it tidy. Child-safe, rounded-tip scissors.",
          },
          {
            name: "Pumpkin Patch — Make Your Own Clay Pumpkin",
            zone: "pumpkin patch",
            primary: true,
            description: "Sculpt a detailed 3D pumpkin from white air-dry clay — body, sections, stem, curly vine and leaf — then paint it once dry (25–30 min sculpting; paint after drying).",
            setup: ["to buy · white air-dry clay, orange & green washable craft paint", "at centre · clay modelling tools or craft sticks, water for smoothing, paintbrushes, paper plates or trays for drying"],
            steps: [
              "Make the body — roll a large piece of white clay into a smooth ball.",
              "Shape it — gently flatten the top and bottom into a short, rounded pumpkin.",
              "Create the sections — press a deep vertical line around the centre with a clay tool.",
              "Add ridges — make evenly spaced curved grooves to form 5–8 sections.",
              "Smooth it — smooth with fingers and a little water, keeping the grooves visible.",
              "Make the stem — roll a small piece of clay into a short cone.",
              "Attach the stem — press it onto the top and smooth the join.",
              "Make a curly vine — roll a thin strip and curl one end into a spiral.",
              "Attach the vine — press it into place beside the stem.",
              "Make a leaf — flatten a small piece and shape it into a leaf.",
              "Add leaf veins — draw veins with a tool, then attach the leaf beside the stem.",
              "Dry & paint — dry completely per the clay instructions, then paint the pumpkin orange and the stem, vine and leaf green.",
            ],
            goal: "Sculpting, fine-motor control and pride in a take-home make.",
            note: "Teacher prep: pre-portion the clay and keep a finished pumpkin as a reference; demonstrate grooves, attaching pieces and the curly vine. Extra challenge: vary the groove depth, add textured leaves, or mix shades when painting.",
          },
          {
            name: "Costume Parade (48–55 min)",
            description: "Children walk a mini runway in their costumes — children wearing a costume piece they made in Monster Mess get a special shout-out. Educators announce fun titles — \"Cutie Witch,\" \"Captain Boo,\" \"Scariest Monster.\" Every child gets a title. Photos along the runway.",
          },
          {
            name: "Goodbye (55–60 min)",
            description: "Thank-you, quick goodbye, a pumpkin sticky note on the feedback board. Takeaways: a monster bookmark, a mystery potion bottle, a painted clay pumpkin and any monster costume piece.",
          },
        ],
        materials: [
          "come in costume! — children can wear a costume piece made at the Monster Mess optional station",
          "entry & settle · scissors, tape, marker, velcro dots; DIY — a pumpkin feedback board + sticky-notes, a black-cat poster + velcro tail, a textured mystery box, a photo-booth backdrop",
          "circle time · speaker, projector, floor cushions",
          "monster bookmarks (primary) · ribbons (two per child), googly eyes, coloured cardstock & craft paper, child-safe scissors, pencils, glue sticks, markers, quote strips",
          "monster optional · spray bottles, liquid glitter, tissue paper, chart paper, a velcro board + features, card + pipe cleaners + elastic + an adult-operated stapler",
          "ghost alley game (primary) · printed board + signs + tokens + collector cards (kit), 6 ghost-face cups, a soft ball, white balloons + a timer, plastic spoons + pretend spiders, black coffin cards, floor tape",
          "mummy wrap (primary) · toilet-paper rolls, a 2-minute timer",
          "ghost optional · white paper cups, a 60-second sand timer, soft balls, a leaderboard, a life-size mummy cutout + crepe streamers + googly eyes",
          "halloween board game (primary) · a printed & laminated board, a dice & counters per group",
          "magic potion game (primary) · printed potion mats + Level 2 recipe cards + ingredient tokens (laminated), two dice",
          "witch optional · ring-toss rings + a scorecard, black chart paper (witch hats), funnels + measuring spoons, small bottles + coloured rice/sand + glitter powder, paper witch faces with paper-strip hair, child-safe scissors",
          "clay pumpkins (primary) · white air-dry clay, modelling tools, water, orange & green paint, paintbrushes, trays",
          "costume parade · a runway + a camera · goodbye · pumpkin sticky-notes",
          "printables · the ghost alley board & kit (ghost alley station) and the magic potion counting game (witch's den station) — download links in the app",
        ],
      },
    ],
  },
  'Little Print Makers': {
    overview: 'A hands-on print studio where marks come alive. Children sort and place colours, squeeze and spray soapy colour, press and pop bubble-wrap prints, and paint big inside a hoop — exploring how tools, textures and movement all leave their own kind of mark on paper. A first, joyful taste of making prints with the whole hand and the whole arm.',
    bigGoals: [
      'Explore mark-making with many tools and textures — fingers, tweezers, sprays, bubble wrap, big brushes',
      'Notice colour — sorting, mixing and watching colours spread and overlap',
      'Build the fine-motor pincer grip and the big-arm movements that early drawing and writing grow from',
    ],
    freePlay: {
      purpose: 'To let children touch the tools and colours freely and make their first marks before the guided stations begin.',
      setup: [
        'One low table with big paper taped down and a few fat crayons, pom poms and a colour tray',
        'A small tray of pom poms in mixed colours to squish and drop',
        'Aprons on, sleeves up, a wipe cloth nearby',
        'One bowl of soapy coloured water with a sponge, for children who want to dip and dab',
      ],
      teacherModels: 'The educator sits down, picks up a pom pom and drops it into a matching-colour cup, then makes one big happy mark on the paper with a sponge — showing "sort" and "make a mark" with a smile. Parents copy once, then let the child explore whichever tool draws them in.',
      whatToSay: ['Pick a colour.', 'Squish it.', 'Make a mark.', 'Ooh, look!', 'Your turn.'],
    },
    activities: [
      {
        name: 'Pick & Place Colour Table',
        description: 'Part 1 — sort by colour: Child picks up pom poms and coloured ice-cream sticks and places them onto matching colour patches taped on the table, using fingers or child tweezers. Part 2 — sort together: Parent names a colour and the child finds it, then they swap — the child names a colour for the parent to find, taking turns as the "caller".',
        setup: [
          'A table taped into coloured zones (red, yellow, blue, green)',
          'A basket of pom poms and coloured ice-cream sticks',
          'Child-safe tweezers or tongs',
        ],
        whatToSay: ['Pick it up.', 'Which colour?', 'Same colour — put it here.', 'Now you find red!'],
        goal: 'Build the pincer grip and colour-matching, and practise turn-taking with a parent',
        ifNotReady: 'Let the child use fingers instead of tweezers, and sort just one or two colours.',
        ifReadyForMore: 'Count how many pom poms land in each colour zone.',
      },
      {
        name: 'Squeeze & Spray Colour Mat',
        description: 'Part 1 — squeeze and spray: Child squeezes bottles and spritzes sprays of red, yellow and blue soapy water onto a big mat, watching bubbles form. Part 2 — watch colours meet: Parent and child spray two colours close together and watch them slide, spread and overlap — noticing where a new colour appears where they touch.',
        setup: [
          'A large wipe-clean mat or laminated sheet',
          'Squeezy bottles and small spray bottles of red, yellow and blue soapy water',
          'A towel under the mat and aprons on',
        ],
        whatToSay: ['Squeeze!', 'Spray, spray.', 'Bubbles!', 'Watch them slide.', 'Look — a new colour!'],
        goal: 'Strengthen hand and finger muscles through squeezing and spraying, and discover colours mixing where they overlap',
        ifNotReady: 'Use only squeezy bottles (easier than sprays) and one colour at a time.',
        ifReadyForMore: 'Guess what colour red + yellow will make before you spray them together.',
      },
      {
        name: 'Bubble-Wrap Print Popping',
        description: 'Part 1 — paint and press: Child paints a piece of bubble wrap, turns it over onto paper and presses with flat hands to leave a dotted, textured print. Part 2 — pop it: Parent and child lift the wrap to reveal the print, then pop the bubbles together with fingers or a roller — feeling and hearing each little pop.',
        setup: [
          'Pre-cut bubble-wrap pieces (large-bubble wrap works best)',
          'Trays of thick paint and fat brushes or sponges',
          'Sheets of paper laid out for printing',
        ],
        whatToSay: ['Paint it.', 'Press down flat.', 'Lift… look, dots!', 'Now pop them!', 'Pop pop pop!'],
        goal: 'Explore texture printing and cause-and-effect, and enjoy the tactile, sound-rich popping together',
        ifNotReady: 'Skip the paint at first — just press clean wrap and pop it to get used to the texture.',
        ifReadyForMore: 'Print two colours on one sheet and see how the dots overlap.',
      },
      {
        name: 'Roll-a-Ball Tracks (something new!)',
        description: 'A brand-new way to make a mark — with movement, not a brush. Part 1 — drop and tilt: Paper is laid inside a shallow box or tray lid; the child drops in a paint-dipped ball and tilts the tray so the ball rolls, leaving winding painted tracks behind it. Part 2 — roll together: Parent and child hold the tray together and tip it side to side, watching the ball criss-cross and the lines cross over — a first look at how moving makes a line.',
        setup: [
          'Shallow box lids or trays, one per child, with paper cut to fit inside',
          'A bowl of paint with balls (ping-pong or small plastic balls) dipped in',
          'Spoons to lift the balls in and out, and a wipe cloth',
        ],
        whatToSay: ['Drop the ball in.', 'Now tilt it!', 'Watch it roll.', 'It made a line!', 'Tip it back — again!'],
        goal: 'Discover that movement leaves a mark, and build the whole-arm control behind big, sweeping lines',
        ifNotReady: 'The adult holds the tray and does the tilting while the child just watches the ball roll.',
        ifReadyForMore: 'Add a second colour ball and see the two tracks tangle together.',
      },
      {
        name: 'Paint Inside the Hoop',
        description: 'A big-movement finish. Part 1 — paint the circle: A hula hoop is placed on a large sheet of paper as a boundary, and the child paints only inside the circle using big, sweeping arm movements. Part 2 — fill it together: Parent and child paint side by side inside the same hoop, making a shared circle full of colour, then lift the hoop to reveal a perfect painted ring.',
        setup: [
          'A hula hoop laid on a large sheet of paper on the floor',
          'Trays of paint and fat brushes or sponge dabbers',
          'A big splash mat under the paper, aprons on',
        ],
        whatToSay: ['Stay inside the circle.', 'Big arms — swish!', 'Fill it up.', 'Lift the hoop… a circle!'],
        goal: 'Practise big-arm gross-motor painting and staying within a boundary, and enjoy a shared, whole-body finish',
        ifNotReady: 'Use a smaller hoop or plate so the boundary is easier to stay inside.',
        ifReadyForMore: 'Move the hoop to a fresh spot and make a second circle in a new colour.',
      },
    ],
    materials: [
      'Painter\'s tape (to mark colour zones) and large sheets of paper',
      'Pom poms and coloured ice-cream/craft sticks in red, yellow, blue, green',
      'Child-safe tweezers or tongs',
      'Squeezy bottles and small spray bottles + red, yellow, blue soapy water',
      'A large wipe-clean mat or laminated sheet',
      'Bubble wrap (large-bubble) pre-cut into pieces',
      'Thick paint, fat brushes, sponges and sponge dabbers',
      'Shallow box lids/trays + small balls (ping-pong or plastic) for roll-a-ball prints',
      'A hula hoop (one or two)',
      'Splash mats, aprons, towels and wipes',
    ],
  },
  'Digging Day': {
    overview: 'A full muddy build-and-splash sensory day. Children dig in earth, meet wriggly worms, turn dry soil into flowing mud, bake mud cakes in a little mud kitchen, and finish by washing everything clean — with clean-up folded right into the play. A whole-body, hands-in-the-earth day about how mud is made, how it moves, and how it washes away.',
    bigGoals: [
      'Rich full-hand tactile play across dry, damp, wet and washed textures',
      'Cause-and-effect discovery — dry soil + water = mud; mud + water = it flows and pours',
      'Shared parent-and-child play, with turn-taking and side-by-side building',
    ],
    freePlay: {
      purpose: 'To let children warm up to the earth on their own terms — some dive straight in, some watch first — before the guided activities begin.',
      setup: [
        'One low tray of dry, crumbly soil open on the mat with scoops, cups and a few small stones',
        'A second tray with a little damp soil beside it, so children can feel the difference',
        'Aprons on, sleeves up, a towel under each tray',
        'A small watering can of water set to one side (adult holds it for now)',
      ],
      teacherModels: 'The educator sits down at the tray first, scoops a little dry soil, lets it fall through their fingers, then wets a small patch and squishes it — showing "dry" and "wet" with their hands and a happy face. Parents copy once, then pause and let the child lead the digging.',
      whatToSay: ['Dig.', 'Feel it.', 'Dry… now wet.', 'Squish!', 'Your turn.'],
    },
    activities: [
      {
        name: 'Two Mud Bins — Diggers & Worms',
        description: 'Part 1 — the construction site: Child scoops and digs in the dry Construction Site bin, loading soil and stones into trucks and tipping them out. Part 2 — meet the worms: Parent and child move to the Mud & Worms bin, gently digging through damp soil to find the soft "worms," picking them up and dropping them into a bowl together, taking turns to hide and find one.',
        setup: [
          'Bin 1 — Construction Site: dry soil, small toy diggers/trucks, a few smooth stones, scoops',
          'Bin 2 — Mud & Worms: damp soil with cooked noodles or soft string "worms" tucked inside, plus small bowls',
          'A towel or mat under each bin',
        ],
        whatToSay: ['Dig and load.', 'Tip it out!', 'Find a worm.', 'Soft and wiggly!', 'Drop it in the bowl.'],
        goal: 'Build scooping and grip strength, and gentle tactile courage handling soft, unfamiliar textures',
        ifNotReady: 'Let the child use a scoop or spoon instead of bare hands to lift the worms.',
        ifReadyForMore: 'Count the worms into the bowl together, one by one.',
      },
      {
        name: 'Mud Flow & Mud Art',
        description: 'Part 1 — make the mud: Child pours a little water onto the dry soil and stirs, watching it turn from powder into thick mud. Part 2 — make it flow: Parent and child scoop, pour and smear the mud through crinkled foil "river channels" and onto a big piece of cardboard, watching how it flows, pools, spreads and changes shape.',
        setup: [
          'A tray of dry soil, a small jug of water, and big spoons',
          'Lengths of crinkled foil bent into open "river channels", propped on a slight slope',
          'A large piece of flat cardboard as the mud-art canvas',
        ],
        whatToSay: ['Add water.', 'Stir, stir.', 'Now it flows!', 'Watch it run down.', 'Smear it here.'],
        goal: 'Discover that adding water changes soil into mud, and explore how a liquid flows, pools and spreads',
        ifNotReady: 'Do the pouring for the child and let them just watch and touch the moving mud.',
        ifReadyForMore: 'Tilt the channel higher and lower — does the mud run faster or slower?',
      },
      {
        name: 'Mud Kitchen Bakery',
        description: 'Part 1 — mix and fill: Child spoons mud into muffin trays and bowls, filling each cup to make "cakes" and "pies." Part 2 — bake together: Parent and child decorate their mud cakes with stones, leaves and petals, then "serve" them to each other in a pretend little bakery, taking turns to be the baker and the customer.',
        setup: [
          'Muffin trays, small bowls, cupcake liners, spoons and scoops',
          'A bowl of ready-mixed mud',
          'A basket of loose decorations — smooth stones, leaves, flower petals, twigs',
        ],
        whatToSay: ['Scoop the mud.', 'Fill it up.', 'Pat the top.', 'Add a stone.', 'One for you!'],
        goal: 'Practise filling, transferring and pretend play, and build shared imaginative role-play with a parent',
        ifNotReady: 'Keep it to filling and emptying the cups — the decorating can wait.',
        ifReadyForMore: 'Make a whole "birthday cake" and sing together before you serve it.',
      },
      {
        name: 'Mud Rain Shower (something new!)',
        description: 'A brand-new splashy finish before the wash. Part 1 — make it rain: The adult holds a colander or sieve up high while the child pours cups of runny, muddy water into it — and everyone watches the "mud rain" shower down into a big tub below. Part 2 — feel the rain: Parent and child hold their hands under the falling mud rain, feeling the soft splashes, then gently pat the puddle it makes in the tub. A first, safe taste of "weather" made with their own hands.',
        setup: [
          'A large low tub or paddling tray to catch the "rain"',
          'A colander or sieve, held up high by an adult',
          'Jugs and cups of thin, runny muddy water',
          'A splash mat all around, aprons well fastened',
        ],
        whatToSay: ['Pour it in the top.', 'Look — mud rain!', 'Hands out… splash!', 'Pitter-patter.', 'Pat the puddle.'],
        goal: 'A joyful cause-and-effect and whole-body sensory finish — pouring makes the "rain", and the rain can be felt and heard',
        ifNotReady: 'Let the child just watch the mud rain fall before putting their hands under it.',
        ifReadyForMore: 'Try a big cup then a tiny trickle — is it a heavy rain or a light one?',
      },
      {
        name: 'Wash Station Finish',
        description: 'Clean-up becomes the last game. Part 1 — rinse: Child carries the muddy toys, trucks and mud-kitchen cups to the wash tub and swishes them clean in the water. Part 2 — wipe and dry: Parent and child wipe each toy with a cloth and line them up to dry together, and give their own muddy hands a big wash at the end.',
        setup: [
          'A tub of clean, warm-ish water with a little safe soap',
          'Sponges, cloths and a small scrubbing brush',
          'A towel laid out as the "drying line" for clean toys',
        ],
        whatToSay: ['Into the water.', 'Swish, swish.', 'Wipe it clean.', 'Line them up.', 'Wash your hands!'],
        goal: 'Fold clean-up into the play, and practise the self-care sequence of washing, wiping and tidying together',
        ifNotReady: 'Let the child simply splash and swish in the wash tub — the cleaning will follow.',
        ifReadyForMore: 'Sort the clean toys from the still-muddy ones as you go.',
      },
    ],
    materials: [
      'Two low bins/tubs (Construction Site + Mud & Worms)',
      'Dry, crumbly soil and damp soil (clean, child-safe potting or garden soil)',
      'Cooked noodles or soft string for "worms"',
      'Small toy diggers, trucks and smooth stones',
      'Scoops, spoons, cups, small bowls and jugs',
      'Water (in jugs, cans and a colander/sieve for the mud rain)',
      'Crinkled foil for "river channels" + a large flat cardboard mud-art canvas',
      'Muffin trays, cupcake liners and a basket of loose decorations (stones, leaves, petals, twigs)',
      'A large low tub / paddling tray (for the mud rain + wash station)',
      'A wash tub with warm-ish water + a little safe soap, sponges, cloths, a small brush',
      'Aprons, splash mats, towels and wipes',
    ],
  },
  // --- August plans ported from ~/oh-ptc (source of truth for these) ---
  'Butterfly Band': {
    overview: 'A musical bug world where children make sounds, shake and flutter — following a little caterpillar as it munches, curls into a cocoon, and floats away as a butterfly, all through hands-on music and play.',
    activities: [
      {
        name: 'Munching Beats',
        description: 'Tap wooden sticks to make the caterpillar\'s "crunch, crunch" sounds, trying fast and slow beats together.',
        whatToSay: ['Tap.', 'Crunch, crunch.', 'Fast.', 'Slow.'],
        goal: 'Make a sound and hear what happens, exploring fast and slow beats'
      },
      {
        name: 'Feed the Caterpillar',
        description: 'Listen to the story and join in, feeding little fruit props to a big caterpillar puppet and making loud munching sounds.',
        whatToSay: ['Feed.', 'Munch!', 'More.'],
        goal: 'Join in a story and copy everyday sounds'
      },
      {
        name: 'Make a Shaker',
        description: 'Fill a little tube with dry beans to make your own shaker, then shake it together for gentle, sleepy sounds.',
        whatToSay: ['Fill.', 'Shake.', 'Soft.', 'Sleepy.'],
        goal: 'Make your own instrument and explore soft, quiet sounds'
      },
      {
        name: 'The Butterfly Dance',
        description: 'Hide under soft silks while the music is slow and quiet, then throw them up to "fly" like butterflies when the happy music starts.',
        whatToSay: ['Hide.', 'Fly!', 'Slow.', 'Happy.'],
        goal: 'Move with music and simple cues (slow/fast, hide/fly)'
      }
    ],
    materials: ['Wooden rhythm sticks', 'A large caterpillar puppet', 'Little fruit props', 'Small tubes and dry beans (to make shakers)', 'Soft silks or light scarves', 'Speaker']
  },
  'Little Garden': {
    overview: 'A calm nature-sensory garden — children explore leaves and flowers through touch, sound, air, and pressing. Soft vs crunchy, dry vs fresh, crunching, drifting, and simple patterns — slow pace, minimal words, lots of noticing.',
    activities: [
      {
        name: 'Paper-Flower Stringing',
        description: 'Pick coloured paper petals and string them gently onto yarn to explore threading, coordination and the feeling of building something delicate by hand.',
        whatToSay: ['Pick.', 'Thread.', 'On it goes.'],
        goal: 'Develop threading and hand-eye coordination'
      },
      {
        name: 'Flower Pounding for Colours',
        description: 'Pound soft petals on paper using child-safe hammers, watching natural colours emerge and noticing how each flower leaves a different mark.',
        whatToSay: ['Pound.', 'Look — colour!', 'Again.'],
        goal: 'Explore cause and effect and natural colour'
      },
      {
        name: 'Leaf & Flower Impressions',
        description: 'Press leaves and flowers onto clay or paper to create textured impressions, feeling the ridges, veins and patterns nature hides inside each piece.',
        whatToSay: ['Press.', 'Feel.', 'Lines.'],
        goal: 'Notice natural textures and make simple prints'
      },
      {
        name: 'Build-Your-Own Nature Blooms',
        description: 'Use beads, twigs, stones and petals to assemble your own imaginative "flowers," exploring shapes, balance and the joy of open-ended creation.',
        whatToSay: ['Build.', 'Your flower.', 'More.'],
        goal: 'Explore shapes and balance through open-ended making'
      }
    ],
    materials: ['Coloured paper petals', 'Yarn / laces (for stringing)', 'Soft fresh petals', 'Child-safe wooden hammers', 'Paper and soft clay', 'Leaves and flowers (for pressing)', 'Beads, twigs, stones and petals (loose parts)', 'Shallow trays and bowls']
  },
  'Little Lamb Tunes': {
    overview: 'A soft lamb story told through songs and sound play — children sing "Mary Had a Little Lamb" and "Baa Baa Black Sheep," move with lamb puppets, explore soft vs loud shaker sounds, and do a simple "pull the wool" sheep game.',
    activities: [
      {
        name: 'Wooly Lamb Table',
        description: 'A tub of soft cotton "wool" to pull, pinch, scrunch and gather while we hum "Mary Had a Little Lamb" and repeat "baa, baa."',
        whatToSay: ['Soft.', 'Pull.', 'Baa, baa.'],
        goal: 'Explore soft textures and join in familiar songs'
      },
      {
        name: 'Lamb Puppet Circle',
        description: 'Paper-cup lamb puppets with cotton wool. Children make their lambs walk, hop, or tap around the circle as we sing "Mary Had a Little Lamb."',
        whatToSay: ['Walk.', 'Hop.', 'Tap.', 'Baa!'],
        goal: 'Sing-and-act familiar songs and rhymes with a puppet'
      },
      {
        name: 'Soft vs Loud Shaker Game',
        description: 'Shake an egg shaker inside a sock (soft sound) and outside the sock (loud sound). Children listen, copy, and freeze on stop.',
        whatToSay: ['Soft.', 'Loud.', 'Shake.', 'Stop!'],
        goal: 'Notice soft vs loud sounds and respond to a stop cue'
      },
      {
        name: 'Pull the Wool Sheep',
        description: 'Cotton "wool" stuck lightly on a sheep board. Children pull it off and collect it in a bowl while we sing "Baa Baa Black Sheep."',
        whatToSay: ['Pull.', 'Wool.', 'In the bowl.'],
        goal: 'Build pincer grasp and hand strength while singing'
      }
    ],
    materials: ['Soft cotton "wool" (cotton balls / batting)', 'A tub and a collecting bowl', 'Paper-cup lamb puppets with cotton wool', 'Egg shakers', 'Socks (to muffle the shakers)', 'A sheep board with cotton wool stuck on lightly', 'Speaker']
  },
  'Frost & Shine': {
    overview: 'An art playdate exploring frost, transformation, and shine. Children and parents discover icy textures, sparkling reveals, and shimmering reflections together through magic snow dough, taste-safe marbling, big-tool reveal painting, and fork-print frost bursts. A handheld "frost wand" threads through the session as a magical transition cue.',
    freePlay: {
      purpose: 'To spark curiosity through cool, reflective, softly glinting materials — inviting touch before structured activities begin.',
      setup: [
        'Set up a central surface with: soft cotton cloth squares, unbreakable mirror squares or foil paper scattered flat, a shallow bowl of fake snow / cotton snow bits',
        'The frost wand displayed nearby for children to notice',
        'Materials spread out neatly so children can see everything and choose what draws them in'
      ],
      teacherModels: 'The teacher touches a mirror square and tilts it to catch the light, then pauses. The teacher waves the frost wand once, letting the bell jingle, and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Look.', 'Shine.', 'Soft.', 'Your turn.']
    },
    activities: [
      {
        name: 'Magic Snow Dough Reveal',
        description: 'Part 1 — pour and squish: Parent pours a little water slowly into the cornstarch while the child squishes it with their hands, watching the powder transform into dough. Part 2 — dig together: Parent and child dig through the dough together, hand over hand, searching for hidden glitter stars — when the child finds one, they hand it to the parent to admire before tucking it back in. Teacher waves the frost wand to signal "time to reveal!"',
        setup: ['One shallow tray per pair, with a mound of cornstarch inside', 'Small jug of water', 'A few foil stars or a pinch of glitter mixed into the dough in advance'],
        whatToSay: ['Pour.', 'Squish.', 'Find!', 'Show me!', 'Again.'],
        goal: 'Discover cause and effect through hands-on play, and build parent-child turn-taking'
      },
      {
        name: 'Squishy Frost Marbling Bag',
        description: 'Part 1 — child squish: Child presses and squishes a sealed bag of taste-safe blue-tinted aloe gel alone, watching the colour swirl. Part 2 — four-hand marbling: Parent places their hands over the child\'s on the bag, squishing together while naming what shapes appear ("a cloud!" "a wave!").',
        setup: ['Heavy-duty zip bags pre-filled with clear taste-safe aloe gel and a few drops of blue watercolour', 'Bags sealed securely, checked for leaks, and taped flat to the table', 'One bag per child'],
        whatToSay: ['Push.', 'Squish.', 'Swirl.', 'What do you see?', 'Look!'],
        goal: 'Explore sensory textures through hands-on play, and build shared observation and language'
      },
      {
        name: 'Frost Peek-a-Boo Reveal',
        description: 'Part 1 — solo scrape: Child drags a wide chunky scraper through white paint over blue paper, revealing patterns underneath. Part 2 — shared reveal: Parent and child each hold one end of a second, larger scraper together and pull it across a bigger shared sheet, then lift it up together to reveal their joint artwork. Teacher jingles the frost wand at the big reveal moment.',
        setup: ['One blue paper per child, covered with a thick, even layer of white puffy paint', 'One larger shared blue paper for the pair', 'Wide chunky scrapers or thick combs (one extra-long one for sharing)', 'A clear workspace, aprons on'],
        whatToSay: ['Drag.', 'Look.', 'Blue!', 'Together!', 'Again.'],
        goal: 'Try simple art tools & create lines, dots, and patterns, while building shared creative moments'
      },
      {
        name: 'Fork Frost Burst Printing',
        description: 'Part 1 — solo print: Child dips a fork into shimmery paint and presses it onto their own mirror square. Part 2 — matching prints: Parent makes their own fork print right beside the child\'s on a shared mirror square, then the two compare their "frost bursts" side by side, holding the mirror up to the light together.',
        setup: ['Small unbreakable acrylic mirror squares (or foil paper) taped flat — one per child, one shared per pair', 'Shallow trays of iridescent white paint', 'One regular dinner fork per person — check tines are blunt beforehand, adult-supervised'],
        whatToSay: ['Dip.', 'Press.', 'Shine.', 'Look together!'],
        goal: 'Spot colours and shine through hands-on play, and build a shared moment of admiring finished work'
      }
    ],
    materials: ['Small unbreakable acrylic mirror squares or foil paper', 'Soft cotton cloth squares (muslin / flannel / old bedsheet)', 'Fake snow / cotton snow bits', 'Cornstarch', 'Water (in a small jug for slow pouring)', 'Silver glitter or small foil stars (hidden inside dough)', 'Trays (one per child, one shared per pair)', 'Clear taste-safe aloe gel', 'Blue liquid watercolour (few drops)', 'Heavy-duty zip bags', 'Thick paper / cardstock, blue construction paper', 'White puffy paint or thick white washable paint', 'Wide chunky scrapers or thick combs (toddler-grip size)', 'Regular dinner forks (child-safe, blunt-tined)', 'Iridescent white paint (washable, non-toxic)', 'Frost wand (a chunky dowel wrapped in silver ribbon with translucent streamers and a small jingle bell taped at the tip — handmade in advance)']
  },
  'Independence Day Playdate': {
    overview: 'Tiranga Trail — an Indian Independence Day celebration (1 hour, ages 1–3). A tricolour welcome, a "Happy Birthday, India!" flag-waving story, three hands-on traditions (block printing, bandhani tie-dye, a tricolour snack), and a joyful dance tour of India to finish.',
    activities: [
      {
        name: 'Welcome & Free Play (5 min)',
        description: 'Set out the activities. Greet each child by name and let families settle in and explore.',
        setup: ['Keep a tricolour sensory tray out as a calm settling option — soft non-toxic cloud dough (or coloured cooked pasta) in saffron, white and green, with scoops and cups for early arrivals to ease into.'],
        whatToSay: ['Welcome!', 'Come and see.']
      },
      {
        name: 'Opening Circle (3 min)',
        description: 'Gather everyone in a circle. Sing your usual hello / gathering song while the children wave small flags, then lead into the story.',
        whatToSay: ['Hello!', 'Wave your flag.']
      },
      {
        name: 'Storytime — Happy Birthday, India! (5 min)',
        description: 'Narrate slowly, pausing on each refrain so the children can wave their flags and join in. Do the actions in brackets together — the refrain is a placeholder for you to make your own. Story beats: it is India\'s birthday, so let\'s get the party ready. Blow up the balloons (big breath in… and blooooow). Decorate with lotus flowers, India\'s special flower (curl your hands up tight, then slowly let the petals open). The guests arrive, each waving a flag — "Wave, wave, wave your flag — happy birthday, India!" Knock knock: the peacock in blue and green opens his tail and dances (fan your arms wide and sway). The tiger arrives, soft and strong, with quiet paws and a gentle roar (tiptoe your hands, little roar). The elephant stomps in, swinging her trunk (swing one arm like a trunk). Everyone is here — time to eat sweet golden mango and warm pumpkin, and everybody shares. Sing a national song together and sway side to side. Light the candles (hold up your fingers), big breath, and blow them out (whoosh). "Happy birthday, dear India!" (clap along). The flags wave — saffron, white and green. Hooray! Then dance and celebrate.',
        whatToSay: ['Wave your flag!', 'Happy birthday, India!', 'Blow!', 'Hooray!']
      },
      {
        name: 'Block Printing (Chhapa) (10 min)',
        description: 'The traditional Indian craft of stamping patterns onto cloth. Children press a block onto the paint pad, then onto their paper, and repeat to build a printed pattern. They can add prints to the shared cloth banner too. Differentiation — Standard: repeat-print a row. If not yet ready: one press, hand-over-hand. If ready for more: alternate two colours, name the motifs, and add a print to the class banner.',
        setup: ['Wooden hand-carved printing blocks (easy for little hands to grip)', 'Non-toxic paint in saffron, white and green', 'Paper, plus one long plain cloth strip for a shared banner', 'Spread the paint thinly on flat sponge pads in shallow trays — children press the block onto the pad rather than dipping, for cleaner prints and less mess'],
        whatToSay: ['Press.', 'Stamp.', 'Again.'],
        goal: 'Create patterns with simple tools, and share a class banner'
      },
      {
        name: 'Bandhani Tie-Dye (10 min)',
        description: 'India\'s traditional tie-and-dye — with a magic "reveal" and a keepsake to take home. Children dip or drip the colours onto a scrunched, banded towel; an adult helps untie and unfold it to reveal the pattern, then hang it to dry. Non-toxic paint only, aprons, close supervision. Differentiation — Standard: dab several colours. If not yet ready: dip one corner. If ready for more: name the colours and help untie for the reveal.',
        setup: ['Small white cotton towels (one per child, to keep)', 'Rubber bands (adults tie — scrunch and band each towel beforehand)', 'Non-toxic paint thinned with water into saffron, white and green dip-colours in shallow bowls', 'Pipettes or spoons'],
        whatToSay: ['Dip.', 'Drip.', 'Reveal!'],
        goal: 'Explore colour and a surprise reveal, with a keepsake to take home'
      },
      {
        name: '3-Ingredient Tricolour Snack (9 min)',
        description: 'Simple, cheap, no cooking. Children add the three ingredients into a bowl in colour bands, then toss and mix gently into a little tricolour "bhel" and eat together. Sweet swap (still 3): mashed banana, mango, and a little mashed green apple. Keep everything soft and finely grated, portions small, and supervise closely with the puffed rice. Differentiation — Standard: layer all three, then mix. If not yet ready: one spoonful, hand-over-hand. If ready for more: name and count the three colours.',
        setup: ['Grated carrot (saffron)', 'Puffed rice (white)', 'Finely grated or chopped cucumber (green)', 'Small bowls and spoons'],
        whatToSay: ['Saffron.', 'White.', 'Green.', 'Mix and eat!'],
        goal: 'Notice the three colours and share a snack together'
      },
      {
        name: 'Closing Circle (4 min)',
        description: 'Gather back in the circle. Play a celebratory flag song and have everyone wave their flags big on the chorus, then recap the day in a sentence or two — the blocks we printed, the towels we dyed, the snack we made.',
        whatToSay: ['Wave big!', 'What did we make?']
      },
      {
        name: 'Finale — A Dance Tour of India (14 min)',
        description: 'Simple moves from a few regional dances, set to lively music. Bhangra (Punjab) — bounce, arms up, "screw the bulb" hands, shoulder shrugs. Garba (Gujarat) — clap-and-turn in a circle. Classical stamp (Bharatanatyam) — stamp feet and open the hands like a flower, for a calm finish. End by waving the flags together. Differentiation — Standard: follow the moves. If not yet ready: bounce and clap in a parent\'s lap. If ready for more: lead a regional move for the group.',
        whatToSay: ['Bounce!', 'Clap and turn.', 'Stamp.', 'Wave the flags!'],
        goal: 'Move to music with simple cues, and celebrate together'
      }
    ],
    materials: ['Small flags (one per child)', 'Tricolour sensory tray — cloud dough or coloured pasta in saffron, white and green, with scoops and cups', 'Wooden hand-carved printing blocks', 'Non-toxic paint in saffron, white and green', 'Sponge pads and shallow trays', 'Paper + one long plain cloth banner strip', 'Small white cotton towels (one per child)', 'Rubber bands, pipettes or spoons', 'Grated carrot, puffed rice, finely grated cucumber (tricolour snack) — sweet swap: banana, mango, green apple', 'Small bowls and spoons', 'Aprons', 'Speaker for the story songs and dance finale']
  },
  'Barnyard Beats': {
    overview: 'A lively music and storytelling playdate exploring farmyard sounds, songs, and rhythms together. Children sing the farm awake, join in a told story about the animals rising with the sun, and use a handmade moo tube, corn kernel shakers, coconut-shell hooves, and a soft cowbell to bring the barn to life.',
    freePlay: {
      purpose: 'To gently invite children into music and storytelling through farm animal visuals, sound-makers, and soft tactile barnyard textures before structured activities begin.',
      setup: [
        'Farm animal pictures and a low barn visual displayed at child eye level',
        'Soft floor mats arranged in a circle',
        'A small basket with rattles, bells, egg shakers, and corn kernel shakers',
        'One moo tube and the soft cowbell set out for children to notice',
        'A shallow tray of straw / raffia off to one side',
        '"Good Morning, Farm" playing softly in the background, so the tune is familiar before the teacher sings it live in Activity 1'
      ],
      teacherModels: 'The teacher pulls the moo tube\'s string once, letting it "moo," and pauses. The teacher rings the soft cowbell once and pauses. Parents watch first, copy once, then pause and allow the child to respond.',
      whatToSay: ['Moo.', 'Bell.', 'Shake.', 'Your turn.']
    },
    activities: [
      {
        name: 'Good Morning, Farm (Sing and Match)',
        description: 'Part 1 — sing and point: The teacher sings "Good Morning, Farm" unaccompanied, seated in the circle. For each verse, the teacher sings the greeting and the question, then pauses and points to the animal\'s picture — children fill the gap with the sound. Parents sing the greeting lines fully so children hear the tune from the person beside them, and leave the sound gap open for the child. Finish with the closing verse, which stacks all the animals back in reverse order — sing it a second time, faster. Part 2 — moo tube surprise: On the cow verse, instead of a spoken moo, the teacher pulls the moo tube. The parent then lets the child gently pull the string themselves (with the parent\'s hand steadying the tube), before whispering the sound into each other\'s ears.',
        setup: ['Farm animal pictures in a row at child eye level, in song order: rooster, pig, cow, sheep, horse, chicken', 'One puppet or soft toy per animal', 'One moo tube (adult-assisted for the pull — the string is under tension, so the parent holds the tube and the child pulls)', 'Song reference: "Good Morning, Farm" by Super Simple Songs'],
        whatToSay: ['Good morning, cow!', 'How are you?', 'Pull it!', 'Whisper it to me.'],
        goal: 'Join in the sound gaps of a repeated sung line, copy everyday sounds (animals), and build close, giggly parent-child exchange'
      },
      {
        name: 'Waking Up the Barn (A Barnyard Story)',
        description: 'Part 1 — the story with sound-makers: The barn is still sleeping. The teacher tells a short repeating story — the sun comes up, and one by one the animals wake. Each time, the whole circle calls the refrain together: "Wake up, wake up, the sun is up!" Each animal wakes with its sound-maker: the cow with the moo tube, the horse with the coconut hooves, the hens with a soft shake of the corn kernel shakers, and last of all the farmer with the cowbell. Parents call the refrain loudly from the first round; children join by the third or fourth as the pattern becomes predictable. Part 2 — parade to breakfast: The story ends with all the animals hungry. Parent and child hold hands and walk the straw path together toward the barn, shaking their corn kernel shakers and ringing the soft cowbell as they arrive.',
        setup: ['Soft mats in a circle for the telling', 'Moo tube, coconut-shell hooves, corn kernel shakers, and cowbell laid within the teacher\'s reach in story order', 'One corn kernel shaker per child, handed out before Part 2', 'A long strip of straw / raffia as the "barnyard path" (laid flat and checked clear of trip points)', 'Large barn visual at the end of the path'],
        whatToSay: ['Shh — the barn is sleeping.', 'Wake up, wake up!', "Who's next?", 'Carry the corn!'],
        goal: 'Join a repeating story refrain and anticipate what comes next, and build shared parade movement'
      },
      {
        name: 'Animals on the Farm Sound & Action Song',
        description: 'Part 1 — everyone sings: The barn is awake and the animals are up — now they\'re noisy. The track plays and the whole circle sings along with the actions; parents sing audibly throughout, so children hear the words from the person closest to them. Children act out each animal as it comes. Part 2 — parent lifts and mirrors: For "big" animal moments, the parent gently lifts or carries the child a few steps, or mirrors the child\'s action face-to-face while still singing.',
        setup: ['Open movement space', 'Soft toy or puppet for each featured animal', 'Speaker playing "The Animals On The Farm" by Super Simple Songs'],
        whatToSay: ['Sing it with me.', 'Which animal?', 'Up we go!', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes, and build shared physical play'
      },
      {
        name: 'Gallop Like a Horse (Clip-Clop and Whoa)',
        description: 'Part 1 — sing then gallop: Everyone sings a short rhyme together first, seated — "Clip-clop, clip-clop, off we go, clip-clop, clip-clop, whoa!" — while the teacher claps the coconut-shell hooves to the beat. Then children stand, hold their ribbon reins, and gallop as the singing continues. Part 2 — parent-child gallop and hug: Parent and child gallop side by side holding hands, following the coconut clip-clop rhythm and singing the rhyme, and on every "whoa!" they stop and share a big hug.',
        setup: ['One ribbon rein per child (loops sized to hold in the hand, not to go over the head or neck)', 'Coconut-shell hooves (teacher-held, clapped together for rhythm)', 'Open movement space, cleared of obstacles'],
        whatToSay: ['Clip-clop, off we go.', 'Sing it!', 'Whoa! Hug!', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes, and build a warm closing physical bonding moment'
      }
    ],
    materials: ['Farm animal pictures (rooster, pig, cow, sheep, horse, chicken, duck — A4/A5, laminated)', 'Farm animal puppets or soft toys', 'Moo tube (a cardboard tube with a taut waxed string threaded through a small hole — pulled and released to make a mooing sound; handmade in advance)', 'Corn kernel shakers (dried corn sealed inside small bottles)', 'Coconut-shell hooves (two half coconut shells, clapped together for a clip-clop sound)', 'Soft cowbell (small, blunt-edged, on a wide ribbon loop)', 'Rattles, bells, egg shakers', 'Large barn visual (felt or paper, child eye-level)', 'Straw / raffia or shredded paper (taste-safe, for a barnyard sensory strip)', 'Soft mats, arranged in a circle', 'Ribbon reins (soft, looped, one per child)', 'Speaker for "Good Morning, Farm" and "The Animals On The Farm" (Super Simple Songs)']
  },
  'Gumboot Stomp': {
    overview: 'A rain-and-puddle movement playdate combining hands-on tasks — dressing, puddle-jumping, rain-sound play, and umbrella shelter — with two songs used as extensions: "Jump in the Puddles" and "Shake It Out."',
    freePlay: {
      purpose: 'To gently invite children into a rainy-day atmosphere through soft raincoat textures and puddle shapes before structured activities begin.',
      setup: [
        'A few large fabric puddle shapes scattered on the floor',
        'Pretend raincoats/ponchos laid out nearby for children to try on if they wish'
      ],
      teacherModels: 'The teacher steps into one puddle shape and stomps once, pausing. Parents watch first, copy once, then pause and allow the child to explore.',
      whatToSay: ['Rain.', 'Stomp.', 'Puddle.', 'Your turn.']
    },
    activities: [
      {
        name: 'Get Dressed & Stomp',
        description: 'Part 1 — get dressed: Parent and child mime putting on raincoats, pulling up imaginary boots, and popping open an imaginary umbrella together, exaggerating each action as the teacher calls it out. Part 2 — stomp together: Holding hands, parent and child stomp around the room together, freezing whenever the teacher calls "freeze!" Part 3 — song extension: Once dressed, the pair dances and jumps along to "Jump in the Puddles," following its actions as a longer, music-led version of the stomp.',
        setup: ['Open floor space, cleared of obstacles', 'Pretend raincoats/ponchos available if children want to wear them', 'Speaker ready for Part 3 ("Jump in the Puddles")'],
        whatToSay: ['Coat on!', 'Boots on!', 'Umbrella up!', 'Jump, jump, jump!', 'Freeze!'],
        goal: 'Sing-and-act familiar songs and rhymes, and build shared imaginative dressing play'
      },
      {
        name: 'Puddle Jump Path',
        description: 'Part 1 — solo jump: Child jumps from puddle shape to puddle shape along a simple path, parent nearby for balance support. Part 2 — jump together: Parent and child hold both hands and jump into each puddle together on the count of three, calling out "splash!" each time they land.',
        setup: ['Large fabric or foam puddle shapes taped in a loose path across the floor', 'Open space around the path for safe landing', 'Parent positioned to hold hands or spot balance'],
        whatToSay: ['Jump.', 'Splash!', 'One, two, three.', 'Again.'],
        goal: 'Move the whole body with balance and coordination, and build shared rhythmic jumping'
      },
      {
        name: 'Rainstick Walk (Soft Rain, Heavy Rain)',
        description: 'Part 1 — solo walk: Child tips the rainstick (or taps fingers on the floor, if unavailable) slowly and walks softly on tiptoes to match a gentle "soft rain" sound. Part 2 — parent-led downpour: Parent tips the rainstick quickly (or thumps flat hands) for a "heavy rain" sound, and together parent and child stomp fast and big around the room, then freeze the instant the sound stops. Part 3 — song extension: The pair "shakes off" the raindrops together by dancing along to "Shake It Out" — shaking arms, legs, head, and whole body, then freezing on "freeze!"',
        setup: ['One rainstick, shared between pairs or one per pair if enough materials', 'Open movement space', 'Speaker ready for Part 3 ("Shake It Out")'],
        whatToSay: ['Soft rain, tiptoe.', 'Heavy rain, stomp!', 'Shake it all out!', 'Freeze!'],
        goal: 'Move with simple cues (fast-slow, stop-go), and build shared listening and response'
      },
      {
        name: 'Umbrella Shelter & Thunder Hug',
        description: 'Part 1 — walk under the umbrella: Parent holds the umbrella up while child walks slowly underneath it, staying close and matching parent\'s pace. Part 2 — thunder dash and hug: Teacher gives one soft tap on the drum for "thunder" — parent and child dash a few steps to a "shelter spot" together and share a big hug until the next round begins.',
        setup: ['One open umbrella (child-safe) or fabric dome held by parent', 'A designated "shelter" mat or corner in the room', 'Teacher holds the drum, tapping unpredictably to cue the dash'],
        whatToSay: ['Walk together.', 'Thunder!', 'Run! Hug!', 'Again.'],
        goal: 'Move with balance and simple cues, and build a warm closing physical bonding moment'
      }
    ],
    materials: ['Pretend raincoats or bright ponchos (child + parent sized, optional)', 'Real or pretend gumboots/wellies (optional — bare feet or socks work fine too)', 'Large fabric or foam "puddle" shapes (blue, irregular, taped to the floor)', 'Rainstick (a cardboard tube with a few bent nails or toothpicks poked through the middle and dry rice sealed inside) — or finger-tapping and flat-hand thumping on the floor if unavailable', 'One large open umbrella (child-safe, or a fabric dome held up on a hoop)', 'Small hand drum or upturned bucket (for gentle "thunder" taps)', 'Soft mats for the edges of the space', 'Speaker (for "Jump in the Puddles" and "Shake It Out")']
  },
  'Cupcake Dots': {
    overview: 'A playful bakery-inspired art studio where children and parents decorate pretend cupcakes together through dabbing, dotting, and swirling. A handheld "bakery bell" gets rung together at each finished creation, marking the celebratory close of every activity.',
    freePlay: {
      purpose: 'To spark curiosity and invite children into a playful bakery atmosphere through tactile, colourful bakery-themed objects before structured activities begin.',
      setup: [
        'Set up a central surface with: empty cupcake liners nested in a muffin tin, wooden spoons, large soft pom-poms scattered in a bowl ("sprinkles")',
        'The bakery bell placed nearby for children to notice and ring',
        'Materials should be spread out neatly so children can see everything and choose what draws them in'
      ],
      teacherModels: 'The teacher places a pom-pom into a cupcake liner, taps it once with a spoon, then rings the bakery bell once and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Cupcake.', 'Sprinkle.', 'Your turn.']
    },
    activities: [
      {
        name: 'Cotton Swab Sprinkle Dots',
        description: 'Part 1 — solo dotting: Child dips a jumbo cotton swab into paint and dots a paper cupcake alone. Part 2 — gift the cupcake: Parent adds a few dots beside the child\'s, then the child "presents" the finished cupcake to their parent as a pretend gift. Together they ring the bakery bell to mark it "ready."',
        setup: ['One paper cupcake cutout per child', 'Shallow trays with bright rainbow paint colours', 'Jumbo cotton swabs (one per colour, to avoid mixing)', 'A clear workspace, aprons on'],
        whatToSay: ['Dip.', 'Dot.', 'Colour.', 'For you!'],
        goal: 'Develop hand-eye coordination through controlled dot placement, and build a giving/sharing moment'
      },
      {
        name: 'Swirl the Frosting',
        description: 'Part 1 — solo swirl: Child uses a popsicle stick to scoop and swirl playdough onto their own cardboard base. Part 2 — big swirl together: Parent places their hand over the child\'s on the stick, and together they make one big joint swirl on a shared larger base, ringing the bell when it\'s done.',
        setup: ['One cardboard cupcake base per child, one larger shared base per pair', 'Small balls of soft rainbow playdough', 'Popsicle sticks / small blunt spreaders', 'Keep playdough portions small and manageable'],
        whatToSay: ['Scoop.', 'Swirl.', 'Round and round.', 'Together!'],
        goal: 'Build wrist rotation through guided tool-based swirling, and shared hand-over-hand coordination'
      },
      {
        name: 'Pom-Pom Sprinkle Stamping',
        description: 'Part 1 — solo stamping: Child dips pom-poms into paint and stamps sprinkle marks onto their cupcake. Part 2 — birthday cheer: Parent and child finish a "birthday cupcake" together, ring the bakery bell three times, and sing a short toddler-safe cheer together while gently clapping hands.',
        setup: ['One paper cupcake cutout per child, one shared "birthday" cupcake per pair', 'Large pom-poms (one per colour)', 'Shallow trays of bright paint', 'Keep pom-poms separated by colour initially'],
        whatToSay: ['Dip.', 'Press.', 'Lift.', 'Hooray!'],
        goal: 'Strengthen whole-hand grasp through press-and-lift dabbing, and build a shared celebratory routine'
      },
      {
        name: 'Sticky Sprinkle Cupcake',
        description: 'Part 1 — solo pressing: Child presses pom-poms onto their own sticky contact-paper cupcake. Part 2 — fill it together: Parent and child work together to fill in any remaining gaps, then hold the finished piece up together, ring the bell, and clap.',
        setup: ['One cupcake-shaped piece of contact paper per child (sticky side out, taped down at the edges)', 'Small bowls of large pom-poms sorted by colour', 'A clear workspace'],
        whatToSay: ['Pick.', 'Press.', 'Stick.', 'We did it!'],
        goal: 'Refine pincer grasp through pressing soft objects onto a resistant surface, and build shared task completion'
      }
    ],
    materials: ['Empty muffin tin / cupcake liners (assorted bright colours)', 'Wooden spoons', 'Large soft pom-poms (assorted bright colours — used for both sprinkles and stamping)', 'Cotton swabs (jumbo / toddler-grip size)', 'Washable paint (bright rainbow colours, in shallow trays)', 'Thick paper pre-cut into cupcake shapes (one per child, one extra per pair)', 'Soft coloured playdough (bright rainbow colours)', 'Popsicle sticks / small blunt spreaders', 'Cardboard cupcake bases (thick, sturdy)', 'Clear contact paper (sticky side out)', 'Small bowls / trays', 'Aprons', 'Bakery bell (a small toddler-safe service bell, or a bell taped to a wooden spoon handle)']
  },
  'Sand Dune Scoop': {
    overview: 'A texture-rich sensory studio exploring dry, kinetic, and taste-safe sand together, with a handmade "desert wind shaker" used to signal transitions and add a whooshing dune-wind sound throughout.',
    freePlay: {
      purpose: 'To gently invite children into sensory exploration through varied sand textures before structured activities begin.',
      setup: [
        'Set up one large surface with three small trays: dry sand, kinetic sand, and taste-safe cloud sand',
        'The desert wind shaker placed nearby for children to notice and tip',
        'Scoops, cups, and small rakes nearby',
        'Towels underneath trays'
      ],
      teacherModels: 'The teacher tips the wind shaker slowly, listening to the whoosh, then sits inside the space and slowly scoops, pours, and presses each sand texture in turn. Parents watch first, copy once, then pause and allow the child to explore.',
      whatToSay: ['Scoop.', 'Feel.', 'Whoosh.', 'Your turn.']
    },
    activities: [
      {
        name: 'Dry Sand Pour & Sift',
        description: 'Part 1 — child pours: Child pours dry sand through a funnel while parent holds the sieve steady underneath. Part 2 — swap roles: Parent and child swap — child now holds the sieve while parent pours, tipping the wind shaker together in between turns.',
        setup: ['One low tray per pair with dry play sand', 'Funnels, sieves, and small pouring cups', 'Towel underneath each tray'],
        whatToSay: ['Pour.', 'Sift.', 'My turn, your turn.', 'Whoosh!'],
        goal: 'Build bilateral coordination through sustained pouring, and practice turn-taking with a parent'
      },
      {
        name: 'Kinetic Sand Mold & Press',
        description: 'Part 1 — solo mold: Child packs kinetic sand into a mold, presses, and flips to reveal a shape. Part 2 — handprint match: Parent and child each press one hand into a flattened patch of kinetic sand side by side, comparing handprint sizes together.',
        setup: ['One low tray per child with kinetic sand, plus a flattened shared patch for handprints', 'Simple sand molds (2–3 per child)', 'Small scoops for packing'],
        whatToSay: ['Press.', 'Pack.', 'Flip.', 'Whose hand is bigger?', 'Look!'],
        goal: 'Develop hand strength and cause-and-effect reasoning, and build shared comparative observation'
      },
      {
        name: 'Cloud Sand Treasure Dig',
        description: 'Part 1 — solo dig: Child digs through cloud sand to find hidden objects. Part 2 — hide and find for each other: Parent hides an object for the child to find, then the child hides one for the parent, taking turns being the "hider" and the "finder," tipping the wind shaker as a "searching" sound.',
        setup: ['One low tray per pair with taste-safe cloud sand', 'Hidden wooden shapes, buttons, or plastic shells tucked inside', 'Small rakes and scoops'],
        whatToSay: ['Dig.', 'Find.', 'Now you hide it!', 'Whoosh!'],
        goal: 'Strengthen tactile discrimination and search persistence, and build shared hide-and-seek play'
      },
      {
        name: 'Build a Dune',
        description: 'Part 1 — solo mound: Child mounds and pats one texture into a small dune. Part 2 — build one together: Parent and child combine all three textures into one larger shared dune, patting and smoothing it together with four hands, tipping the wind shaker over their finished dune at the end.',
        setup: ['All three trays (dry, kinetic, cloud sand) placed side by side, with a larger shared building space', 'One small rolling pin or smooth block per pair', 'A clear shared workspace, aprons on'],
        whatToSay: ['Mound.', 'Pat.', 'Smooth.', 'Together!', 'Whoosh!'],
        goal: 'Build comparative tactile reasoning, and shared collaborative building'
      }
    ],
    materials: ['Dry play sand (large low tray)', 'Funnels, sieves, and small pouring cups', 'Kinetic sand', 'Sand molds (simple shapes — shells, stars, blocks)', 'Small scoops and rakes', 'Taste-safe "cloud sand" (flour + edible oil, or cornstarch + edible oil mix)', 'Hidden large safe objects (wooden shapes, big buttons, plastic shells)', 'Large shallow trays (one per texture, sized for pair use)', 'Rolling pins or smooth wooden blocks (for smoothing)', 'Towels / wipes', 'Aprons', 'Desert wind shaker (a cardboard tube with a few small dowels or toothpicks poked through the middle and dry rice sealed inside — tipped slowly end to end for a whooshing "wind over dunes" sound)']
  },
  'Mix It Up': {
    overview: 'Walk into a giant red-yellow-blue art studio: a block-filled colour table, a huge printing mat, and messy handprint mixing magic. We end with a fun "follow-the-ring" paint trail and crayon-on-colour paper challenge — bright, bold, and totally toddler-proof.',
    activities: [
      {
        name: 'Primary-Colour Block Sensory Table',
        description: 'Big red, yellow and blue foam/plastic blocks to sort, stack, gather and build by colour.',
        whatToSay: ['Red.', 'Yellow.', 'Blue.', 'Stack.'],
        goal: 'Sort and build by colour, and explore simple construction'
      },
      {
        name: 'Plastic Block Printing on the Big Mat',
        description: 'Dip blocks in primary-colour paint trays and stamp, drag and press to make bold tracks, dots and patterns.',
        whatToSay: ['Dip.', 'Stamp.', 'Drag.', 'Again.'],
        goal: 'Create lines, dots and patterns with simple tools'
      },
      {
        name: 'Overlap Hand Impressions (Colour Magic!)',
        description: 'Make a handprint in one colour, then overlap a second colour to watch colours change where they meet.',
        whatToSay: ['Handprint.', 'Overlap.', 'New colour!'],
        goal: 'Spot how colours change when they mix'
      },
      {
        name: 'Red-Yellow-Blue Ring Challenge',
        description: 'Colour on same-colour vs contrast sheets, then finger-paint red, yellow and blue around a bold black ring to practise following a shape.',
        whatToSay: ['Round.', 'Go around.', 'Red, yellow, blue.'],
        goal: 'Practise following a shape and spotting colour contrast'
      }
    ],
    materials: ['Big red, yellow and blue foam/plastic blocks', 'Primary-colour paint in shallow trays', 'A large printing mat and paper', 'Washable paint for handprints', 'Same-colour and contrast sheets', 'Crayons', 'Sheets with a bold black ring', 'Aprons']
  },
  'Petal Bloom Basket': {
    overview: 'A soft, fragrant garden sensory space where children and parents touch, sniff, and arrange real flowers and petals together, with a handmade "bloom bell" marking each blossoming moment.',
    freePlay: {
      purpose: 'To gently invite children into a soft, fragrant garden atmosphere through real petals and flowers before structured activities begin.',
      setup: [
        'Set up a central surface with: small woven baskets filled with large soft petals, a few whole flowers laid out',
        'The bloom bell placed nearby for children to notice and tap',
        'Materials should be spread out neatly so children can see everything and choose what draws them in'
      ],
      teacherModels: 'The teacher picks up a petal, brings it near the nose, sniffs once, then taps the bloom bell gently and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Petal.', 'Smell.', 'Your turn.']
    },
    activities: [
      {
        name: 'Petal Basket Scoop & Sniff',
        description: 'Part 1 — solo scoop: Child scoops petals into their own basket, sniffing each handful. Part 2 — scoop for parent: Child scoops a handful and places it directly into parent\'s cupped hands for parent to sniff and react to, then parent does the same, tapping the bloom bell after each exchange.',
        setup: ['One basket per child', 'Bowls of large soft petals (mixed types)', 'Scoops and small cups'],
        whatToSay: ['Scoop.', 'Smell.', 'For you!'],
        goal: 'Explore textures and scents through hands-on play, and build shared giving and reacting'
      },
      {
        name: 'Petal Press Collage',
        description: 'Part 1 — solo press: Child presses petals onto their own sticky contact paper. Part 2 — shared collage: Parent and child work together on one larger shared sheet, then hold it up to the light together and tap the bloom bell to celebrate the finished piece.',
        setup: ['One piece of contact paper per child, one larger shared piece per pair', 'Bowls of mixed soft petals', 'A clear workspace'],
        whatToSay: ['Pick.', 'Press.', 'Stick.', 'Look together!'],
        goal: 'Refine pincer grasp through pressing petals, and build shared creative admiration'
      },
      {
        name: 'Flower Petal Pull',
        description: 'Part 1 — parent holds, child pulls: Parent holds a whole flower steady while the child gently pulls off petals, dropping them into a basket. Part 2 — swap: Child holds the flower steady for the parent to pull a petal, then they take turns back and forth until the flower is bare.',
        setup: ['A few whole flowers with soft, easy-to-pull petals (daisies or similar work well)', 'One basket per pair', 'A clear workspace'],
        whatToSay: ['Pull.', 'Petal.', 'My turn, your turn.', 'Again.'],
        goal: 'Build pincer grasp and hand strength, and practice cooperative turn-taking'
      },
      {
        name: 'Petal Puddle & Splash',
        description: 'Part 1 — solo splash: Child floats whole flowers and scatters petals into a shallow tray of water, pushing them under and watching them pop back up. Part 2 — shared colour crush: Parent and child choose a few vibrant petals (like marigolds or red roses) together, drop them into a small bowl of water, and use a wooden spoon or bare fingers to crush and squeeze them, watching the water change colour. They tap the bloom bell together when the "magic flower juice" is ready.',
        setup: ['Shallow plastic or metal trays filled with a thin layer of lukewarm water (one per pair)', 'Small empty bowls and short wooden spoons or blunt wooden pestles', 'Fresh whole flowers and highly pigmented petals (marigolds, bright roses, or hibiscus)', 'A small towel nearby for quick hand wipes'],
        whatToSay: ['Float.', 'Push.', 'Squeeze.', 'Change!'],
        goal: 'Explore buoyancy, water resistance, and natural colour release through tactile crushing, while building shared discovery'
      }
    ],
    materials: ['Large soft flower petals (roses, marigolds — pesticide-free)', 'A few whole soft-stemmed flowers with easy-to-pull petals (daisies or similar)', 'Small woven baskets (one per child, one shared per pair)', 'Shallow trays', 'Clear contact paper', 'Scoops & small bowls', 'Two to three distinct types of flowers/petals (for sorting)', 'Bloom bell (a small bell sewn or taped into the center of a large felt flower shape, tapped or shaken to make a soft "bloom" chime)']
  },
  'Tick Tock Mouse': {
    overview: 'A playful music and storytelling playdate built around "Hickory Dickory Dock" and "I\'m a Little Cuckoo Clock," using rice-bottle gear shakers, a paper-plate clock tambourine, a wooden spoon chime, and a parent-operated cuckoo whistle.',
    freePlay: {
      purpose: 'To gently invite children into music and storytelling through ticking sounds, a soft toy mouse, and body percussion before structured activities begin.',
      setup: [
        'Large cardboard clock face displayed at child eye level, with a soft toy mouse resting near the top',
        'Soft floor mats arranged in a circle',
        'A small basket of rice-bottle shakers and the paper-plate clock tambourine',
        'One real wind-up timer placed nearby, ticking softly'
      ],
      teacherModels: 'The teacher holds the timer near their ear, listens, then pats "tick-tock" on their knees. The teacher shakes the paper-plate clock tambourine once and pauses. Parents watch first, copy once, then pause and allow the child to respond.',
      whatToSay: ['Tick.', 'Tock.', 'Mouse.', 'Your turn.']
    },
    activities: [
      {
        name: 'Listen for the Tick (Body Percussion)',
        description: 'Part 1 — solo listen and pat: Children hold a timer to their ear, then pat "tick-tock" on their own knees. Part 2 — patty-cake tick-tock: Parent and child face each other and pat the tick-tock rhythm onto each other\'s hands, patty-cake style.',
        setup: ['2–3 real wind-up timers (battery covers secured)', 'Children seated with parents in a circle'],
        whatToSay: ['Listen.', 'Tick-tock.', 'Pat with me!', 'Again.'],
        goal: 'Make a sound and hear what happens, and build shared rhythmic play'
      },
      {
        name: 'Hickory Dickory Dock Rhyme & Climb',
        description: 'Part 1 — mouse climbs the tower: Children recite the rhyme while moving a soft toy mouse up a soft-block tower, and the teacher strikes the wooden spoon & lid "chime" once for "the clock struck one." Part 2 — child climbs the parent tower: Child climbs gently into parent\'s lap or up parent\'s braced legs as the "clock tower," then parent lifts their arms up like the clock striking one (teacher chimes again), and child "runs down" by sliding off parent\'s lap.',
        setup: ['One low soft-block tower or small step per 2–3 children', 'One soft toy mouse per child', 'Wooden spoon & pot lid (teacher-held, struck once per "strike" moment)'],
        whatToSay: ['Hickory dickory dock.', 'Climb up me!', '(chime!)', 'Down you go!', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes, and build physical trust and closeness'
      },
      {
        name: 'Mouse Scurry & Freeze (Rice Shakers)',
        description: 'Part 1 — solo scurry: Children scurry on hands and knees to a shaker rhythm, freezing on cue. Part 2 — chase and hug freeze: Parent gently "chases" the child in a scurry, and on "freeze," they catch up and share a quick hug before scurrying again.',
        setup: ['One rice-bottle shaker per child', 'Open movement space, soft mats down', 'Optional grey/brown scarves tucked at the waist as "tails"'],
        whatToSay: ['Scurry, scurry.', 'Tick-tock, stop!', 'Caught you! Freeze hug!', 'Again.'],
        goal: 'Move to sounds and simple cues, and build playful physical bonding'
      },
      {
        name: "I'm a Little Cuckoo Clock (Parent-Child Sway & Pop)",
        description: 'Part 1 — parent leads the sway: Parent holds child facing them, swaying together on "tick tock, tick tock, I\'m a little cuckoo clock," popping up together on "one o\'clock" — teacher sounds the cuckoo whistle at this exact moment. Part 2 — child leads the sway: Roles reverse — child (with guidance) tries leading the sway motion, giggling through the whistle-cued "cuckoo!" pop-up moment again.',
        setup: ['Open floor space, parents and children facing each other', 'Teacher holds the cuckoo slide whistle, sounding it only at the "cuckoo" moment'],
        whatToSay: ['Tick tock, tick tock.', '(cuckoo!)', 'Now you lead!', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes, and build a warm, reciprocal closing bonding moment'
      }
    ],
    materials: ['Large cardboard or paper clock face (with a brass-fastener movable hand)', 'Soft toy mouse (one per child if possible)', 'Real wind-up kitchen timers or large-tick clocks (2–3, battery covers secured)', 'Rice-bottle "gear" shakers (small sealed bottles filled with rice or beads)', 'Paper-plate clock tambourine (two paper plates stapled together with a few bells inside, decorated as a clock face with a drawn hour hand)', 'Wooden spoon & metal pot lid "chime" (struck together for the "one o\'clock" strike moment)', 'Cuckoo slide whistle or small bird-call whistle (parent-operated only — not shared or mouthed by children)', 'Soft mats, arranged in a circle', 'Low soft-block "clock tower" or small step/ramp', 'Grey or brown scarves (for mouse tails, optional)']
  },
  'The Very Messy Dino': {
    overview: 'A gloriously messy prehistoric world where little hands tear, scrunch, squish and paint. Children explore all kinds of textures — crinkly paper, squishy mud, smooth stones — and paint their very own dino egg to take home.',
    activities: [
      {
        name: 'Dino Nest',
        description: 'Scoop, scrunch and roll crunchy torn paper, paper balls and smooth stone "eggs," building a cosy dino nest together.',
        whatToSay: ['Scoop.', 'Scrunch.', 'Roll.'],
        goal: 'Explore textures with safe materials and build together'
      },
      {
        name: 'Squishy Dino Mud',
        description: 'Tear paper into tubs of water, then squeeze and mash the soft, soggy paper — feeling it turn to prehistoric mud.',
        whatToSay: ['Tear.', 'Squeeze.', 'Squishy.'],
        goal: 'Explore the change from dry to wet and squishy'
      },
      {
        name: 'Muddy Dino Colours',
        description: 'Drip and swirl black and white paint into muddy greys, mixing with hands and tools and watching the shades change.',
        whatToSay: ['Drip.', 'Swirl.', 'Mix.'],
        goal: 'Mix colours and create marks and patterns'
      },
      {
        name: 'Paint a Dino Egg',
        description: 'Mix your own shades with your fingers and paint a smooth stone into a dino egg — a little keepsake to take home.',
        whatToSay: ['Mix.', 'Paint.', 'My egg!'],
        goal: 'Paint a keepsake and try simple art tools'
      }
    ],
    materials: ['Crinkly / torn paper and paper balls', 'Shallow tubs of water', 'Smooth stones (dino "eggs")', 'Black and white washable paint', 'Simple tools (spatulas / spoons)', 'Aprons']
  },
  'Welcome to the Circus': {
    overview: 'A big-top movement playdate combining hands-on tasks — tightrope balance, scarf juggling, an animal parade, and a circus swing — with three songs used as extensions: "Wobbly Clown Dance Song," "I Like to Move It," and "Dance Like a Circus Trapeze Artist."',
    freePlay: {
      purpose: 'To gently invite children into a big-top atmosphere through soft juggling scarves and circus visuals before structured activities begin.',
      setup: [
        'Juggling scarves scattered loosely on the floor',
        'Soft toy lion and elephant placed nearby',
        'Small hand bell displayed for children to notice and ring'
      ],
      teacherModels: 'The teacher picks up a scarf, tosses it gently in the air, and catches it, then pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Circus.', 'Scarf.', 'Ring!', 'Your turn.']
    },
    activities: [
      {
        name: 'Tightrope Twirl & Wobbly Clown Wobble',
        description: 'Part 1 — solo walk: Child walks slowly along the taped tightrope line, arms out for balance. Part 2 — parent-supported twirl: Parent holds both of the child\'s hands and helps them balance along the line, pausing halfway for a gentle supported twirl before continuing to the end. Part 3 — song extension: Once off the tightrope, the pair shakes off the concentration with a silly wobble dance to "Wobbly Clown Dance Song," wobbling and freezing together in funny poses.',
        setup: ['A long strip of tape (or low balance beam) laid across the floor', 'Open space on either side for safe stepping off', 'Speaker ready for Part 3 ("Wobbly Clown Dance Song")'],
        whatToSay: ['Walk the line.', 'Balance.', 'Twirl!', 'Now wobble!'],
        goal: 'Move the whole body with balance and coordination, and build shared physical trust'
      },
      {
        name: 'Juggling Scarf Toss',
        description: 'Part 1 — solo toss: Child tosses a light scarf up and tries to catch it or watch it float down. Part 2 — toss to each other: Parent and child stand close and toss a scarf back and forth between them, calling "up!" and "catch!" each time.',
        setup: ['2–3 light juggling scarves per pair', 'Open standing space, close together for easy tossing', 'A clear floor area in case scarves drift'],
        whatToSay: ['Toss!', 'Up.', 'Catch!', 'Again.'],
        goal: 'Develop hand-eye coordination and visual tracking, and build shared turn-based play'
      },
      {
        name: 'Lion Roar & Elephant Stomp Parade',
        description: 'Part 1 — solo animal moves: Children take turns being a "leaping lion" (crawling and roaring) and a "dancing elephant" (stomping slowly, arms swinging like a trunk). Part 2 — parade together: Parent and child join hands and parade around the room as their chosen animal, roaring or stomping together on cue, switching animals when the teacher rings the bell. Part 3 — song extension: The whole group parades together to "I Like to Move It" as an energetic finale lap, mixing in animal moves with the song\'s dance moves.',
        setup: ['Open movement space', 'Soft toy lion and elephant or simple ear/mask props (optional)', 'Teacher rings the bell to cue animal switches', 'Speaker ready for Part 3 ("I Like to Move It")'],
        whatToSay: ['Lion, roar!', 'Elephant, stomp!', 'Parade together!', 'Move it!'],
        goal: 'Sing-and-act familiar songs and rhymes, and build shared imaginative animal play'
      },
      {
        name: 'Circus Swing Sway',
        description: 'Part 1 — teacher demo with doll: Teacher holds a soft doll and gently sways/swings it side to side and in a small circle, showing 2–3 simple variations parents can try. Part 2 — parent and child sway together: Parents choose whichever variation suits their child and comfort level — swaying hands side to side, holding the child close and swaying together, or a gentle lift-and-sway. Part 3 — song: The sway is set to "Dance Like a Circus Trapeze Artist," following its reach-and-sway actions as the session\'s calm closing number.',
        setup: ['One soft doll for the teacher\'s demo', 'Open floor space, soft mats down', 'Speaker playing "Dance Like a Circus Trapeze Artist" throughout this activity'],
        whatToSay: ['Sway.', 'Reach high!', 'Round and round.', 'Your way, together.'],
        goal: 'Move to music with simple cues, and build a warm, low-pressure closing bonding moment'
      }
    ],
    materials: ['A long strip of tape or a low balance beam (for the "tightrope")', 'Light juggling scarves (2–3 per child, oversized and lightweight)', 'Soft toy lion and elephant, or simple animal masks/ears (optional)', 'Small hand bell (for cues)', 'One soft doll (for teacher demonstration)', 'Soft mats for the edges of the space', 'Speaker (for all three songs)']
  },

  'Penguin Waddles': {
    overview: `A movement playdate exploring four different ways to move like a penguin — dancing and freezing to music, waddling an egg to the nest, sliding on the ice, and chasing slippery fish. The energy builds and then winds down into a warm huddle.`,
    bigGoals: `move, climb and balance using the whole body · move to sounds and simple cues · practise little hand and finger control`,
    freePlay: {
      purpose: `To gently invite children into the penguin theme through cold and smooth polar textures before the big movement begins.`,
      setup: [
        `Lay out white fleece "snow", crinkly foil "ice", smooth blue satin "sea" and a sealed cold water bottle to touch`,
        `Scatter a few felt fish to find among them`,
        `All items large and safe; the cold bottle stays sealed`,
        `Parents describe the textures and temperatures as children explore`,
      ],
      teacherModels: `The teacher touches the cold bottle, says "brrr — cold ice," strokes the smooth "sea," and pauses. Parents watch first, copy once, then pause and let the child explore the textures.`,
      whatToSay: [`Cold.`, `Smooth.`, `Brrr.`, `Your turn.`],
    },
    activities: [
      {
        name: `Penguin Dance & Freeze`,
        description: `Children dance along to the penguin song, copying the growing set of moves, and freeze each time the music stops.`,
        setup: [
          `Open, clear floor space`,
          `Play Penguin Dance by Jack Hartmann (https://www.youtube.com/watch?v=uf0uKmKwnKs)`,
          `Parents dance beside their child and freeze with them so the stop is modelled`,
        ],
        whatToSay: [`Dance.`, `Waddle.`, `Freeze.`, `Again.`],
        goal: `Move to sounds and simple cues (start / stop)`,
        ifNotReady: `parent holds the child's hands and waddles with them; freezing is optional.`,
        ifReadyForMore: `the child leads a "March of the Penguins" line for the group to follow.`,
      },
      {
        name: `Waddle to the Nest`,
        description: `Children carry their egg, waddle like a penguin to the nest, tuck it in, and sit down gently to keep it warm.`,
        setup: [
          `One beanbag "egg" per child; a "nest" a short waddle away, with the path cleared`,
          `Children hold the egg in both hands or hug it to the tummy, waddle with flat penguin arms and little side-to-side steps, place it in the nest, then squat or sit beside it`,
          `No balancing on the feet — carrying and waddling is the task`,
        ],
        whatToSay: [`Egg.`, `Waddle.`, `Nest.`, `Sit.`, `Warm.`],
        goal: `Move, climb and balance using the whole body (waddling gait and squatting)`,
        ifNotReady: `parent waddles alongside holding the child's hand; just carrying and sitting is plenty.`,
        ifReadyForMore: `gently roll the egg along the floor to the nest with both hands (penguins roll their eggs!), then sit beside it.`,
      },
      {
        name: `Slide & Swim on the Ice`,
        description: `Children lie on the "ice" and slide on their tummies, then flap their wings and "dive in to swim."`,
        setup: [
          `A smooth mat or sheet as the ice; bare feet or grippy socks, no loose socks`,
          `Short slides on the soft mat only`,
          `Sing I'm a Little Penguin to the tune of I'm a Little Teapot (https://www.youtube.com/watch?v=eDHE6J9auSA): "I'm a little penguin, black and white… I can't fly but I love to swim, so I flap my wings and dive right in!"`,
        ],
        whatToSay: [`Slide.`, `Whoosh.`, `Flap.`, `Swim.`],
        goal: `Move the whole body (core and crawling)`,
        ifNotReady: `parent gently slides the child along the mat a short way.`,
        ifReadyForMore: `the child slides, then "swims" across the floor flapping both arms before standing up.`,
      },
      {
        name: `Slippery Fish Chase`,
        description: `The fish are swimming away across the ice! Children waddle and slide after them, scoop them up, and bring their catch home to the family huddle.`,
        setup: [
          `Scatter felt fish on the blue-cloth "sea"; a grown-up gently slides a fish along the floor by hand so it "swims away" for the child to chase and grab — no strings or ribbons (a trip and tangle risk at this age)`,
          `One shared basket as the "catch"`,
          `Part 2 (with parent): everyone huddles in close "to share the catch and keep warm," the child snuggling into the parent's lap for a gentle rock while they count the fish together`,
          `Finish with a water break "after all that waddling"`,
        ],
        whatToSay: [`Swim.`, `Chase.`, `Catch it!`, `Home.`, `Huddle.`],
        goal: `Move the whole body to chase and grasp, then wind down together`,
        ifNotReady: `the grown-up holds a fish still or slides it slowly for an easy grab.`,
        ifReadyForMore: `the child chases and catches two fish, or picks each one up with a neat pinch before dropping it in the basket.`,
      },
    ],
    materials: [
      `Beanbags or small soft balls (the "eggs" — one per child)`,
      `Smooth mat, gym mat or sheet (the sliding "ice")`,
      `Large felt fish`,
      `Blue cloth (the "sea")`,
      `A "nest" — cushion, basket or taped floor circle`,
      `Speaker for music`,
      `Icy-world touch materials for Free Play (white fleece "snow", crinkly foil "ice", smooth blue satin "sea", a sealed cold water bottle)`,
    ],
  },
  'Taco Party Playdate': {
    overview: `A hands-on taco party where children make colourful fillings, mash pretend guacamole, decorate their own tacos and create bright Spanish hats. Tear, squish, scoop, stick and decorate through a playful little fiesta.`,
    bigGoals: `explore different textures · sort and choose colours · decorate and create with shapes and patterns`,
    freePlay: {
      purpose: `To gently invite children into the taco kitchen through lots of different textures and pretend cooking before structured activities begin.`,
      setup: [
        `Set up a few "stations" so children can move to whatever draws them in:`,
        `Dry corn tray — a shallow tray of dry polenta or cornmeal (the "flour") with scoops, cups and small pots to run hands through`,
        `Tissue "cheese" basket — yellow tissue paper to scrunch, tear and sprinkle, plus a couple of soft squishy "tomatoes" to squeeze`,
        `Taco stand — empty pots, pans, wooden spoons, small plates and felt vegetables to stir, "cook" and serve to a grown-up`,
        `Cool crinkle corner — smooth foil "wraps" and crinkly cellophane to crunch and fold`,
        `Keep quantities generous and everything larger than a mouth; damp cloth and wipes nearby`,
        `Invite, don't insist — a child who prefers to watch may simply look`,
      ],
      teacherModels: `The teacher moves slowly between two stations — runs a hand through the dry corn and lets it fall, then scrunches a piece of tissue close to the ear to hear it — and pauses. Parents watch first, copy once, then let the child explore whichever station draws them.`,
      whatToSay: [`Feel.`, `Soft.`, `Crunchy.`, `Cook.`, `Your turn.`],
    },
    activities: [
      {
        name: `Make Colourful Taco Fillings`,
        description: `Rip and tear colourful paper into lettuce, cheese and other taco fillings. Sort them into bowls and get the taco kitchen ready!`,
        setup: [
          `Pre-snip the edges of each sheet so it tears easily`,
          `Children pull and shred strips into their bowl — yellow "cheese", green "lettuce"`,
          `Supervise so pieces stay out of mouths`,
        ],
        whatToSay: [`Rip.`, `Shred.`, `Small.`, `Fill.`],
        goal: `Explore different textures (dry, papery) & notice the colours are different`,
        ifNotReady: `parent holds the top edge so the child just pulls down to tear.`,
        ifReadyForMore: `the child shreds into two separate colour piles.`,
      },
      {
        name: `Pretend Guacamole`,
        description: `Mash and squish soft green dough to make pretend guacamole. Find the hidden "avocado stones", scoop them out and mix it all up.`,
        setup: [
          `A ball of soft light-green dough per child on an individual mat, with a small bowl and a child-safe masher or fork`,
          `Hide two or three "stones" (large wooden beads or smooth pebbles, all bigger than a mouth) in each ball to find and pull out first`,
          `Children squish with hands, mash with the fork, and spread it smooth`,
          `(Messier option: light-green cloud dough or a green cornflour-and-oil mash, made fresh — closer to the real squish)`,
        ],
        whatToSay: [`Squish.`, `Stone — out!`, `Mash.`, `Smooth.`],
        goal: `Explore different textures (soft, squishy, smooth)`,
        ifNotReady: `parent presses the child's hands into the dough to squish together; finding the stone is enough.`,
        ifReadyForMore: `the child mashes until fully smooth, then scoops a spoonful into their taco shell.`,
      },
      {
        name: `Taco Decoration`,
        description: `Pick your fillings and decorate your taco. Add lettuce, cheese and guacamole, then fold it up to make your own colourful taco creation.`,
        setup: [
          `Felt taco shells, plates, and all the gathered fillings`,
          `Children choose their fillings, add them inside and fold the shell over into their own taco creation`,
          `Fillings all larger than a mouth`,
        ],
        whatToSay: [`Pick.`, `Add.`, `Fold.`, `Yours!`],
        goal: `Notice differences in food and nature (sorting and choosing fillings)`,
        ifNotReady: `parent holds the shell open while the child drops fillings in.`,
        ifReadyForMore: `the child names each filling as it goes in.`,
      },
      {
        name: `Spanish Hats`,
        description: `Decorate a bright fiesta hat with colourful shapes, patterns and stickers. Add your own details, put it on and get ready for the taco party!`,
        setup: [
          `A plain bright fiesta hat (a paper cone or party hat) per child`,
          `Bowls of colourful paper shapes, patterns and easy-peel stickers to choose from`,
          `Children stick and decorate, then pop the hat on when they're done`,
          `All pieces larger than a mouth; a little glue dot or tape ready for grown-ups`,
        ],
        whatToSay: [`Stick.`, `Pattern.`, `Colour.`, `Wear it!`],
        goal: `Decorate and create with colours, shapes and patterns`,
        ifNotReady: `parent peels the stickers and the child presses them on wherever they like.`,
        ifReadyForMore: `the child makes a repeating pattern or names the shapes and colours.`,
      },
    ],
    materials: [
      `Soft coloured paper or tissue (yellow, green, red) for tearing into fillings`,
      `Light-green soft playdough (the pretend guacamole), plus a few large wooden beads or smooth pebbles as "avocado stones", and a small spoon/scoop`,
      `Child-safe mashers or forks`,
      `Folded felt taco shells`,
      `Large felt vegetables and cheese strips (all bigger than a mouth)`,
      `Small plates and bowls, wooden spoons, pretend pots and pans`,
      `Dry polenta or cornmeal, squishy "tomatoes", foil/cellophane (for Free Play)`,
      `Plain bright fiesta hats (paper cones or party hats), plus colourful paper shapes, patterns and easy-peel stickers to decorate`,
    ],
  },
  'Paw Patrol': {
    overview: `An animal-tracks art studio where children make marks with different homemade tools — rolling bumpy tracks, stamping paw pads with cup rims, dotting claws with Q-tips, and walking animals through a muddy trail. Children's marks are left exactly as they make them.`,
    bigGoals: `spot colours through hands-on play · try simple art tools · create lines, dots and patterns`,
    freePlay: {
      purpose: `To gently invite children into the space through the DIY tools and tactile materials before structured activities begin.`,
      setup: [
        `Set out the DIY rollers, cups, bottle caps, Q-tips and dry animal figures on paper — no paint yet`,
        `Children handle the tools, roll them, and press them on the dry paper to feel the shapes`,
        `Materials spread out neatly so children can choose what draws them in`,
      ],
      teacherModels: `The teacher slowly rolls a bumpy DIY roller across the paper, presses a cup rim down to leave a ring, and pauses. Parents watch first, copy once, then pause and let the child try.`,
      whatToSay: [`Look.`, `Roll.`, `Bumpy.`, `Your turn.`],
    },
    activities: [
      {
        name: `Rolling Animal Tracks`,
        description: `Children dip a DIY textured roller in paint and roll it across their paper to make long bumpy "tracks."`,
        setup: [
          `Trays of paint and the homemade textured rollers (bubble-wrap or yarn-wrapped tubes)`,
          `One sheet of thick paper per child`,
          `Children dip and push the roller — a big whole-arm movement — leaving continuous tracks`,
        ],
        whatToSay: [`Dip.`, `Roll.`, `Track.`, `Again.`],
        goal: `Try simple art tools & create patterns`,
        ifNotReady: `parent puts a hand over the child's to push the roller together.`,
        ifReadyForMore: `the child rolls two different textured rollers and points to which tracks each one made.`,
      },
      {
        name: `Paw Pads with Cup Rims`,
        description: `Children dip cup rims and bottle caps in paint and stamp rings and circles to build up animal "paw pads."`,
        setup: [
          `Shallow plates of paint; plastic cups (dip the rim) and bottle caps (dip the open end) in a few sizes`,
          `Children press the rim down to leave a ring, and caps for small pads, grouping them into paw shapes`,
          `Wipe between colours`,
        ],
        whatToSay: [`Dip.`, `Press.`, `Ring.`, `Pad.`],
        goal: `Try simple art tools & spot colours through hands-on play`,
        ifNotReady: `parent holds the cup and the child presses it down together.`,
        ifReadyForMore: `the child stamps a big pad and small toe pads around it to make a whole paw.`,
      },
      {
        name: `Q-tip Claws & Spots`,
        description: `Children use Q-tips to dot claws, spots and dotty fur onto and around their paw prints.`,
        setup: [
          `Small pots of paint and bundles of Q-tips (several rubber-banded together makes bold dot clusters; singles for fine dots)`,
          `Children dab dots — sharp claws at the tips of pads, spots across the page`,
          `Fresh Q-tips as needed`,
        ],
        whatToSay: [`Dot.`, `Claws.`, `Spots.`, `More.`],
        goal: `Create lines, dots and patterns`,
        ifNotReady: `parent guides one Q-tip to make a few dots.`,
        ifReadyForMore: `the child makes a line of dots "walking" in one direction like a track.`,
      },
      {
        name: `The Muddy Paw Trail (group)`,
        description: `Children walk toy animals through paint and press them across a long shared "path," adding their own cup-rim and knuckle paw pads alongside to make one big muddy trail.`,
        setup: [
          `A long paper roll taped down the floor as the "path"`,
          `Trays of brown/earthy paint at intervals; plastic animals to dip feet and "walk," plus cups and fingers for extra pads`,
          `Children move along the roll adding tracks together; wipe station at the end`,
        ],
        whatToSay: [`Walk.`, `Muddy.`, `Tracks.`, `Together.`, `Stop.`],
        goal: `Create lines, dots and patterns & spot colours through hands-on play`,
        ifNotReady: `parent helps the child "walk" one animal a few steps along the path.`,
        ifReadyForMore: `the child follows the trail to the end and names which animal made which tracks.`,
      },
    ],
    materials: [
      `Non-toxic, taste-safe washable paint`,
      `Soft playdough (optional Free Play texture)`,
      `DIY textured rollers — cardboard tubes or an old rolling pin wrapped in bubble wrap, or with chunky yarn/foam shapes glued on and banded (make in advance)`,
      `Plastic cups and bottle caps (for stamping rims and circles)`,
      `Q-tips / cotton buds (bundles and singles)`,
      `Small plastic animal figures`,
      `Low trays / shallow plates for paint`,
      `Thick paper (one sheet per child)`,
      `One long paper roll for the group trail`,
      `Wipes, towel, smocks`,
    ],
  },
  'The Tiger Who Came to Tea': {
    overview: `A music and storytelling playdate built around a very hungry tiger and a special tea party. Children explore pouring, rhythm, pretend play, and movement through hands-on tea stations and crafting signature teacup shakers.`,
    freePlay: {
      purpose: `To gently invite children into music and storytelling through teatime props, tiger visuals, and simple sound-makers before structured activities begin.`,
      setup: [
        `Set up soft floor mats in a circle`,
        `Provide a low table or mat set up with empty teapots, cups, soft play food, one tiger puppet, and one pre-made teacup shaker`,
      ],
      teacherModels: `The teacher sits and quietly pours from an empty teapot into a cup, picks up the teacup shaker, shakes it once, and takes a pretend sip. Parents watch first, copy once, then pause and allow the child to respond.`,
      whatToSay: [`Pour.`, `Tea.`, `Shake.`, `Your turn.`],
    },
    activities: [
      {
        name: `Tiger's Tea Party (Water Pouring)`,
        description: `Children pour water from small teapots into cups, exploring the sensory feel and the everyday sounds of a bustling tea party.`,
        setup: [
          `One shallow water tray per child, small teapots with water, plastic teacups, and towels underneath`,
        ],
        whatToSay: [`Pour.`, `Splash.`, `Full.`, `Again.`],
        goal: `Copy everyday sounds`,
      },
      {
        name: `Signature Instrument: Teacup Shakers`,
        description: `Children scoop rice or beans into their teacups, seal them, and explore the new sounds they've created by shaking their "tea."`,
        setup: [
          `One teacup and lid per child, small bowls of dry rice, scoops, and tape to secure lids. Keep bowls half-filled so it doesn't spill instantly`,
        ],
        whatToSay: [`Scoop.`, `Fill.`, `Seal.`, `Shake.`, `Listen.`],
        goal: `Make sounds and hear what happens`,
      },
      {
        name: `Interactive Story with the Hungry Tiger`,
        description: `Read the story while bringing the tiger puppet around the circle. Children use their new teacup shakers to make chomping, gulping, and drinking sounds every time the tiger eats or drinks.`,
        setup: [
          `The Tiger Who Came to Tea book, tiger puppet handled by the teacher, children holding shakers in a circle`,
        ],
        whatToSay: [`Tiger.`, `Hungry.`, `Eat.`, `Gulp.`, `Shake.`],
        goal: `Sing and act familiar songs and rhymes`,
      },
      {
        name: `Tiger Prowl and Freeze Dance`,
        description: `Children move like tigers — creeping softly, stomping loudly, and freezing when the music stops, using their whole bodies to express the story.`,
        setup: [
          `Open movement space, speaker playing a playful prowling beat, parents standing beside their child`,
        ],
        whatToSay: [`Creep.`, `Soft.`, `Stomp.`, `Loud.`, `Freeze.`, `Again.`],
        goal: `Sing and act familiar songs and rhymes`,
      },
    ],
    materials: [
      `The Tiger Who Came to Tea book`,
      `Tiger hand puppet or soft toy`,
      `Plastic or sturdy paper teacups with secure lids`,
      `Dry rice or beans`,
      `Scoops and small bowls`,
      `Small, child-sized teapots or pouring jugs`,
      `Shallow water trays and towels`,
      `Soft play food (pretend cakes, buns, sandwiches)`,
      `Floor mats`,
      `Speaker for background music`,
    ],
  },
  'Dust & Swirl': {
    overview: 'An exploratory art session where toddlers discover textures through dust, powder, and swirling movements. Children use funnels, flour, and finger painting to create patterns and explore visual contrasts.',
    freePlay: {
      purpose: 'To spark curiosity and invite children into the space through abundant, attractive materials.',
      setup: [
        'Set up one large surface with wide bowls of dry flour, scoops, cups, funnels, sieves, shredded paper, and clear bottles.',
        'Materials should be spread out neatly so children can see everything and choose what draws them in.'
      ],
      teacherModels: 'The teacher sits inside the play space and slowly scoops, pours, and fills. The teacher moves hands clearly and calmly. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Look.', 'Pour.', 'Fill.', 'Your turn.', 'Again.', 'Slow.']
    },
    activities: [
      {
        name: 'Flour Funnel Table',
        description: 'Provide a bowl of dry flour, a funnel, and a container to each child. Children pour flour through the funnel.',
        setup: ['One funnel + one bowl + one container per child', 'Keep flour bowls half-filled so it doesn\'t spill instantly'],
        whatToSay: ['Wow! The flour falls downnnn.', '(Raise funnel) Up, up, up…', '(Pour) It falls downnnn.', '(Lower funnel) Down, down, down…'],
        goal: 'Try simple art tools'
      },
      {
        name: 'Flour & Colour Bowl Drip Play',
        description: 'Offer thick flour paste on paper. Children swirl, drag, and spread paste using fingers.',
        setup: ['One paper per child', 'One bowl of thick paste per child', 'Keep the paste thick, not watery'],
        whatToSay: ['Round and round.', 'Swirl.', 'Slow.'],
        goal: 'Create lines, dots, and patterns'
      },
      {
        name: 'Black & White Circle Marks',
        description: 'Provide two kinds of circle sheets — white sheet with bold black circle and black sheet with bold white circle. Children finger-paint along and around the circle.',
        setup: ['Two sheet types per child (one black, one white)', 'Draw circles using permanent marker', 'Paint bowls contain primary colours mixed with flour slurry', 'Fingers only'],
        whatToSay: ['Round.', 'Go around.', 'Again.'],
        goal: 'Create lines, dots, and patterns'
      },
      {
        name: 'Stuff the Bottle: Contrast Bits',
        description: 'Children pick up paper bits and push them into clear bottles. They stuff, shake, and watch patterns build inside.',
        setup: ['Clear bottles standing open', 'Shredded black and white paper bits in wide bowls', 'Coloured paper shred in separate bowls', 'Add coloured stickers on bottles for matching'],
        whatToSay: ['Match.', 'In.', 'More.'],
        goal: 'Spot colours through hands-on play'
      }
    ],
    materials: ['Dry flour', 'Funnels', 'Bowls & containers', 'Thick flour paste', 'Paper (black & white)', 'Permanent markers', 'Clear bottles', 'Shredded paper bits', 'Colour stickers']
  },
  'Messy Kitchen': {
    overview: 'A sensory-rich experience using kitchen materials for exploration and discovery. Children explore textures through pretend cooking, clay cutting, and soup-making activities.',
    freePlay: {
      purpose: 'To gently invite children into sensory exploration through familiar "kitchen-like" materials before structured activities begin.',
      setup: [
        'One large surface with: dry pasta, bowls, cups, ladles, spoons, soft clay lumps, empty pots and containers, pretend food toys',
        'Materials are spread out neatly with plenty of quantity so children can see, touch, and choose.'
      ],
      teacherModels: 'The teacher sits inside the space and quietly scoops, pours, taps, and stirs. Movements are slow and clear. Parents watch first, copy once, then pause and allow the child to explore.',
      whatToSay: ['Scoop.', 'Pour.', 'Stir.', 'Your turn.']
    },
    activities: [
      {
        name: 'Kitchen Prep Sensory Bin',
        description: 'Children pluck yarn pieces and pom poms using tongs or fingers and drop them into cups.',
        setup: ['One bin per child', 'Yarn pieces + pom poms mixed together', 'Tongs / tweezers', 'Empty cups or bowls'],
        whatToSay: ['Pick.', 'Drop.', 'Soft.'],
        goal: 'Explore textures with safe materials'
      },
      {
        name: 'Pasta Painting with Spoons',
        description: 'Children dip pasta into paint using spoons and drop or spread it on paper like "cooking".',
        setup: ['Large paper sheets', 'Bowls of washable paint', 'Cooked pasta (large shapes)', 'Spoons only (no fingers here)'],
        whatToSay: ['Scoop.', 'Drop.', 'Spread.'],
        goal: 'Explore textures with safe materials'
      },
      {
        name: 'Clay Carrot Cutting',
        description: 'Children press and "slice" soft clay carrots using safe cutters.',
        setup: ['Soft clay rolled into carrot shapes', 'Laminated boards', 'Safe plastic cutters'],
        whatToSay: ['Press.', 'Cut.', 'Hard.'],
        goal: 'Notice simple sensory differences (hard/soft)'
      },
      {
        name: 'Veggie Soup Sensory Pot',
        description: 'Children scoop, stir, pour, and "serve" pretend veggie soup.',
        setup: ['Large tub with coloured water', 'Pasta + plastic vegetables', 'Ladles, cups, bowls'],
        whatToSay: ['Stir.', 'Pour.', 'Hot.'],
        goal: 'Gently introduce new smells and tastes through pretend cooking'
      }
    ],
    materials: ['Dry pasta shapes', 'Bowls & cups', 'Ladles & spoons', 'Soft clay', 'Plastic cutters', 'Yarn pieces', 'Pom poms', 'Tongs', 'Washable paint', 'Plastic vegetables']
  },
  'Brown Bear Beats': {
    overview: 'A musical journey inspired by the classic book "Brown Bear, Brown Bear" with rhythm and movement. Children explore sound, story, and movement through puppets, tambourines, and freeze dancing.',
    freePlay: {
      purpose: 'To gently invite children into music and story through familiar animal pictures, sounds, and simple instruments before structured activities begin.',
      setup: [
        'Prepare and display Brown Bear animal pictures: Brown Bear, Red Bird, Yellow Duck, Blue Horse, Green Frog, Purple Cat, White Dog',
        'Print one clear picture of each animal (A4 or A5 size), use bold colours, simple illustrations, laminate if possible',
        'Soft floor mats in a circle',
        'One small basket with simple sound-makers (shakers / bells / one tambourine)'
      ],
      teacherModels: 'The teacher sits in the circle and quietly points to one animal picture, taps or shakes a sound-maker once. Movements are slow and repeated. Parents watch first, copy once, then pause and allow the child to respond.',
      whatToSay: ['Tap.', 'Shake.', 'Bear.', 'Your turn.']
    },
    activities: [
      {
        name: 'Puppet Story + I-Spy Match',
        description: 'Read Brown Bear, Brown Bear, What Do You See? using simple straw puppets. When an animal appears, children point to the matching animal picture.',
        setup: ['Brown Bear, Brown Bear book', 'Straw puppets for: Brown Bear, Red Bird, Yellow Duck, Blue Horse, Green Frog, Purple Cat, White Dog', 'Animal pictures from Free Play remain displayed'],
        whatToSay: ['Bear.', 'I see.', 'Where?', 'There!'],
        goal: 'Copy everyday sounds (animals)'
      },
      {
        name: 'Brown Bear Name Beats',
        description: 'Sing a fixed chant and tap the tambourine once when each child\'s name is said. Chant: "Brown Bear, Brown Bear, who do I see? I see [child name] looking at me!"',
        setup: ['One tambourine', 'Children seated in a circle'],
        whatToSay: ['Listen.', 'Tap.', 'Your name.'],
        goal: 'Make a sound and hear what happens'
      },
      {
        name: 'Brown Bear Feet Trail',
        description: 'Children colour big bear feet cutouts, then walk the trail across the room like Brown Bear.',
        setup: ['Large bear feet cutouts', 'Brown crayons or sponge dabbers', 'Feet placed in a simple straight or curved path on the floor'],
        whatToSay: ['Step.', 'Stomp.', 'Bear walk.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      },
      {
        name: 'Brown Bear Walk, Freeze & Wiggle',
        description: 'Children move with scarves as they walk, freeze, and wiggle different body parts to "Walking, Walking" by Super Simple Songs.',
        setup: ['One light scarf per child', 'One open movement space', 'Speaker placed to one side'],
        whatToSay: ['Walk.', 'Freeze.', 'Wiggle feet.', 'Wiggle hands.', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      }
    ],
    materials: ['Brown Bear book', 'Animal pictures (A4/A5)', 'Straw puppets', 'Tambourine', 'Shakers & bells', 'Scarves', 'Bear feet cutouts', 'Brown crayons/dabbers', 'Floor mats']
  },
  'Build it Big': {
    overview: 'Gross motor movement session focused on building, stacking, and physical coordination. Children explore carrying, stacking, obstacle courses, and hammer play.',
    freePlay: {
      purpose: 'Construction Site Warm-Up — Children pick up large plastic balls from one "construction well" and carry them to another well placed far away.',
      setup: [
        'Mark 3 large shapes on the floor using tape (rectangle, circle, triangle)',
        'Put many large plastic balls inside each shape well',
        'Place shape wells far apart',
        'Keep buckets near wells (optional use)'
      ],
      teacherModels: 'Teacher picks one ball → walks → drops. Parents copy once. Parents then pause and let the child do.',
      whatToSay: ['Pick.', 'Carry.', 'Walk.', 'Drop.', 'Again.']
    },
    activities: [
      {
        name: 'Build the Towers',
        description: 'Parents and children build soft-block towers and roll balls through the tower. Parent can sit inside the tower and roll balls from inside → outside.',
        setup: ['Large soft foam blocks', 'Large plastic balls', 'One clear build zone'],
        whatToSay: ['Build.', 'Stack.', 'Roll.', 'In.', 'Out.', 'Crash!', 'Again.'],
        goal: 'Move the whole body'
      },
      {
        name: 'Crane Obstacle Course',
        description: 'Children complete a mini obstacle "site" using taped paths, tunnel crawl, step up/down, and pushing a cylinder block up/down a ramp.',
        setup: ['Straight taped line', 'Zig-zag taped line', 'Tunnel', 'Soft block step-up / step-down', 'Cylinder soft block (to push)', 'Triangular elevated soft block (ramp)'],
        whatToSay: ['Walk.', 'Slow.', 'Crawl.', 'Up.', 'Down.', 'Push.', 'Follow.'],
        goal: 'Move with music and simple cues (follow / slow)'
      },
      {
        name: 'Builder Slow Flow',
        description: 'Movement activity to Bob the Builder theme song. Crane arms up/down, sit/stand, parent lifts child (excavator stamp), build a soft-block truck together.',
        setup: ['Open space', 'Soft blocks nearby', 'Bob the Builder theme song'],
        whatToSay: ['Up.', 'Down.', 'Sit.', 'Stand.', 'Slow.', 'Again.'],
        goal: 'Move with music and simple cues (stop–go / slow)'
      },
      {
        name: 'Hammer & Build — Builder Tool Play',
        description: 'Children use safe wooden hammers to push large pegs/nails into soft sponge or clay boards, copying simple builder actions and rhythms.',
        setup: ['Soft sponge boards or thick foam blocks (one per child)', 'Large blunt pegs / plastic nails', 'Wooden toddler hammers', 'Children seated on floor in a semi-circle'],
        whatToSay: ['Tap.', 'Bang.', 'Push.', 'Soft.', 'Strong.', 'Again.'],
        goal: 'Move the whole body with controlled arm and wrist movement'
      }
    ],
    materials: ['Large plastic balls', 'Soft foam blocks', 'Tape', 'Tunnel', 'Cylinder blocks', 'Ramp blocks', 'Wooden toddler hammers', 'Soft sponge boards', 'Blunt pegs/nails']
  },
  'Around the World': {
    overview: 'A special cultural exploration session celebrating diversity through music, art, and stories. Children explore the Earth, build monuments, make pretend pizza, create Koinobori flying carp, and dance like penguins.',
    freePlay: {
      purpose: 'Earth Light Table Play — Children explore the Earth using colour, light and open-ended arrangement.',
      setup: [
        'One large taped circle on the light table',
        'Inside the circle place: green cellophane paper bits, blue cellophane paper bits, one clear picture of the Earth'
      ],
      teacherModels: 'Teacher places one blue piece, places one green piece, pauses. Parents copy once. Parents pause and let child explore.',
      whatToSay: ['Blue.', 'Green.', 'Earth.', 'Again.']
    },
    activities: [
      {
        name: 'Monuments Around the World',
        description: 'Children build and rebuild famous world monuments using blocks.',
        setup: ['Wooden or foam blocks', 'One open build zone'],
        whatToSay: ['Tall.', 'Short.', 'Build.', 'Again.'],
        goal: 'Explore shapes, size and spatial thinking'
      },
      {
        name: 'Make Pretend Pizza with Ratatouille',
        description: 'Children follow a simple pretend cooking story led by Ratatouille.',
        setup: ['Pretend pizza base', 'Felt / toy toppings', 'Bowls and spoons'],
        whatToSay: ['Put.', 'Mix.', 'Bake.', 'Eat.'],
        goal: 'Build listening, vocabulary and follow-the-steps focus'
      },
      {
        name: 'Koinobori Flying Carp',
        description: 'Children explore a cultural symbol from Asia through art and pattern.',
        setup: ['Hanging carp (Koinobori)', 'Colourful paper scales'],
        whatToSay: ['Red.', 'Blue.', 'Pattern.', 'Again.'],
        goal: 'Explore colour and cultural symbols'
      },
      {
        name: 'Dancing with Penguins',
        description: 'Children move like penguins in the snow to the Penguin Dance Song.',
        setup: ['Open movement space', 'Parents beside child', 'No props'],
        whatToSay: ['Waddle.', 'Slide.', 'Flap.', 'Freeze.'],
        goal: 'Build balance, coordination and stop–go control'
      }
    ],
    materials: ['Light table', 'Cellophane paper (blue & green)', 'Earth picture', 'Wooden/foam blocks', 'Pretend pizza base', 'Felt toppings', 'Koinobori carp', 'Paper scales']
  },
  'Grains Table': {
    overview: 'Deep sensory exploration with various grains and seeds. Children discover textures through rolling, pounding, pouring, and pretend cooking with rice, oats, flour, and pasta.',
    freePlay: {
      purpose: 'Grain Discovery Table — To gently invite children into sensory exploration through safe grain textures before structured activities begin.',
      setup: [
        'One large surface with: bowls of rice, oats, flour, and pasta',
        'Cups, scoops, funnels, spoons',
        'Empty bowls and containers',
        'Materials should be spread out neatly and in large quantities'
      ],
      teacherModels: 'The teacher sits inside the space and slowly scoops, pours, and lets grains fall. Movements are slow and clear. Parents watch first, copy once, then pause and allow the child to explore.',
      whatToSay: ['Pour.', 'Fall.', 'Slow.', 'Your turn.']
    },
    activities: [
      {
        name: 'Rolling Pin Sensory Bags',
        description: 'Children roll a pin over sealed sensory bags filled with grains and flour.',
        setup: ['Zip-lock or sealed bags with one material per bag (rice, oats, pasta, flour)', 'Rolling pins or cylinders', 'Bags taped securely to the table or floor'],
        whatToSay: ['Roll.', 'Push.', 'Crunch.', 'Soft.'],
        goal: 'Notice simple sensory differences (soft / hard)'
      },
      {
        name: 'Pound + Pour Bottles',
        description: 'Children pound grains in a bowl, then pour them into bottles using a funnel.',
        setup: ['Bowls with grains', 'Safe pounding tools (wooden pestle / thick spoon)', 'Funnels', 'Clear bottles'],
        whatToSay: ['Bang.', 'Pour.', 'Again.'],
        goal: 'Explore textures with safe materials'
      },
      {
        name: 'Mini Chapati Dough',
        description: 'Children mix flour and water, squish and pat dough into flat shapes.',
        setup: ['Small bowls of flour', 'Water cups', 'Mats or plates for patting'],
        whatToSay: ['Squish.', 'Pat.', 'Soft.'],
        goal: 'Explore textures with safe materials'
      },
      {
        name: 'Porridge for Mama',
        description: 'Children pretend-cook porridge, stir, scoop and serve.',
        setup: ['Bowls with oats / soft grain mix', 'Spoons and ladles', 'Empty cups and bowls', 'Pretend stove & other pretend utensils'],
        whatToSay: ['Stir.', 'Hot.', 'Serve.'],
        goal: 'Gently introduce new smells and tastes through pretend cooking'
      }
    ],
    materials: ['Rice', 'Oats', 'Flour', 'Pasta', 'Containers', 'Funnels', 'Scoops', 'Rolling pins', 'Zip-lock bags', 'Pounding tools', 'Clear bottles']
  },
  'Bunny Grooves': {
    overview: 'A bouncy music session with bunny-themed songs and movement. Children explore soft textures, interactive stories, shaker songs, and freeze dancing.',
    freePlay: {
      purpose: 'Fluffy Bunny Sensory Table — To gently invite children into the space through soft, familiar textures and quiet sound play before structured music activities begin.',
      setup: [
        'One large surface with: cotton balls, white pom poms, felt carrots, small finger bells (loose, not attached)',
        'Wide bowls and shallow trays',
        'Materials should be neatly spread out, soft-looking, and abundant'
      ],
      teacherModels: 'The teacher sits inside the space, quietly squeezes cotton, rolls pom poms, lifts one bell and shakes once. Movements are slow, calm, and minimal.',
      whatToSay: ['Soft.', 'Bell.', 'Shake.', 'Your turn.', 'Again.']
    },
    activities: [
      {
        name: 'Pat the Bunny — Interactive Story Moment',
        description: 'Read Pat the Bunny slowly, allowing children to touch, point, and respond to each page.',
        setup: ['Pat the Bunny board book', 'Children seated with parents in a close semi-circle', 'No extra props — book interaction only'],
        whatToSay: ['Pat.', 'Touch.', 'Bunny.', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes (early story participation)'
      },
      {
        name: 'Ting-Ting Carrot Wand',
        description: 'Children use carrot shaker wands to sing, shake, move, and play a guided shaker song, followed by a parent–child bunny chase game.',
        setup: ['One carrot shaker wand per child', 'Open movement space', 'Parents stand beside their child'],
        whatToSay: ['Shake.', 'Up.', 'Down.', 'Fast.', 'Slow.'],
        goal: 'Make a sound and hear what happens'
      },
      {
        name: 'Rabbit Ears Freeze Dance',
        description: 'Children move like bunnies to "Hop Little Bunnies" — hopping, running, slowing down, freezing, and changing direction.',
        setup: ['Open movement space', 'Speaker placed to one side', 'Parents stand beside their child', 'No props needed'],
        whatToSay: ['Hop.', 'Run.', 'Slow.', 'Fast.', 'Freeze.', 'Circle.', 'Line.', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      },
      {
        name: 'Bunny Lullaby Close',
        description: 'End the session with a calm cuddle moment using a soft bunny song: "Sleepy bunny, sleepy bunny, time to rest now, close your eyes…"',
        setup: ['Children seated with parents', 'Dim lights if possible', 'No instruments'],
        whatToSay: ['Sleepy.', 'Calm.', 'Bunny.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      }
    ],
    materials: ['Cotton balls', 'White pom poms', 'Felt carrots', 'Finger bells', 'Pat the Bunny book', 'Carrot shaker wands', 'Speaker', 'Bunny ear headbands (optional)']
  },
  'Follow the Tracks': {
    overview: 'Movement session following tracks, trails, and pathways. Children explore push-pull play, barefoot sensory paths, obstacle trails, and train games.',
    freePlay: {
      purpose: 'Wagon & Pulley Tracks — Children move wagons and pulley carts along a taped floor track, exploring push–pull movement freely.',
      setup: [
        'Tape one large looping track on the floor (train-style curve)',
        'Small wagons / carts',
        'Pulley toys or pull-along toys',
        'Keep space open and uncluttered'
      ],
      teacherModels: 'Teacher pushes wagon slowly along track. Parents copy once. Parents pause and let child explore.',
      whatToSay: ['Push.', 'Pull.', 'Go.', 'Slow.', 'Again.']
    },
    activities: [
      {
        name: 'Barefoot Sensory Path',
        description: 'Children walk barefoot across different textures using slow steps, stomps, and tiptoes.',
        setup: ['Create one straight path using: towel, yoga mat, scarf, cushion, bubble wrap', 'Shoes off', 'Parents beside child'],
        whatToSay: ['Step.', 'Soft.', 'Stomp.', 'Tiptoe.', 'Again.'],
        goal: 'Move the whole body'
      },
      {
        name: 'Follow the Trails',
        description: 'Children follow a taped trail with simple actions along the way: step in hoop, go around cone, step over cushion, jump over "river" line.',
        setup: ['Tape one continuous trail', 'Hoop (step inside)', 'Cone (go around)', 'Cushion (step over)', 'One taped "river" line (jump)'],
        whatToSay: ['Follow.', 'In.', 'Around.', 'Over.', 'Jump.', 'Freeze.'],
        goal: 'Move with simple cues (follow / stop–go)'
      },
      {
        name: 'Kick, Walk & Stand–Sit',
        description: 'Three-part activity: Balloon feet kicks, hand walking (parent holds child\'s legs), and stand up–sit down to "Stand Up, Sit Down" by Patty Shukla.',
        setup: ['Balloons tied at knee–waist height', 'Open mat space', 'Soft blocks to sit on'],
        whatToSay: ['Kick.', 'Up.', 'Walk.', 'Hands.', 'Stand.', 'Sit.', 'Again.'],
        goal: 'Move with music and simple cues (up–down, stop–go)'
      },
      {
        name: 'Choo-Choo Train: Red Light, Green Light',
        description: 'Children follow a taped train track, moving and stopping based on colour cues and music to "Choo Choo Train for Children".',
        setup: ['Tape train track path on floor (loop or long curve)', 'Red, yellow, and green circles', 'Open space'],
        whatToSay: ['Go.', 'Slow.', 'Stop.', 'Train.', 'Again.'],
        goal: 'Move with simple cues (stop–go, fast–slow, follow)'
      }
    ],
    materials: ['Tape', 'Wagons/carts', 'Pull-along toys', 'Towel', 'Yoga mat', 'Scarf', 'Cushion', 'Bubble wrap', 'Hoops', 'Cones', 'Balloons', 'Soft blocks', 'Coloured circles (red/yellow/green)']
  },
  'Play Based Learning at Openhouse': {
    overview: 'A special session showcasing our play-based learning philosophy to parents. Includes jungle storytime, wheel play, big art mural, and musical movement journey.',
    freePlay: {
      purpose: 'Rumble in the Jungle — Read the book and use animal toys to narrate the story. Children join in by pointing, roaring, and copying actions.',
      setup: [
        'Book: Rumble in the Jungle',
        'Jungle animal toys (lion, elephant, giraffe, monkey, etc.)',
        'Floor circle seating'
      ],
      teacherModels: 'Teacher reads + brings out matching animal toy page-by-page. Pause for children to respond with a sound/action.',
      whatToSay: ['Roar.', 'Stomp.', 'Look.', 'Your turn.']
    },
    activities: [
      {
        name: 'Wheel Magic',
        description: 'Children explore wheels through push–pull play using pulley carts, wagons, and rolling vehicles.',
        setup: ['Pulley carts / wagons / push-pull toys', 'Tape roads on the floor (straight + curvy)', 'Simple parking spots (shapes or marked bays)'],
        whatToSay: ['Push.', 'Pull.', 'Go.', 'Park.', 'One…two…three.'],
        goal: 'Explore movement and spatial awareness'
      },
      {
        name: 'Big Art, Big Emotions',
        description: 'A giant floor mural where children paint BIG using sponges and rollers, make balloon dot prints, and finish with supervised spray-splatter.',
        setup: ['Large paper mural taped to the floor', 'Washable paint + trays', 'Sponges + rollers + balloons', 'Spray bottle for splatter (adult-handled)'],
        whatToSay: ['Big.', 'Dot.', 'Roll.', 'More.'],
        goal: 'Express creativity on a large scale'
      },
      {
        name: 'Trains & Boats Around the Room',
        description: 'A moving music journey using "Wheels on the Bus" and "Row Row Row Your Boat" with ribbon wands and bubbles.',
        setup: ['Ribbon wands (one per child)', 'Bubbles (teacher uses)', 'Open movement space'],
        whatToSay: ['Go.', 'Stop.', 'Turn.', 'Row.', 'Wait.'],
        goal: 'Follow musical cues and movement instructions'
      },
      {
        name: 'Parachute Goodbye',
        description: 'Children sit/stand under the parachute while parents and teachers move it up/down and round/round to a closing song.',
        setup: ['Parachute toy', 'Children under / around parachute', 'One simple closing song'],
        whatToSay: ['Up.', 'Down.', 'Round.', 'Slow.', 'All done.'],
        goal: 'Celebrate together and close the session'
      }
    ],
    materials: ['Rumble in the Jungle book', 'Jungle animal toys', 'Display materials', 'Activity stations', 'Pulley carts/wagons', 'Large paper mural', 'Washable paint', 'Sponges & rollers', 'Balloons', 'Spray bottles', 'Ribbon wands', 'Parachute']
  },
  'Sticky & Squishy': {
    overview: 'Tactile art exploration with sticky and squishy materials. Children explore paper-mache, finger painting on stones, and collaborative newspaper collage.',
    freePlay: {
      purpose: 'Sensory Table: Newspaper Bits, Balls & Stones — To spark curiosity and invite children into the space through rich, tactile materials.',
      setup: [
        'One large surface with: torn newspaper bits, scrunched newspaper balls, smooth stones, scoops and bowls',
        'Materials should be spread out neatly, with plenty of quantity'
      ],
      teacherModels: 'The teacher sits inside the play space and slowly tears, scrunches, rolls, and scoops. The teacher moves hands clearly and calmly. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Tear.', 'Scrunch.', 'Roll.', 'Your turn.', 'Again.', 'Slow.']
    },
    activities: [
      {
        name: 'Baby-Style Paper-Mache Tubs',
        description: 'Offer tubs of water with torn newspaper. Children tear, soak, squeeze, and mash paper — exploring the change from dry to wet and squishy.',
        setup: ['One shallow tub per child', 'Pre-torn newspaper pieces', 'Water filled just enough to soak paper (not deep)'],
        whatToSay: ['Dip.', 'Squeeze.', 'Squishy.'],
        goal: 'Try simple art tools'
      },
      {
        name: 'Black & White Paper-Mache Mixing',
        description: 'Provide paper-mache in trays. Children drip black or white paint, mix with hands or simple tools, and spread the mixture.',
        setup: ['Paper-mache base prepared in trays', 'Black and white paint only', 'Paint offered in droppers or small cups', 'Hands or simple tools (spatula / spoon)'],
        whatToSay: ['Drip.', 'Mix.', 'Again.'],
        goal: 'Try simple art tools'
      },
      {
        name: 'Black & White Painted Stones',
        description: 'Children use fingers to mix black and white paint and paint directly onto smooth stones.',
        setup: ['Smooth stones (large, easy to hold)', 'Small bowls of black and white paint', 'One stone per child'],
        whatToSay: ['Mix.', 'Paint.', 'More.'],
        goal: 'Create lines, dots, and patterns'
      },
      {
        name: 'Roll & Stick — Painted Newspaper Collage',
        description: 'Children work together to roll long painted newspaper strips and stick the rolls in long paths, creating raised lines across a shared surface.',
        setup: ['Newspaper sheets pre-painted by teachers in primary colours (fully dried)', 'Tear or cut into long strips', 'Large shared base paper or board', 'Glue in bowls or glue sticks'],
        whatToSay: ['Roll.', 'Stick.', 'Again.'],
        goal: 'Create lines, dots, and patterns'
      }
    ],
    materials: ['Newspaper', 'Smooth stones', 'Shallow tubs', 'Water', 'Black & white paint', 'Droppers', 'Spatulas', 'Glue', 'Large base paper/board']
  },
  'Glow & Shadow': {
    overview: 'An art playdate exploring light, colour, and transparency. Children discover how colours glow, overlap, and transform using light tables, cellophane, sand, and Magna-Tiles.',
    freePlay: {
      purpose: 'To spark curiosity and invite children into the space through glowing, light-based materials.',
      setup: [
        'Set up one large light table / bright surface with: transparent coloured shapes (Magna-Tiles / acrylic shapes), coloured cellophane pieces, parchment / translucent sheets, clear cups / clear bottles',
        'Optional: small torches (teacher-held)',
        'Materials should be spread out neatly so children can see everything and choose what draws them in.'
      ],
      teacherModels: 'The teacher places one shape on light and pauses. The teacher overlaps two colours once and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Look.', 'Light.', 'Glow.', 'Again.', 'Your turn.']
    },
    activities: [
      {
        name: 'Light Table Colourful Sand Play',
        description: 'Children gently move colourful sand on a glowing light table to create paths, shapes and glowing colour patterns.',
        setup: [
          'Light table (or bright surface) with bowls of colourful sand (2–3 colours only)',
          'Scoops + small cups + Q-tips',
          'One defined space per child (so sand doesn\'t mix immediately)',
          'Keep bowls half-filled so it doesn\'t spill instantly'
        ],
        whatToSay: ['Pour.', 'Glow.', 'Make a path.', 'Again.'],
        goal: 'Try simple art tools & create lines, dots, and patterns'
      },
      {
        name: 'Parchment Paper Glowing Colour Windows',
        description: 'Stick colourful paper onto parchment and hold it up to the light to watch colours shine and glow through.',
        setup: [
          'One parchment sheet per child',
          'Pre-cut colourful translucent bits (cellophane / coloured paper)',
          'Glue sticks or tape',
          'A clear "window spot" (near lamp / light / window)'
        ],
        whatToSay: ['Stick.', 'Look.', 'Light.', 'More.'],
        goal: 'Spot colours through hands-on play'
      },
      {
        name: 'Cellophane Lamp Building',
        description: 'Wrap coloured cellophane around clear cups to create glowing lamps and see how light changes colour.',
        setup: [
          'One clear cup per child',
          'Cellophane strips (2–3 colours only)',
          'Tape (pre-torn pieces stuck on table edge for easy use)',
          'Optional: tea-light style torch underneath / teacher-held torch (no real candles)'
        ],
        whatToSay: ['Wrap.', 'Tape.', 'Glow.', 'Again.'],
        goal: 'Spot colours through hands-on play'
      },
      {
        name: 'Magna-Tile Light Tracing',
        description: 'Observe glowing Magna-Tile shapes in light, trace their outlines, and fill them with colour to capture the light shapes.',
        setup: [
          'Magna-Tiles',
          'One paper per child',
          'Crayons / oil pastels / thick markers',
          'If possible: keep tiles on light table while tracing (or trace on normal table after "look" moment)'
        ],
        whatToSay: ['Shape.', 'Around.', 'Trace.', 'Again.'],
        goal: 'Create lines, dots, and patterns'
      }
    ],
    materials: ['Light table / bright surface', 'Transparent coloured shapes (Magna-Tiles / acrylic)', 'Coloured cellophane', 'Parchment / translucent sheets', 'Clear cups & bottles', 'Colourful sand (2–3 colours)', 'Scoops, cups & Q-tips', 'Glue sticks / tape', 'Crayons / oil pastels / thick markers', 'Optional: small torches']
  },
  'Muddy & Greeny': {
    overview: 'An earthy art playdate exploring brown and green tones through nature-inspired sensory and art activities. Children scoop, paint, drip, and rub to create rich, textured artworks.',
    freePlay: {
      purpose: 'To spark curiosity and invite children into the space through rich, earthy sensory materials.',
      setup: [
        'Set up one large surface with: brown sensory materials (brown rice / beads / paper shreds), bowls + scoops + cups',
        'Optional: natural loose parts like twigs/leaves (only if safe + large)',
        'Materials should be spread out neatly with plenty of quantity.'
      ],
      teacherModels: 'The teacher scoops and pours slowly. Parents watch, copy once, then pause and let the child try.',
      whatToSay: ['Scoop.', 'Pour.', 'Again.', 'Slow.', 'Your turn.']
    },
    activities: [
      {
        name: 'Green & Brown Nature Table',
        description: 'Children pick up, move, and combine green and brown materials — placing green pieces into brown bases, filling cups, and creating simple "plant-in-soil" combinations.',
        setup: [
          'Brown base materials: brown rice / brown paper shreds / beads',
          'Green materials: green pompoms / green beads / artificial leaves / green paper pieces',
          'Small bowls filled with brown material (soil) and small cups kept empty',
          'Ensure clear visual separation initially: green on one side, brown on the other'
        ],
        whatToSay: ['Pick.', 'Put.', 'Inside.', 'Plant.', 'Again.', 'Your turn.'],
        goal: 'Try simple art tools'
      },
      {
        name: 'Cardboard Scrape Painting (Group Mat)',
        description: 'Use cardboard pieces to push, drag and spread brown paint across a large shared mat to create bold earthy marks.',
        setup: [
          'One large shared base sheet (taped down)',
          'Brown paint in wide bowls (thick, not watery)',
          'Cardboard scrapers (one per child)',
          'Aprons / wipe station nearby'
        ],
        whatToSay: ['Push.', 'Drag.', 'Big line.', 'Again.'],
        goal: 'Create lines, dots, and patterns'
      },
      {
        name: 'Coffee Drop and Spread Painting',
        description: 'Drop coffee-coloured liquid onto paper and spread it with fingers to create natural flowing textures.',
        setup: [
          'One paper per child',
          'Coffee-coloured paint/liquid (safe, washable)',
          'Droppers or spoons',
          'Keep liquid minimal so it doesn\'t flood'
        ],
        whatToSay: ['Drop.', 'Spread.', 'Slow.', 'Again.'],
        goal: 'Create lines, dots, and patterns'
      },
      {
        name: 'Brown Ring Crayon Rubbing',
        description: 'Rub crayons over paper placed on rings to reveal hidden circular textures and patterns.',
        setup: [
          'Rings under paper (secure so they don\'t roll)',
          'Crayons (brown/green/black — keep it earthy)',
          'One paper per child'
        ],
        whatToSay: ['Rub.', 'Circle.', 'Look.', 'Again.'],
        goal: 'Create lines, dots, and patterns'
      }
    ],
    materials: ['Brown rice / beads / paper shreds', 'Green pompoms / beads / artificial leaves', 'Bowls, scoops & cups', 'Cardboard scrapers', 'Brown paint (thick)', 'Large base sheets', 'Coffee-coloured paint/liquid (washable)', 'Droppers / spoons', 'Rings (for rubbing)', 'Crayons (brown/green/black)', 'Aprons']
  },
  'Warm & Cold Splash': {
    overview: 'A sensory playdate exploring temperature contrasts through water, ice, and textured materials. Children touch, drip, melt, paint, and scoop to discover warm, cold, hard, and soft sensory differences.',
    freePlay: {
      purpose: 'To gently invite children into sensory exploration through safe water + ice materials before structured activities begin.',
      setup: [
        'Set up one large surface with a shallow tub of water (room temp)',
        'A bowl of ice cubes',
        'Cups, scoops, spoons, pipettes',
        'Towels / wipes nearby',
        'Optional: a tray of soft textured items (pom poms / sponges) for dipping',
        'Materials are spread out neatly with plenty of quantity so children can see, touch, and choose'
      ],
      teacherModels: 'The teacher sits inside the space and slowly scoops water, drops one ice cube, and pauses. Movements are slow and clear. Parents watch first, copy once, then pause and allow the child to explore.',
      whatToSay: ['Cold.', 'Water.', 'Touch.', 'Slow.', 'Your turn.']
    },
    activities: [
      {
        name: 'Ice Cube Exploration (Pom-Pom Rescue + Pipettes)',
        description: 'Children explore ice cubes with frozen pom-poms inside and use pipettes to drip water and slowly melt the ice.',
        setup: [
          'One tray/bowl per child',
          'Ice cubes with pom-poms frozen inside (make in advance)',
          'Pipettes / droppers',
          'Small cup of water per child (for refilling pipette)',
          'Towel under each tray'
        ],
        whatToSay: ['Drip.', 'Melt.', 'Cold.', 'Again.'],
        goal: 'Notice simple sensory differences (hard/soft)'
      },
      {
        name: 'Lukewarm Feet Tray (Ice Melt Moment)',
        description: 'Children dip their feet into lukewarm water trays, then watch and feel as ice is added and melts over time.',
        setup: [
          '1 large shallow tray per child',
          'Lukewarm water (comfortable, not hot)',
          'Bowl of ice cubes nearby',
          'Towels + drying mat / rug',
          'Clear "turn-taking" spots so children don\'t crowd'
        ],
        whatToSay: ['Warm.', 'Cold.', 'Feet.', 'Slow.', 'Brrr.'],
        goal: 'Notice simple sensory differences (warm/cold)'
      },
      {
        name: 'Ice Painting (Brush + Ice-Stick Painting + Salt)',
        description: 'Paint onto ice with brushes, then use ice cubes with popsicle sticks like paint tools and sprinkle salt to watch colours spread and shift.',
        setup: [
          'Large tray per child (or pairs)',
          'Flat ice slab (freeze water in a tray) OR a pile of ice cubes in a tray',
          'Washable liquid colours/paint in bowls',
          'Brushes',
          'Ice cubes with popsicle sticks frozen into them (prep in advance)',
          'Salt in a small shaker / pinch bowl',
          'Aprons + wipes'
        ],
        whatToSay: ['Paint.', 'Cold.', 'Salt.', 'Watch.', 'Spread.'],
        goal: 'Explore textures with safe materials'
      },
      {
        name: 'Cloud Dough Ice-Cream with Pretend Toppings',
        description: 'Scoop and shape cloud dough into ice-cream scoops and decorate with fun pretend toppings for open-ended sensory play.',
        setup: [
          'Cloud dough in big bowls (soft, crumbly)',
          'Scoops + small bowls/cups/cones',
          'Pretend toppings: pom poms / beads / buttons / paper bits (large + safe)',
          'Optional: a "menu" card on table (visual cue only)'
        ],
        whatToSay: ['Scoop.', 'Press.', 'Top.', 'Serve.', 'Again.'],
        goal: 'Explore textures with safe materials'
      }
    ],
    materials: ['Shallow tub of water', 'Ice cubes', 'Cups, scoops, spoons, pipettes', 'Towels / wipes', 'Pom poms / sponges', 'Ice cubes with frozen pom-poms', 'Pipettes / droppers', 'Lukewarm water trays', 'Drying mat / rug', 'Flat ice slabs', 'Washable paint/colours', 'Brushes', 'Popsicle sticks (frozen into ice)', 'Salt shaker', 'Cloud dough', 'Pretend toppings (pom poms, beads, buttons)', 'Aprons']
  },
  'Smell & Sniff': {
    overview: 'A sensory playdate exploring scent through safe, familiar smells. Children sniff, mix, stir, dig, and paint to discover a world of fragrance through hands-on exploration.',
    freePlay: {
      purpose: 'To gently invite children into sensory exploration through safe, familiar scents before structured activities begin.',
      setup: [
        'One large surface with small bowls/trays of: citrus peels, mint/herbs, whole spices (not powder), flowers/leaves',
        'Cups, spoons, scoops',
        'Empty containers for filling',
        'Optional: "smell jars" (cotton inside jars with 1 scent each — tightly closed)',
        'Keep quantities generous and layout neat so it looks inviting, not chaotic'
      ],
      teacherModels: 'The teacher picks one item, brings it near the nose, and pauses. The teacher puts it in a cup, stirs once, pauses. Parents copy once, then pause and allow the child to explore.',
      whatToSay: ['Smell.', 'Sniff.', 'Fresh.', 'Again.', 'Your turn.']
    },
    activities: [
      {
        name: 'DIY Spice Paint',
        description: 'Children mix ground spices with water to make thick scented paint and explore bold colours and smells while painting.',
        setup: [
          'Spice powders in small bowls (small amounts only) — e.g. turmeric, cinnamon, coffee powder',
          'Water cups + spoons for mixing',
          'Thick paper sheets',
          'Brushes (or fingers — pick ONE approach for the day)'
        ],
        whatToSay: ['Mix.', 'Paint.', 'Smell.', 'Again.'],
        goal: 'Explore textures with safe materials'
      },
      {
        name: 'Nature Soup (Citrus + Herbs Mixing Tray)',
        description: 'Children scoop and stir sliced citrus peels, mint, and herbs to make a pretend "nature soup" full of fresh scents.',
        setup: [
          'Large trays with water (shallow)',
          'Citrus peels + mint/herbs',
          'Spoons, ladles, cups, bowls',
          'Optional: a few flower petals for extra fragrance'
        ],
        whatToSay: ['Stir.', 'Pour.', 'Smell.', 'Serve.'],
        goal: 'Gently introduce new smells (through pretend play)'
      },
      {
        name: 'Rotating Sensory Bins (3 Smell Stations)',
        description: 'Children rotate across three sensory bins that look different and smell different — exploring rice with mint, lemon zest, and vanilla while scooping and discovering hidden materials.',
        setup: [
          'Create 3 stations (each in a wide bin), clearly separated:',
          'Bin 1: rice + mint',
          'Bin 2: rice + lemon zest/peel',
          'Bin 3: rice + vanilla scent (vanilla essence on cotton balls OR vanilla-scented safe item)',
          'Scoops + cups at each station',
          'A few "hidden finds" in each bin (big safe objects: wooden shapes / big beads / plastic fruits)'
        ],
        whatToSay: ['Scoop.', 'Find.', 'Smell.', 'Next.'],
        goal: 'Explore textures with safe materials'
      },
      {
        name: 'Sensory Spring Flower Tray',
        description: 'Children find flowers hidden in sand, then touch, pull apart, and explore the texture and smell of petals and leaves.',
        setup: [
          'Tray with kinetic sand or dry sand (shallow)',
          'Flowers/leaves tucked inside (large pieces)',
          'Tweezers/tongs optional (or fingers)',
          'Small bowls for collecting petals/leaves'
        ],
        whatToSay: ['Find.', 'Soft.', 'Smell.', 'Again.'],
        goal: 'Explore textures with safe materials'
      }
    ],
    materials: ['Citrus peels', 'Mint / herbs', 'Whole spices (not powder)', 'Flowers / leaves', 'Smell jars (cotton + scent)', 'Spice powders (turmeric, cinnamon, coffee)', 'Thick paper', 'Brushes', 'Shallow water trays', 'Spoons, ladles, cups, bowls', 'Rice', 'Lemon zest', 'Vanilla essence / cotton balls', 'Kinetic sand / dry sand', 'Tweezers / tongs', 'Small collecting bowls', 'Scoops + cups']
  },
  'Spider Wiggle': {
    overview: 'A music and storytelling playdate built around the Itsy Bitsy Spider. Children explore rain sounds, spider movements, ribbons, and crawling to bring the beloved nursery rhyme to life.',
    freePlay: {
      purpose: 'To gently invite children into music and storytelling through rain sounds, spider visuals, and simple sound-makers before structured activities begin.',
      setup: [
        'Spider cutouts, ribbon "spout" strips hanging from a low surface, rain cloud pictures — printed, laminated if possible, placed at child eye level or flat on floor',
        'Soft floor mats in a circle',
        'One small basket with sound-makers (rainmaker, shakers, bells)',
        'Optional: speaker with soft rain sounds playing quietly',
        'Keep the space calm and uncluttered'
      ],
      teacherModels: 'The teacher sits and quietly shakes rainmaker once, points to spider picture, taps ribbon once. Movements are slow and repeated. Parents watch first, copy once, then pause and allow the child to respond.',
      whatToSay: ['Rain.', 'Spider.', 'Shake.', 'Your turn.']
    },
    activities: [
      {
        name: 'Rain Water Sensory Play',
        description: 'Children scoop, pour and squeeze water while listening to rainfall sounds and experiencing the spider\'s rainy world.',
        setup: [
          'One shallow tray per child',
          'Small cups, scoops, squeeze tools',
          'Towels underneath trays',
          'Rain sound playing softly in background'
        ],
        whatToSay: ['Rain.', 'Pour.', 'Drip.', 'Again.'],
        goal: 'Make a sound and hear what happens'
      },
      {
        name: 'Itsy Bitsy Spider Action Song with Rainmaker & Book',
        description: 'Sing the spider song with big hand movements while listening to rainmaker sounds and musical cues. Also use the book.',
        setup: [
          'One rainmaker instrument and Itsy Bitsy Spider book',
          'Children seated in circle',
          'Parents seated behind or beside child'
        ],
        whatToSay: ['Spider.', 'Climb.', 'Rain.', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      },
      {
        name: 'Spider Climbs the Ribbon Spout',
        description: 'Children move spider cutouts up ribbons to climb and slide down when rain sounds appear.',
        setup: [
          'One ribbon strip per child (secured safely)',
          'Spider cutouts (laminated if possible)',
          'Rainmaker nearby'
        ],
        whatToSay: ['Climb.', 'Up.', 'Down.', 'Spider.'],
        goal: 'Make a sound and hear what happens'
      },
      {
        name: 'Spider Crawl Tunnel Adventure',
        description: 'Children crawl through the tunnel "water spout," following the spider\'s journey through movement and imagination.',
        setup: [
          'One crawl tunnel',
          'Soft mats on both ends',
          'Spider visual near tunnel entrance'
        ],
        whatToSay: ['Crawl.', 'Spider.', 'Go.', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      }
    ],
    materials: ['Spider cutouts (laminated)', 'Ribbon strips', 'Rain cloud pictures', 'Rainmaker instrument', 'Shakers & bells', 'Shallow water trays', 'Cups, scoops, squeeze tools', 'Towels', 'Itsy Bitsy Spider book', 'Crawl tunnel', 'Soft mats', 'Optional: speaker for rain sounds']
  },
  'Bugs & Bee Sounds': {
    overview: 'A music and storytelling playdate exploring bee-themed sounds, movement, and rhythm. Children shake, buzz, crawl, and dance to discover the world of busy bees.',
    freePlay: {
      purpose: 'To gently invite children into music and storytelling through bee visuals, sound-makers, and soft movement before structured activities begin.',
      setup: [
        'Bee pictures, flower pictures, honeycomb pictures displayed',
        'Soft mats in a circle',
        'Basket with small rattles, bells, shakers',
        'Yellow scarves (folded neatly)',
        'Keep the space calm and inviting'
      ],
      teacherModels: 'The teacher quietly shakes shaker once, points to bee picture, buzzes softly "bzzz". Parents watch first, copy once, then pause.',
      whatToSay: ['Bee.', 'Buzz.', 'Shake.', 'Your turn.']
    },
    activities: [
      {
        name: 'Honeycomb Sensory Exploration',
        description: 'Children scoop, hide and retrieve bees and pollen from honeycomb sensory trays while exploring sound and texture.',
        setup: [
          'One tray per child',
          'Sensory base (rice / beads / safe filler)',
          'Bee toys hidden inside',
          'Scoops and cups'
        ],
        whatToSay: ['Find.', 'Bee.', 'Buzz.', 'Again.'],
        goal: 'Make a sound and hear what happens'
      },
      {
        name: 'Bee Sound Shaking & Listening Game + Story',
        description: 'Recite the bee story, shake rattles softly and loudly to match small and big bee sounds and explore sound differences.',
        setup: [
          'The Bee storybook',
          'One shaker per child',
          'Children seated in circle'
        ],
        whatToSay: ['Soft.', 'Loud.', 'Buzz.', 'Again.'],
        goal: 'Make a sound and hear what happens'
      },
      {
        name: 'Tunnel Hive Buzzing Crawl',
        description: 'Children crawl through the bee hive tunnel while buzzing and shaking rattles like busy bees.',
        setup: [
          'Crawl tunnel',
          'One shaker per child',
          'Mats placed safely'
        ],
        whatToSay: ['Buzz.', 'Crawl.', 'Bee.', 'Go.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      },
      {
        name: 'Flower Garden Scarf Buzz Dance',
        description: 'Dance with yellow scarves like bee wings, moving fast, slow, high and low to buzzing rhythms.',
        setup: [
          'One yellow scarf per child',
          'Open movement space',
          'Speaker ready'
        ],
        whatToSay: ['Fly.', 'Buzz.', 'Fast.', 'Slow.', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      }
    ],
    materials: ['Bee pictures', 'Flower pictures', 'Honeycomb pictures', 'Rattles, bells, shakers', 'Yellow scarves', 'Sensory trays with rice/beads', 'Bee toys', 'Scoops & cups', 'The Bee storybook', 'Crawl tunnel', 'Soft mats', 'Speaker']
  },

  'Fly High': {
    overview: 'A movement playdate exploring sky and flight themes. Children develop hand control, balance, and whole-body movement through cloud drawing, scarf play, jumping, runway adventures, and spinning with bubbles.',
    freePlay: {
      purpose: 'Children explore clouds using chalk and water—scribbling, rubbing, and watching marks appear and change on paper clouds using dry and wet chalk.',
      setup: [
        'Large sheets of paper with cloud shapes pre-drawn and taped securely to the floor or table',
        'One thick chalk piece per child',
        'One small bowl of water per 2–3 children',
        'Cloth for wiping hands nearby',
        'Keep space uncluttered and calm'
      ],
      teacherModels: 'Teacher draws slowly on cloud once. Teacher dips chalk in water and draws again. Parents copy once. Parents pause and allow child to explore freely.',
      whatToSay: ['Draw.', 'Cloud.', 'Wet.', 'Again.', 'More.']
    },
    activities: [
      {
        name: 'Sky Sensory Play (Scarves + Ribbon Wands)',
        description: 'Children move rings through scarves and along a rope pathway under hanging clouds, developing hand control while interacting with sky elements.',
        setup: [
          'Part 1 — Scarf Ring Pull: One scarf per child, 3–5 large rings per child, open floor space',
          'Part 2 — Rope Cloud Pathway: Tie rope securely between two chairs, hang paper clouds along the rope, provide rings in a basket nearby'
        ],
        whatToSay: ['Pull.', 'Through.', 'Move.', 'Cloud.', 'Again.'],
        goal: 'Practice little hand & finger control'
      },
      {
        name: 'Cloud Jumping',
        description: 'Children walk, tiptoe, jump between floor clouds, reach wall clouds with ribbon wands, and use soft blocks to climb and touch higher clouds.',
        setup: [
          'Tape cloud shapes on floor in pathway',
          'Tape cloud shapes on wall at child height and slightly above reach',
          'Ribbon wand per child',
          'Soft blocks placed safely near wall clouds',
          'Play gentle movement music'
        ],
        whatToSay: ['Jump.', 'Reach.', 'Up.', 'Touch.', 'Cloud.'],
        goal: 'Move, climb & balance using whole body'
      },
      {
        name: 'Runway Takeoff & Landing',
        description: 'Children move like airplanes—walking, balancing, taking off, and landing—using runway paths, wobble boards, slant blocks, and toy planes.',
        setup: [
          'Create simple runway pathway using tape',
          'Place wobble board along pathway',
          'Slanting soft block along pathway',
          'Basket with small toy planes',
          'Landing cone at end'
        ],
        whatToSay: ['Go.', 'Balance.', 'Up.', 'Land.', 'Again.'],
        goal: 'Move to sounds & simple cues'
      },
      {
        name: 'Windy Day Spin (Spin + Stop)',
        description: 'Children spin inside a taped circle using ribbon wands and bubbles, stopping and watching bubbles land.',
        setup: [
          'Tape one clear circle on floor per child space',
          'One ribbon wand per child',
          'Bubble solution with adult',
          'Parents tie two ribbons loosely on child\'s wrists'
        ],
        whatToSay: ['Spin.', 'Stop.', 'Wait.', 'Bubble.', 'Again.'],
        goal: 'Move to sounds & simple cues'
      }
    ],
    materials: ['Large paper sheets with cloud shapes', 'Thick chalk', 'Bowls of water', 'Scarves', 'Large rings', 'Rope', 'Paper clouds (hanging)', 'Ribbon wands', 'Soft blocks', 'Tape (floor & wall clouds)', 'Wobble board', 'Slant block', 'Small toy planes', 'Landing cone', 'Bubble solution', 'Speaker for music']
  },

  'Tunnel Adventure': {
    overview: 'A movement playdate exploring tunnels and rolling. Children develop gross motor skills, hand control, and body awareness through crawling, rolling balls, threading rings, driving cars, and body rolling.',
    freePlay: {
      purpose: 'Children crawl through soft block tunnels and carry or guide plush toys through the tunnels, bringing them from one side to the other.',
      setup: [
        'Create 2–3 tunnels using soft blocks arranged to form tunnel openings large enough for crawling',
        'Place plush toys at tunnel entrances and inside tunnels',
        'Use soft mats underneath tunnels',
        'Keep space open and uncluttered'
      ],
      teacherModels: 'Teacher crawls through tunnel carrying plush toy once. Parents copy once. Parents pause and allow child to explore.',
      whatToSay: ['Crawl.', 'Through.', 'Bring.', 'Come.', 'Again.']
    },
    activities: [
      {
        name: 'Rolling Tunnels (Ball Through Tunnel Play)',
        description: 'Children roll balls through tunnel toys, drop balls through hula hoop tunnels held by parents, and throw balls through hoop tunnels.',
        setup: [
          'Tunnel toys placed safely on floor',
          'Balls in basket near tunnel entrance',
          'Hula hoops (one per parent) — held vertically to create tunnel opening',
          'Parents can change hoop height (low, medium, high) and hold hoops in sequence for a longer tunnel'
        ],
        whatToSay: ['Roll.', 'Drop.', 'Through.', 'Go.', 'Again.'],
        goal: 'Practice little hand & finger control'
      },
      {
        name: 'Rings Through Scarves',
        description: 'Children balance rings on their head, then move rings through a spiral tunnel pathway made with tubes and scarves.',
        setup: [
          'Part 1 — Balance warm-up: One ring per child, open walking space',
          'Part 2 — Spiral tunnel pathway: Lay cardboard tubes on floor in spiral or curved path, tie scarves between some tubes to create tunnel sections, place rings loosely on tubes and scarves, place 2–3 containers along the pathway'
        ],
        whatToSay: ['Balance.', 'Move.', 'Through.', 'Put.', 'Again.'],
        goal: 'Practice little hand & finger control'
      },
      {
        name: 'Little Tunnels for Little Cars',
        description: 'Children drive small cars through pop-up tunnels, exploring in-and-out movement.',
        setup: [
          'Pop-up tunnels',
          'Small cars'
        ],
        whatToSay: ['Go.', 'In.', 'Out.'],
        goal: 'Move with simple cues (follow / stop–go)'
      },
      {
        name: 'Roll Like a Tunnel',
        description: 'Children roll on yoga mats and explore rolling body movement.',
        setup: [
          'Yoga mats',
          'Round soft blocks nearby',
          'Open safe space'
        ],
        whatToSay: ['Roll.', 'Slow.', 'Stop.'],
        goal: 'Move with simple cues (stop–go, fast–slow)'
      }
    ],
    materials: ['Soft blocks (for tunnels)', 'Plush toys', 'Soft mats', 'Tunnel toys', 'Balls', 'Hula hoops', 'Rings', 'Cardboard tubes', 'Scarves', 'Containers', 'Pop-up tunnels', 'Small cars', 'Yoga mats', 'Round soft blocks']
  },
  'Stars & Moon': {
    overview: 'An art playdate exploring the night sky\'s textures and colours. Children discover deep blues, shimmering stars, and glowing moons through sensory play, sponges, collage, and resist painting.',
    freePlay: {
      purpose: 'To spark curiosity and invite children into a calm, night-sky atmosphere through highly tactile, contrasting materials.',
      setup: [
        'Set up a central dark blue fabric or mat on the floor with: crinkly foil shapes (stars), large soft sensory balls (moons)',
        'Materials should be spread out neatly so children can see everything and choose what draws them in.'
      ],
      teacherModels: 'The teacher scrunches a foil star once and pauses. The teacher rolls a moon ball once and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Touch.', 'Crinkle.', 'Moon.', 'Roll.', 'Your turn.']
    },
    activities: [
      {
        name: 'Night Sky Sensory Table',
        description: 'Children scoop and pour blue chia seeds and search for hidden foil stars.',
        setup: [
          'Sensory table (or deep trays) with blue chia seeds',
          'Hidden foil stars + scoops + small bowls',
          'One defined space per child (so materials don\'t mix immediately)',
          'Keep trays shallow so it doesn\'t spill instantly'
        ],
        whatToSay: ['Scoop.', 'Pour.', 'Feel.', 'Find.'],
        goal: 'Explore sensory textures through hands-on play'
      },
      {
        name: 'Star & Moon Sponge Painting',
        description: 'Children dab and drag blue, white, and black paint with star and moon sponges, then paint over stencils to reveal the shapes.',
        setup: [
          'Thick paper taped to the table',
          'Star and moon stencils + sponges',
          'Shallow plates with blue, white, and black paint',
          'Keep sponges separated by colour initially'
        ],
        whatToSay: ['Dip.', 'Dab.', 'Mix.', 'Lift.'],
        goal: 'Try simple art tools & create lines, dots, and patterns'
      },
      {
        name: 'Moon Collage with Blue Paper Bits',
        description: 'Children stick small blue paper bits inside a full moon stencil, filling the space to create a textured moon.',
        setup: [
          'One paper per child with a full moon stencil',
          'Bowls of pre-torn small blue paper bits',
          'Glue sticks',
          'A clear "drying spot"'
        ],
        whatToSay: ['Stick.', 'Press.', 'Fill.', 'More.'],
        goal: 'Spot colours and textures through hands-on play'
      },
      {
        name: 'Magic Moon & Stars Painting',
        description: 'Children drip paint with droppers and discover hidden moon and star shapes through a simple crayon-resist effect.',
        setup: [
          'One paper per child with stars and moons pre-drawn in white wax crayon',
          'Small cups of watered-down dark blue paint',
          'Droppers / pipettes',
          'Keep cups half-filled to avoid large spills'
        ],
        whatToSay: ['Squeeze.', 'Drip.', 'Look.', 'Magic.'],
        goal: 'Try simple art tools & create lines, dots, and patterns'
      }
    ],
    materials: ['Sensory bins / deep trays', 'Blue chia seeds & foil stars', 'Star and moon sponges', 'Washable paint (blue, white, black)', 'Thick paper / cardstock', 'Moon and star stencils', 'Small blue paper bits & glue sticks', 'White wax crayons', 'Liquid watercolours & droppers', 'Dark blue fabric & crinkly shapes']
  },
  'Rainbow Swirl': {
    overview: 'A bright colour studio exploring rainbow shades. Children discover scooping, sorting, sticking, and light-filled art play through coloured rice, sponges, pom-poms, and cellophane.',
    freePlay: {
      purpose: 'To spark curiosity and invite children into a bright, colourful atmosphere through movement and soft textures.',
      setup: [
        'Set up a central open space on the floor with: colourful play silks or scarves (rainbow colours), soft colourful sensory balls',
        'Materials should be spread out neatly so children can see everything and choose what draws them in.'
      ],
      teacherModels: 'The teacher waves a red silk once and pauses. The teacher rolls a colourful ball once and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Wave.', 'Soft.', 'Colour.', 'Roll.', 'Your turn.']
    },
    activities: [
      {
        name: 'Rainbow Rice Sensory Table',
        description: 'Children scoop and pour coloured rice, then use blocks to sort and match rainbow colours.',
        setup: [
          'Sensory table (or deep trays) with mixed coloured rice',
          'Coloured blocks + scoops + small bowls',
          'One defined space per child (so materials don\'t mix immediately)',
          'Keep trays shallow so it doesn\'t spill instantly'
        ],
        whatToSay: ['Scoop.', 'Pour.', 'Match.', 'Red.'],
        goal: 'Explore sensory textures through hands-on play'
      },
      {
        name: 'Group Rainbow Sponge Paint',
        description: 'Children sponge colours along large rainbow arches on a shared mat, building one rainbow together.',
        setup: [
          'Large shared paper taped to the floor with pre-drawn rainbow arches',
          'Shallow plates with rainbow paint colours + sponges',
          'Keep sponges separated by colour initially'
        ],
        whatToSay: ['Dip.', 'Dab.', 'Together.', 'Colour.'],
        goal: 'Try simple art tools & create lines, dots, and patterns'
      },
      {
        name: 'Pom-Pom Rainbow Line',
        description: 'Children place pom-poms in rainbow order along a pre-drawn rainbow, noticing colour sequence and pattern.',
        setup: [
          'One paper per child with pre-drawn rainbow lines (covered in sticky contact paper)',
          'Bowls of sorted coloured pom-poms',
          'A clear workspace'
        ],
        whatToSay: ['Place.', 'Line.', 'Yellow.', 'More.'],
        goal: 'Spot colours and patterns through hands-on play'
      },
      {
        name: 'Cellophane Rainbow Window',
        description: 'Children place crinkled cellophane inside a rainbow stencil and hold it to the light to see glowing colours appear.',
        setup: [
          'One rainbow stencil per child (backed with sticky contact paper)',
          'Bowls of pre-cut colourful cellophane bits',
          'A clear "window spot" (near lamp / light / window)'
        ],
        whatToSay: ['Crinkle.', 'Stick.', 'Light.', 'Look.'],
        goal: 'Spot colours and light through hands-on play'
      }
    ],
    materials: ['Sensory bins / deep trays', 'Coloured rice (rainbow colours)', 'Coloured blocks for sorting', 'Scoops & small bowls', 'Large shared paper / mat', 'Washable paint (rainbow colours)', 'Sponges', 'Pom-poms (rainbow colours)', 'Clear contact paper / tape', 'Rainbow stencils', 'Pre-cut cellophane bits (rainbow colours)', 'Colourful play silks / scarves']
  },
  'Little Bird Songs': {
    overview: 'A music and storytelling playdate built around bird songs and sounds. Children explore pitch, rhythm, listening, and storytelling through bird props, shaking bird feeders, and passing games to bring the bird world to life.',
    freePlay: {
      purpose: 'To gently invite children into music and storytelling through bird sounds, colourful visuals, and simple sound-makers before structured activities begin.',
      setup: [
        'Bird cutouts and a low tree visual placed at child eye level or flat on the floor',
        'Soft floor mats in a circle',
        'One small basket with empty jars and soft balls',
        'Optional: speaker with soft bird songs playing quietly',
        'Keep the space calm and uncluttered'
      ],
      teacherModels: 'The teacher sits and quietly shakes a jar with a soft ball once, points to a bird picture, and taps a high spot on the tree once. Movements are slow and repeated. Parents watch first, copy once, then pause and allow the child to respond.',
      whatToSay: ['Bird.', 'Listen.', 'Shake.', 'Your turn.']
    },
    activities: [
      {
        name: 'Birdy Goes Up the Tree',
        description: 'Children place birds at different heights on a tree and explore fast and slow, loud and soft, and high and low sounds.',
        setup: [
          'Large tree visual placed safely at child level',
          'Bird cutouts with sticky tack or velcro',
          'A simple instrument (like a drum or shaker) nearby to model high/low and fast/slow sounds'
        ],
        whatToSay: ['Up.', 'Down.', 'Listen.', 'High.'],
        goal: 'Make a sound and hear what happens'
      },
      {
        name: 'All the Colourful Birds Story',
        description: 'Children listen to All the Colourful Birds with colourful bird props, joining in through sound, movement, and story play.',
        setup: [
          'All the Colourful Birds book',
          'One colourful bird prop per child',
          'Children seated in circle',
          'Parents seated behind or beside child'
        ],
        whatToSay: ['Bird.', 'Fly.', 'Colour.', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      },
      {
        name: 'Bird Feeder Sound',
        description: 'Children fill jars or taped cups with seeds, grains, beads, and soft balls, then shake them to hear different bird-feeder sounds.',
        setup: [
          'One clear plastic jar/cup per child',
          'Small bowls of seeds, grains, large beads, and soft balls',
          'Tape to seal cups safely once filled',
          'Scoops and spoons',
          'Keep bowls half-filled so it doesn\'t spill instantly'
        ],
        whatToSay: ['Fill.', 'Shake.', 'Listen.', 'Loud.'],
        goal: 'Make a sound and hear what happens'
      },
      {
        name: 'Bird Song Passing Game — Mama Makes Sound',
        description: 'Children pass bird puppets in a circle. When the sound stops, the child holding one makes that bird\'s sound.',
        setup: [
          'One or two bird puppets',
          'Soft mats in a circle',
          'Parents help guide the passing motion hand-to-hand',
          'Teacher controls the pausing of the song or chant'
        ],
        whatToSay: ['Pass.', 'Stop.', 'Tweet.', 'Listen.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      }
    ],
    materials: ['Colourful bird cutouts (laminated)', 'Large tree visual (felt or paper)', 'All the Colourful Birds book', 'Clear plastic jars or cups with lids/tape', 'Seeds, grains, large beads, and soft balls', 'Scoops and small bowls', 'Bird puppets or soft toy birds', 'Soft mats', 'Optional: speaker for bird songs']
  },
  'Ocean Beats': {
    overview: 'A lively music and storytelling playdate built around ocean beats. Children explore water, rhythm, puppets, and movement through sea-themed play, ocean drums, and shark chase games.',
    freePlay: {
      purpose: 'To gently invite children into music and storytelling through water sounds, sea visuals, and simple sound-makers before structured activities begin.',
      setup: [
        'Soft floor mats in a circle',
        'One shallow tray with a little water, a sieve, and a water resistant fish toy or rubber balls with fish drawn on them nearby',
        'Optional: speaker with soft ocean wave sounds playing quietly',
        'Keep the space calm and uncluttered'
      ],
      teacherModels: 'The teacher sits and quietly scoops water with a sieve once, letting it drip, and points to a fish. Movements are slow and repeated. Parents watch first, copy once, then pause and allow the child to respond.',
      whatToSay: ['Water.', 'Drip.', 'Fish.', 'Your turn.']
    },
    activities: [
      {
        name: 'Water Shower with Colander & Sieves',
        description: 'Children pour and watch water move through a colander and sieves, noticing how each tool changes the flow.',
        setup: [
          'One shallow water tray per child',
          'Colanders, sieves, and small pouring cups',
          'Towels underneath trays',
          'Ocean wave sounds playing softly in background'
        ],
        whatToSay: ['Scoop.', 'Pour.', 'Shower.', 'Look.'],
        goal: 'Explore sensory textures through hands-on play'
      },
      {
        name: 'Make Your Own Ocean Drum',
        description: 'Children make simple ocean drums using paper plates and rice, then shake and listen to the sea-like sound.',
        setup: [
          'Two paper plates per child',
          'Small bowls of rice or grains',
          'Tape (pre-torn on table edge for easy parent use)',
          'Keep bowls half-filled so it doesn\'t spill instantly'
        ],
        whatToSay: ['Pour.', 'Seal.', 'Shake.', 'Listen.'],
        goal: 'Make a sound and hear what happens'
      },
      {
        name: 'Machhli Jal Ki Rani Hai',
        description: 'Children join in a playful song-and-puppetry experience with fish characters, actions, and movement.',
        setup: [
          'One fish puppet or laminated cutout per child',
          'Children seated in circle',
          'Parents seated behind or beside child'
        ],
        whatToSay: ['Fish.', 'Swim.', 'Water.', 'Again.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      },
      {
        name: 'Jaws Game (Slippery Fish)',
        description: 'Children "swim" under arches made by parents\' arms. The teacher leads the "Slippery Fish" song, and on every "Gulp! Gulp! Gulp!", parents gently drop their arms to catch the children.',
        setup: [
          'Large open space with soft mats',
          'Parents pair up to form arm arches',
          'Teacher sings the verses: "A slippery fish... Swimming in the wa-ter... Gulp! Gulp! Gulp!"'
        ],
        whatToSay: ['Swim.', 'Under.', 'Gulp.', 'Caught.'],
        goal: 'Sing-and-act familiar songs and rhymes'
      }
    ],
    materials: ['Shallow water trays / sensory bins', 'Colanders, sieves, and small pouring cups', 'Towels', 'Sturdy paper plates', 'Rice or small grains', 'Tape (for sealing plates)', 'Fish puppets / cutouts', 'Shark toy / puppet', 'Soft mats', 'Optional: speaker for ocean sounds']
  },
  'Paint the Ocean Blue': {
    overview: 'A big ocean art studio exploring blue shades, flowing paint, and sea-inspired textures. Children discover dropping, spraying, rolling, collage, and sponge dabbing to create an underwater voyage.',
    freePlay: {
      purpose: 'To gently invite children into a flowing, ocean-like atmosphere through soft blue textures and simple shapes before structured activities begin.',
      setup: [
        'Set up a central open space on the floor with: blue play silks or sheer fabric spread like waves, soft sponge shapes (fish/turtles)',
        'Materials should be spread out neatly so children can see everything and choose what draws them in.'
      ],
      teacherModels: 'The teacher waves a blue silk slowly up and down once and pauses. The teacher squishes a soft sponge fish once and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Wave.', 'Blue.', 'Squish.', 'Your turn.']
    },
    activities: [
      {
        name: 'Drop & Spray',
        description: 'Children use brushes, droppers, spray bottles, and scrapers to spread different shades of blue on large paper.',
        setup: [
          'Large shared paper securely taped to the floor or tables',
          'Small spray bottles (half-filled with watered-down blue paint)',
          'Droppers, thick brushes, and scrapers spread out nearby',
          'Keep bottles easy to squeeze for little hands'
        ],
        whatToSay: ['Spray.', 'Drop.', 'Spread.', 'Blue.'],
        goal: 'Try simple art tools & create lines, dots, and patterns'
      },
      {
        name: 'Roller Painting & Paper Folding',
        description: 'Children roll blue paint on paper, then fold it to discover mirrored patterns.',
        setup: [
          'One thick paper per child (pre-folded in half, then opened flat)',
          'Small paint rollers',
          'Shallow trays with blue paint'
        ],
        whatToSay: ['Roll.', 'Fold.', 'Press.', 'Open.'],
        goal: 'Try simple art tools & create marks and patterns'
      },
      {
        name: 'Blue Bits Tissue Collage',
        description: 'Children tear blue paper and stick it over wave shapes, carefully leaving the pre-made fish visible.',
        setup: [
          'One paper per child with wave outlines and pre-stuck fish cutouts',
          'Bowls of blue tissue paper',
          'Glue sticks'
        ],
        whatToSay: ['Tear.', 'Stick.', 'Wave.', 'Fish.'],
        goal: 'Spot colours and textures through hands-on play'
      },
      {
        name: 'Sponge Dabbing',
        description: 'Children use sponges to dab paint over pre-made fish and turtle shapes, lifting the stencils to reveal the shapes left behind.',
        setup: [
          'Thick paper with pre-cut fish and turtle stencils lightly taped down',
          'Sponges',
          'Shallow plates of blue paint',
          'A clear workspace'
        ],
        whatToSay: ['Dip.', 'Dab.', 'Turtle.', 'Lift.'],
        goal: 'Try simple art tools & create lines, dots, and patterns'
      }
    ],
    materials: ['Large shared paper / thick paper', 'Washable tempera paint (various shades of blue)', 'Paintbrushes, droppers, small spray bottles, paint scrapers', 'Small paint rollers', 'Blue tissue paper / paper bits', 'Glue sticks', 'Pre-cut wave shapes, fish, and turtle shapes', 'Sponges', 'Blue play silks / sheer blue fabric']
  },
  'Glowing Fish Day': {
    overview: 'A shimmering underwater studio filled with light reflection and tactile resistance. Children explore the textures of the deep sea through metallic foils, fluid movements, and a cozy underwater cave to create a vibrant underwater voyage.',
    freePlay: {
      purpose: 'To gently invite children into a soft "underwater cave" atmosphere using draped fabrics and flowing textures before structured activities begin.',
      setup: [
        'Set up a cozy "underwater cave" by draping blue and green sheer fabrics over a low table or frame',
        'Place soft pool noodles (standing like coral) and drape ribbons nearby',
        'Scatter "jellyfish" (paper bowls with trailing ribbons) for tactile exploration'
      ],
      teacherModels: 'The teacher slowly drapes a sheer blue fabric over a pool noodle and pauses. The teacher gently taps a jellyfish and watches it sway. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Soft.', 'Sway.', 'Blue.', 'Your turn.']
    },
    activities: [
      {
        name: 'Fish Stones & Pebbles',
        description: 'Children explore stones and pebbles to create fishy patterns, arrangements, and textured sea scenes.',
        setup: [
          'Large low-profile wooden trays filled with a thin layer of sand',
          'Smooth river stones and glass pebbles spread in small bowls'
        ],
        whatToSay: ['Smooth.', 'Hide.', 'Stone.', 'Line.'],
        goal: 'Spot colours and textures through hands-on play'
      },
      {
        name: 'Sparkly Fish Sensory Bags',
        description: 'Children press and move glitter, colour, and fish shapes inside sealed, taste-safe sensory bags.',
        setup: [
          'Large sensory bags filled with clear aloe gel and glitter',
          'Flat fish cutouts tucked inside the gel',
          'Bags securely taped to the floor or tables on all four sides'
        ],
        whatToSay: ['Push.', 'Squish.', 'Find.', 'Fish.'],
        goal: 'Try simple art tools & create lines, dots, and patterns'
      },
      {
        name: 'Textured Fins',
        description: 'Children decorate fish fins with layered textures, noticing shape, detail, and touch.',
        setup: [
          'Large cardboard fish silhouettes (one per child)',
          'Bowls of pre-cut textured "fins" (bubble wrap, felt, corduroy fabric)',
          'Kid-safe glue sticks'
        ],
        whatToSay: ['Bumpy.', 'Sticky.', 'Press.', 'Fin.'],
        goal: 'Spot colours and textures through hands-on play'
      },
      {
        name: 'Shiny Foil Fish',
        description: 'Children create fish art with shiny foil, exploring crinkle, reflection, and movement.',
        setup: [
          'Pre-cut fish shapes made of heavy-duty aluminum foil',
          'Brightly coloured tempera paint sticks',
          'Cotton swabs for smudging'
        ],
        whatToSay: ['Crinkle.', 'Shiny.', 'Draw.', 'Dots.'],
        goal: 'Try simple art tools & create lines, dots, and patterns'
      }
    ],
    materials: ['Smooth river stones and blue/green glass pebbles', 'Large low trays and fine sand', 'Clear aloe vera gel (taste-safe)', 'Heavy-duty zip bags and silver glitter', 'Flat plastic fish cutouts and cardboard fish silhouettes', 'Textured materials (corrugated card, bubble wrap, corduroy fabric, felt)', 'Heavy-duty aluminum foil (pre-cut into fish shapes)', 'Brightly coloured tempera paint sticks and cotton swabs', 'Blue and green sheer fabrics, pool noodles, and ribbons']
  },
  'Sea Animal Rescue Day': {
    overview: 'A caring ocean rescue studio where children help sea animals through sorting, freeing, and matching play. Children explore the concepts of rescuing, cleaning, and caring for the ocean using their hands in a soft, engaging environment.',
    freePlay: {
      purpose: 'To gently invite children into a caring "ocean rescue" atmosphere through soft textures and simple sorting play before structured activities begin.',
      setup: [
        'Set up a central open space with a soft blue blanket or play silk acting as the ocean',
        'Place a few sea animals on the blanket and a soft "rescue boat" (a small shallow basket) nearby'
      ],
      teacherModels: 'The teacher slowly picks up a turtle, places it gently into the basket, and pauses. The teacher pats the turtle softly. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Turtle.', 'Rescue.', 'Gentle.', 'Your turn.']
    },
    activities: [
      {
        name: 'Sea Animals Stuck in Net',
        description: 'Children free sea animal toys caught in thick yarn, helping rescue them with careful hands.',
        setup: [
          'Small baskets loosely wrapped with thick, brightly coloured yarn or fabric strips (avoid thin threads for safety)',
          'Place plastic sea animals inside the baskets so children have to reach through or pull the yarn away to "free" them'
        ],
        whatToSay: ['Pull.', 'Help.', 'Out.', 'Free.'],
        goal: 'Develop fine motor skills and spatial awareness through hands-on play'
      },
      {
        name: 'Pull Out All Plastic Bottles',
        description: 'Children sort sea animals and plastic bottles into separate groups, exploring ocean clean-up through play.',
        setup: [
          'A large low tray filled with a blue play silk or a very shallow layer of water',
          'Place plastic sea animals and clean, empty plastic bottles inside',
          'Provide a separate "recycle" bin (a basket) next to the tray'
        ],
        whatToSay: ['Bottle.', 'Out.', 'Clean.', 'Basket.'],
        goal: 'Explore sorting and object permanence through hands-on play'
      },
      {
        name: 'Feed the Fishes',
        description: 'Children feed large cardboard fish the right items by pushing "food" into their open mouths.',
        setup: [
          'Sturdy cardboard boxes with large fish faces drawn on them, with mouths cut wide open',
          'Baskets of large coloured pompoms or soft fabric balls ("fish food") placed next to the boxes'
        ],
        whatToSay: ['Hungry.', 'Feed.', 'Push.', 'Eat.'],
        goal: 'Develop hand-eye coordination and spatial relationships'
      },
      {
        name: 'Baby Fish Mama Fish',
        description: 'Children find all the baby fish that match the colour of their mama fish.',
        setup: [
          'Large solid-coloured "Mama" fish mats (Red, Blue, Yellow) placed flat on the floor',
          'A basket of smaller "Baby" fish cutouts in matching solid colours placed nearby'
        ],
        whatToSay: ['Baby.', 'Mama.', 'Match.', 'Red.'],
        goal: 'Spot colours and shapes through hands-on play'
      }
    ],
    materials: ['Plastic sea animal toys (turtles, whales, dolphins, fish)', 'Thick yarn or soft fabric strips', 'Small open baskets or baking racks', 'Clean empty small plastic bottles', 'Large low trays and blue play silks or towels', 'Large sturdy cardboard boxes', 'Large pompoms or soft fabric balls', 'Large "Mama" fish mats in solid primary colours', 'Small "Baby" fish cutouts in matching colours']
  },
  'Baby Turtles on the Shore': {
    overview: 'A calm shoreline studio where children explore turtle shells, sandy textures, and simple sea-life art. Children discover pressing, rolling, patterning, and pulling to bring baby turtles to life on the shore.',
    freePlay: {
      purpose: 'To gently invite children into a calm "shoreline" atmosphere by exploring "turtle nests" and practicing spatial positioning before structured activities begin.',
      setup: [
        'Set up an open floor space scattered with shallow, soft woven baskets or round floor cushions with an indent (the "nests")',
        'Place a few large, soft white balls or large smooth wooden eggs ("turtle eggs") inside and around the nests'
      ],
      teacherModels: 'The teacher slowly picks up an "egg," places it gently inside a "nest," and pauses. The teacher pats the egg softly. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Egg.', 'Nest.', 'Safe.', 'Your turn.']
    },
    activities: [
      {
        name: 'Rock Turtle Sensory Table',
        description: 'Children decorate pre-drawn turtles and starfish with rocks, filling the shapes with texture and pattern.',
        setup: [
          'Large low trays filled with a thin layer of taste-safe sand',
          'Large laminated outlines of turtles and starfish placed in the trays',
          'Small bowls of large, smooth river stones'
        ],
        whatToSay: ['Stone.', 'Shell.', 'Place.', 'Sand.'],
        goal: 'Spot colours and textures through hands-on play'
      },
      {
        name: 'Turtle Shell Clay Dots',
        description: 'Children press clay dots onto a laminated sea turtle to build its shell design.',
        setup: [
          'One laminated sea turtle mat per child',
          'Small, pre-rolled balls of soft playdough (in greens and browns) placed in shallow bowls'
        ],
        whatToSay: ['Squish.', 'Press.', 'Dot.', 'Shell.'],
        goal: 'Develop fine motor skills and spatial awareness through hands-on play'
      },
      {
        name: 'Turtle Shell Impressions',
        description: 'Children make clay turtles and use tools like Q-tips and stampers to create shell impressions.',
        setup: [
          'Large lumps of soft playdough shaped into simple turtle bodies on individual mats',
          'Small baskets of safe impression tools (Q-tips, thick wooden dowels, or toy block edges)'
        ],
        whatToSay: ['Poke.', 'Press.', 'Mark.', 'Shell.'],
        goal: 'Try simple art tools & create lines, dots, and patterns'
      },
      {
        name: 'Baby Turtle Race',
        description: 'Children pull paper-cup turtles along a thread and slide them across the shore.',
        setup: [
          'Paper cups decorated to look like turtles, with a hole punched on each side',
          'Thick string or yarn threaded through the cups and securely taped at both ends to the floor or low furniture'
        ],
        whatToSay: ['Pull.', 'Slide.', 'Turtle.', 'Go.'],
        goal: 'Explore cause and effect and hand-eye coordination'
      }
    ],
    materials: ['Large low trays and taste-safe sand', 'Large smooth river stones', 'Laminated sea turtle and starfish outlines', 'Soft playdough or clay (green and brown)', 'Safe impression tools (Q-tips, thick wooden dowels)', 'Paper cups (decorated like turtles)', 'Thick string or yarn', 'Shallow woven baskets or round floor cushions', 'Large soft white balls or large wooden eggs']
  },
  'Baby Beluga Sings': {
    overview: 'A calm ocean world of songs, bubbles, and water play where children explore rhythm and gentle underwater movement. Children discover scooping, ringing, swaying, and popping as they move to the rhythm of the sea.',
    freePlay: {
      purpose: 'To gently invite children into an auditory "ocean wave" atmosphere using soft sounds and gentle rhythm before structured activities begin.',
      setup: [
        'Set up a soft, comfortable seating area on the floor using a large blue mat',
        'Scatter a few large "ocean drums" (or sealed wave shakers) and large, chunky bells around the mat'
      ],
      teacherModels: 'The teacher slowly tilts an ocean drum to make a "swoosh" wave sound and pauses. The teacher gently rings a chunky bell and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Listen.', 'Swoosh.', 'Ring.', 'Your turn.']
    },
    activities: [
      {
        name: 'Beluga Bay Water Play',
        description: 'Children scoop, pour, and float boats and sea animals, exploring how things move in water.',
        setup: [
          'Large, low water basins filled with a couple of inches of water',
          'Provide small plastic cups, scoops, floating boats, and plastic beluga whales or fish',
          'Keep thick towels nearby for spills'
        ],
        whatToSay: ['Scoop.', 'Pour.', 'Splash.', 'Float.'],
        goal: 'Explore cause and effect and fluid movement through hands-on play'
      },
      {
        name: 'Beluga Puppet Song with Bells',
        description: 'Children move beluga puppets while ringing bells and listening to the Baby Beluga song.',
        setup: [
          'One soft beluga puppet or plush toy per child, placed next to a chunky bell or ribbon bell',
          'Play the "Baby Beluga" track softly in the background'
        ],
        whatToSay: ['Swim.', 'Ring.', 'Listen.', 'Whale.'],
        goal: 'Develop auditory discrimination and hand-eye coordination'
      },
      {
        name: 'Parachute Ocean Waves',
        description: 'Children sit or lie under a parachute as it rises and falls like ocean waves, with pom-poms, ribbons, and music.',
        setup: [
          'A large blue parachute held by the teacher and parents',
          'Place soft white and blue pom-poms ("sea foam") in the center of the parachute to bounce around'
        ],
        whatToSay: ['Up.', 'Down.', 'Wave.', 'Under.'],
        goal: 'Develop gross motor skills and spatial awareness'
      },
      {
        name: 'Bubble-Pop Rhythm Play',
        description: 'Children watch bubbles pop and clap or shake ribbon bells to match the rhythm of each pop.',
        setup: [
          'Teacher holds a large bubble wand and non-toxic bubble solution',
          'Provide each child with a ribbon bell (or they can simply use their hands to clap)'
        ],
        whatToSay: ['Float.', 'Pop.', 'Clap.', 'Shake.'],
        goal: 'Develop hand-eye coordination and auditory rhythm'
      }
    ],
    materials: ['Large low water basins or water tables', 'Small plastic cups, scoops, floating boats, and plastic sea animals', 'Beluga whale hand puppets or soft beluga toys', 'Large, chunky toddler-safe bells or ribbon bells', 'Large blue parachute', 'Soft blue and white pom-poms', 'Non-toxic bubble solution and wands', 'Ocean drums (or sealed flat containers with beads inside)']
  },
  'Soft Things Basket': {
    overview: 'A soft, calming sensory space where children pull, thread, squish, and explore gentle textures with their hands. Children discover tactile resistance, fine motor manipulation, and colour mixing in a cozy, hands-on environment.',
    freePlay: {
      purpose: 'To gently invite children into a calming, tactile atmosphere by exploring softness and practicing "transporting" schemas before structured activities begin.',
      setup: [
        'Set up an open floor space with a few large, shallow baskets in the center',
        'Fill the main baskets with oversized soft items (giant yarn balls, fleece squares, large pom-poms)',
        'Place smaller, empty baskets nearby'
      ],
      teacherModels: 'The teacher slowly picks up a giant soft pom-pom, gently brushes it against their cheek or hand, places it into an empty basket, and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Soft.', 'Feel.', 'Move.', 'Your turn.']
    },
    activities: [
      {
        name: 'Sticky Yarn Wall',
        description: 'Children pull and place yarn on a taped wall, exploring stretch, stick, and movement.',
        setup: [
          'A low wall space or sturdy easel covered in clear contact paper (sticky side out)',
          'Small baskets of thick yarn pieces placed on the floor right below the sticky surface'
        ],
        whatToSay: ['Stick.', 'Press.', 'Pull.', 'Yarn.'],
        goal: 'Explore cause and effect and tactile resistance through hands-on play'
      },
      {
        name: 'Felt Flowers Yarn Tub',
        description: 'Children choose yarn and felt flowers, then thread the flowers onto the yarn.',
        setup: [
          'Low, shallow tubs containing large felt flowers with wide, pre-cut holes',
          'Provide thick, stiffened yarn (or yarn with ends tightly wrapped in tape to act as a "needle")'
        ],
        whatToSay: ['Push.', 'Pull.', 'Thread.', 'Flower.'],
        goal: 'Develop fine motor skills and hand-eye coordination'
      },
      {
        name: 'Colourful Cotton Bag',
        description: 'Children press cotton and foam inside a zip bag and add colour with droppers to make soft, squishy patterns.',
        setup: [
          'Heavy-duty zip bags pre-filled with dry cotton balls and soft foam pieces',
          'Small cups of coloured water and large toddler-safe droppers',
          'Note: Parents help the child drop the colour in, securely seal the bag, and then lay it flat for squishing'
        ],
        whatToSay: ['Drop.', 'Colour.', 'Squish.', 'Soft.'],
        goal: 'Develop fine motor skills and spatial awareness through hands-on play'
      },
      {
        name: 'Squishy Balloons',
        description: 'Children fill and explore balloons with different materials, then match what they feel to picture clues.',
        setup: [
          'Small bowls of filling materials (flour, dry beans, cornstarch) and wide funnels',
          'Uninflated heavy-duty balloons',
          'Laminated picture cards showing the different fillings',
          'Note: Parents hold the balloon and funnel securely while the child scoops and drops the materials in'
        ],
        whatToSay: ['Scoop.', 'Pour.', 'Squish.', 'Match.'],
        goal: 'Explore tactile discrimination and object permanence'
      }
    ],
    materials: ['Large, shallow woven baskets', 'Oversized soft items (giant yarn balls, fleece squares, large faux-fur pom-poms)', 'Clear contact paper (sticky side out) or wide painter\'s tape', 'Thick, brightly coloured yarn pieces', 'Large felt flower cutouts with wide pre-cut center holes', 'Thick stiffened yarn or shoelaces', 'Heavy-duty zip bags', 'Cotton balls and soft foam pieces', 'Large toddler-safe droppers and small cups of coloured water', 'Thick heavy-duty balloons and wide funnels', 'Filling materials (flour, dry beans, cornstarch)', 'Laminated picture cards']
  },
  'Busy Builders': {
    overview: 'A construction-themed movement zone where children lift, carry, stack, balance, and move like busy builders and machines. Children explore hand-eye coordination, heavy work, pushing, and scooping through hands-on physical play.',
    freePlay: {
      purpose: 'To gently invite children into a "construction site" atmosphere by exploring push-pull movements and heavy-work transporting before structured activities begin.',
      setup: [
        'Set up an open floor space cleared for movement',
        'Place large toy dump trucks or small wagons in the center',
        'Fill the trucks with soft foam blocks and place a few extra blocks on the floor nearby'
      ],
      teacherModels: 'The teacher slowly pushes a dump truck forward, picks up a soft block, places it inside the truck, and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Push.', 'Truck.', 'Block.', 'Your turn.']
    },
    activities: [
      {
        name: 'Pipe Play',
        description: 'Children fit small straw nut bolts into spaghetti pipes, working like little builders with careful hands.',
        setup: [
          'Thick straws or "spaghetti pipes" standing upright (securely poked into a low cardboard box or foam base)',
          'Large toddler-safe plastic nuts and bolts placed in shallow bowls nearby'
        ],
        whatToSay: ['Push.', 'Fit.', 'Build.', 'Turn.'],
        goal: 'Develop fine motor control and hand-eye coordination through hands-on play'
      },
      {
        name: 'Build the Towers',
        description: 'Children build towers with foam blocks on pre-taped triangle and square bases.',
        setup: [
          'Tape large triangles and squares securely on the floor',
          'Large soft foam blocks placed near the shapes to create an inviting build zone'
        ],
        whatToSay: ['Build.', 'Stack.', 'Up.', 'Crash.'],
        goal: 'Move the whole body and explore spatial relationships'
      },
      {
        name: 'Crane Walk on the Beam',
        description: 'Children carry a pool noodle like a crane load, walk along a beam, and place it down standing or lying.',
        setup: [
          'Tape one long, straight "beam" line on the floor',
          'Pool noodles cut in half provided as the "crane load" at the start of the line'
        ],
        whatToSay: ['Walk.', 'Carry.', 'Balance.', 'Drop.'],
        goal: 'Develop gross motor balance and move with simple physical cues'
      },
      {
        name: 'Slow Excavator Scoop',
        description: 'Children slowly scoop and transfer balls from tunnels and under baskets, finding ways to excavate and move them.',
        setup: [
          'Play tunnels and upside-down shallow baskets spread around the open space',
          'Large plastic balls hidden inside the tunnels and tucked under the baskets',
          'Toy scoops or small sturdy buckets placed nearby'
        ],
        whatToSay: ['Scoop.', 'Dig.', 'Find.', 'Move.'],
        goal: 'Develop core stability and cross the midline through full-body play'
      }
    ],
    materials: ['Large toy dump trucks or small wagons', 'Soft foam blocks', 'Thick straws or "spaghetti pipes"', 'Large toddler-safe plastic nuts and bolts', 'Wide painter\'s tape', 'Pool noodles (cut in half)', 'Large plastic balls', 'Play tunnels', 'Shallow baskets', 'Toy scoops or small buckets']
  },
  'Bubble Pop Up': {
    overview: 'A sensory playdate exploring bubbles, foam, and pop-up textures. Children discover blowing, popping, squishing, and scooping through bubbly, tactile play.',
    freePlay: {
      purpose: 'To gently invite children into a bubbly, playful atmosphere through safe bubble and foam materials before structured activities begin.',
      setup: [
        'Set up an open floor space with shallow trays of non-toxic bubble solution',
        'Provide bubble wands, whisks, and sponges',
        'Keep towels and wipes nearby'
      ],
      teacherModels: 'The teacher slowly dips a wand into bubble solution, blows gently, and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Bubble.', 'Pop.', 'Blow.', 'Your turn.']
    },
    activities: [
      {
        name: 'Bubble Foam Tray',
        description: 'Children scoop, squish, and spread coloured bubble foam in trays, exploring texture and colour mixing.',
        setup: [
          'Shallow trays with pre-made coloured bubble foam',
          'Scoops, cups, and spoons',
          'One tray per child'
        ],
        whatToSay: ['Scoop.', 'Squish.', 'Soft.', 'More.'],
        goal: 'Explore sensory textures through hands-on play'
      },
      {
        name: 'Bubble Wrap Stomp',
        description: 'Children walk, stomp, and jump on bubble wrap to hear and feel the pop.',
        setup: [
          'Large sheets of bubble wrap taped securely to the floor',
          'Open space for safe movement',
          'Soft mats around the edges'
        ],
        whatToSay: ['Pop.', 'Stomp.', 'Jump.', 'Again.'],
        goal: 'Move the whole body and explore cause and effect'
      },
      {
        name: 'Bubble Painting',
        description: 'Children blow coloured bubbles onto paper to create bubble-print art.',
        setup: [
          'Shallow cups with coloured bubble solution',
          'Straws (with holes for safety) or bubble wands',
          'White paper sheets',
          'Aprons and wipes nearby'
        ],
        whatToSay: ['Blow.', 'Pop.', 'Colour.', 'Print.'],
        goal: 'Try simple art tools & create patterns'
      },
      {
        name: 'Pop-Up Surprise Cups',
        description: 'Children lift cups to find hidden objects underneath, exploring object permanence and surprise.',
        setup: [
          'Opaque cups arranged upside down on a tray',
          'Small toys, pom-poms, or foam shapes hidden underneath',
          'One tray per child'
        ],
        whatToSay: ['Lift.', 'Find.', 'Surprise.', 'Again.'],
        goal: 'Explore object permanence and spatial awareness'
      }
    ],
    materials: ['Non-toxic bubble solution', 'Bubble wands and whisks', 'Shallow trays', 'Coloured bubble foam', 'Scoops, cups, and spoons', 'Bubble wrap', 'Straws (with safety holes)', 'White paper sheets', 'Opaque cups', 'Small toys and pom-poms', 'Aprons and towels']
  },
  'Little Wheels Rolling': {
    overview: 'A rolling, wheel-filled movement session where children discover how wheels turn, carts push and pull, and cars drive and stop. Children explore gross motor movement, push-pull strength, spatial awareness, and hand-eye coordination through hands-on play with ramps, carts, and little cars.',
    freePlay: {
      purpose: 'To gently invite children into the "wheels" world by rolling wheels down ramps and discovering how round things roll, speed up, and can be chased and caught before structured activities begin.',
      setup: [
        'Set up one or two low, sturdy ramps (slant boards or propped cushions) on an open floor',
        'Place a basket of large wooden wheels, round discs, and sturdy balls at the top of each ramp',
        'Keep a clear catching space at the bottom of each ramp'
      ],
      teacherModels: 'The teacher places a wooden wheel at the top of the ramp, lets it roll down, pauses, and reaches to catch it at the bottom. Parents first watch, then copy the action once, and then pause to let the child roll and catch.',
      whatToSay: ['Roll.', 'Fast.', 'Down it goes.', 'Catch!']
    },
    activities: [
      {
        name: 'Wheel Magic',
        description: 'Children push and pull little carts, wagons, and rolling vehicles across the floor, loading and unloading soft blocks as they go.',
        setup: [
          'Toddler-safe pull-along wagons, carts, or sturdy rolling vehicles, one per child where possible',
          'A basket of soft blocks or small soft toys to load, carry, and "park"'
        ],
        whatToSay: ['Push.', 'Pull.', 'Go.', 'Park.', 'One... two... three.'],
        goal: 'Explore push-pull movement and spatial awareness'
      },
      {
        name: 'Reaching in Your Car',
        description: 'Children follow taped roads, pushing soft-block cars and pretending to steer them with hula hoop wheels.',
        setup: [
          'Wide painter\'s tape laid out in intersecting straight "roads" on the floor',
          'Provide large soft foam blocks (to push as cars) and small hula hoops (to hold as steering wheels)'
        ],
        whatToSay: ['Push.', 'Steer.', 'Drive.', 'Stop.'],
        goal: 'Move the whole body and navigate spatial pathways'
      },
      {
        name: 'Taped Road Shapes',
        description: 'Children push small toy vehicles along roads made of red, yellow, and green tape shapes, following the lines and stopping at the colours.',
        setup: [
          'Painter\'s tape in red, yellow, and green stuck to the floor as simple roads and shapes',
          'A basket of small, toddler-safe toy cars and vehicles'
        ],
        whatToSay: ['Walk.', 'Stay on the line.', 'Drive.', 'Vroom.'],
        goal: 'Develop hand-eye coordination and follow simple pathways'
      },
      {
        name: 'Wheels on the Bus Music Journey',
        description: 'Children wave ribbon wands and chase floating bubbles while moving to "The Wheels on the Bus", rolling their arms round and round and stopping on cue.',
        setup: [
          'An open floor space with soft ribbon wands for each child',
          'A bubble machine or bubble wands for an adult to blow bubbles',
          'A speaker or voice for "The Wheels on the Bus", and a small toy bus if available'
        ],
        whatToSay: ['Go.', 'Stop.', 'Turn.', 'Round and round.', 'Wait.'],
        goal: 'Move to rhythm and practise start-stop body control'
      }
    ],
    materials: ['One or two low ramps or slant boards', 'Large wooden wheels, round discs, and sturdy balls', 'Toddler-safe pull-along wagons, carts, or rolling vehicles', 'Soft blocks and small soft toys', 'Wide painter\'s tape (incl. red, yellow, green)', 'Large soft foam blocks', 'Small hula hoops', 'Small toddler-safe toy cars and vehicles', 'Soft ribbon wands', 'Bubble machine or bubble wands', '"The Wheels on the Bus" music and an optional toy bus']
  },
  'Busy City Runners': {
    overview: 'A busy city movement zone where children pack, drive, ride, and fly through playful road, rail, and air adventures. Children explore spatial awareness, gross motor transport, heavy work, and hand-eye coordination through hands-on physical play.',
    freePlay: {
      purpose: 'To gently invite children into a "busy city" atmosphere by exploring push-pull movements with vehicles and simple stacking before structured activities begin.',
      setup: [
        'Set up an open floor space with wide painter\'s tape laid out as simple intersecting "roads"',
        'Place large soft foam blocks or sturdy cardboard boxes near the roads to act as "buildings"',
        'Scatter large, toddler-safe toy cars and trucks along the roads'
      ],
      teacherModels: 'The teacher slowly pushes a toy car along the tape road, stops next to a foam block, places another block on top to "build," and pauses. Parents first watch the teacher, then copy the same action once, and then pause to let the child try.',
      whatToSay: ['Drive.', 'Stop.', 'Build.', 'Your turn.']
    },
    activities: [
      {
        name: 'Busy Busy Bag Pack',
        description: 'Children pack scarves, balls, and blocks into a bag, then solve small challenges like untangling, finding, and rebuilding.',
        setup: [
          'Small tote bags or backpacks for each child',
          'Shallow baskets containing a mix of items: play scarves loosely knotted around small soft blocks, and soft plastic balls'
        ],
        whatToSay: ['Pull.', 'Pack.', 'Heavy.', 'Carry.'],
        goal: 'Develop fine motor manipulation and heavy-work transporting'
      },
      {
        name: 'Reaching in Your Car',
        description: 'Children follow taped roads and crossings, pushing soft-block cars and pretending to steer them with hula hoop wheels.',
        setup: [
          'Wide painter\'s tape laid out in intersecting straight "roads" on the floor',
          'Provide large soft foam blocks (to push as cars) and small hula hoops (to hold as steering wheels)'
        ],
        whatToSay: ['Push.', 'Steer.', 'Drive.', 'Stop.'],
        goal: 'Move the whole body and navigate spatial pathways'
      },
      {
        name: 'Sitting in the Train',
        description: 'Children and parents arrange soft blocks on taped tracks to make a train, then sit, queue, and move together with train sounds.',
        setup: [
          'Tape a long, straight "train track" line on the floor',
          'Soft foam blocks placed along the track for seating',
          'Optional: simple train whistle or shaker'
        ],
        whatToSay: ['Sit.', 'Queue.', 'Choo-choo.', 'Go.'],
        goal: 'Develop gross motor coordination and social play'
      },
      {
        name: 'Fly the Plane',
        description: 'Children run along a runway path, balance on a wobble board, and launch soft foam gliders or paper planes.',
        setup: [
          'Tape a runway pathway on the floor',
          'Low slant board or indoor toddler slide at one end',
          'Low wobble board along pathway',
          'Soft foam gliders or pre-folded paper planes (with blunt/folded tips for safety)'
        ],
        whatToSay: ['Run.', 'Balance.', 'Fly.', 'Land.'],
        goal: 'Move the whole body with balance and coordination'
      }
    ],
    materials: ['Play scarves, soft plastic balls, and small soft blocks', 'Small sturdy tote bags or toddler-sized backpacks', 'Wide painter\'s tape', 'Large soft foam blocks or sturdy cardboard boxes', 'Large toddler-safe toy cars and trucks', 'Small hula hoops', 'Low slant board and low wobble board', 'Soft foam gliders or pre-folded paper planes', 'Shallow baskets']
  },
  'Mixing Bowls': {
    overview: 'A busy, kitchen-inspired sensory space where children progress from exploring dry textures to whisking foam, squeezing water into glasses, and following simple picture clues to make their own sensory soups.',
    freePlay: {
      purpose: 'To gently invite children into the kitchen theme by exploring the physical tools — focusing on sound, size, and containment — before introducing the messy sensory elements.',
      setup: [
        'A wide floor area with a variety of empty metal mixing bowls (nested and scattered), small pots, and wooden spoons.',
        'Materials are spread out so children can safely drum, stack, or carry the bowls around.'
      ],
      teacherModels: 'The teacher sits on the floor, gently taps a large bowl with a wooden spoon to listen to the sound, and then places a smaller bowl inside a larger one.',
      whatToSay: ['Tap.', 'Loud.', 'Inside.', 'Big bowl.']
    },
    activities: [
      {
        name: 'Dry Scoop and Fill',
        description: 'Children explore metal bowls of dry oats and pasta, using scoops to carefully transfer and fill small jars with crunchy textures.',
        setup: ['One tray per child containing a mix of dry oats and pasta.', 'Two to three small jars and one sturdy metal scoop.'],
        whatToSay: ['Fill.', 'Heavy.', 'Shhh (listen to the grains).', 'Again.'],
        goal: 'Explore textures with safe materials.'
      },
      {
        name: 'Whisking Foam and "Serving"',
        description: 'Children use small whisks to whip up soapy water into thick foam, then use large spoons to scoop and serve the bubbles onto plates.',
        setup: ['Deep metal bowls with a small amount of soapy water.', 'Small hand whisks.', 'Large serving spoons and flat plastic plates nearby.'],
        whatToSay: ['Whisk.', 'Bubbles.', 'Soft.', 'Serve.'],
        goal: 'Explore textures with safe materials.'
      },
      {
        name: 'Sponge Squeeze Juice Mixing',
        description: 'Children transfer primary-coloured water using large sponges, squeezing the wet sponges into clear plastic glasses to mix new juice colours.',
        setup: ['Three central bowls of water (Red, Yellow, Blue).', 'One large sponge per child.', 'Two clear plastic glasses for each child to experiment with mixing.'],
        whatToSay: ['Dip.', 'Squeeze.', 'Wet.', 'Change!'],
        goal: 'Notice simple sensory differences (colour/wetness).'
      },
      {
        name: 'Nature Soup Recipe Match',
        description: 'Children look at simple visual recipe cards and pick those specific natural items — like leaves, petals, and citrus — to mix into their personal water bowls.',
        setup: ['Individual water bowls for each child.', 'Trays containing separated natural items (citrus, mint, petals).', 'Laminated cards showing pictures of the items to be added.'],
        whatToSay: ['Find.', 'Match.', 'Stir.', 'Smell.'],
        goal: 'Gently introduce new smells through pretend play.'
      }
    ],
    materials: ['Empty metal bowls (various sizes), pots, and wooden spoons', 'Dry oats and pasta shapes', 'Small jars with lids', 'Metal and plastic scoops', 'Small whisks', 'Dish soap (child-safe/tear-free)', 'Large spoons and serving plates', 'Large sponges', 'Primary-coloured water (Red, Blue, Yellow)', 'Clear plastic glasses', 'Visual recipe cards (simple pictures)', 'Natural items: leaves, flower petals, citrus peels']
  },
  'The Hungry Caterpillar': {
    overview: 'A musical bug world of crawling, munching sounds, and stories where children explore rhythm, tempo, and listening through hands-on play and props.',
    freePlay: {
      purpose: 'To gently invite children into the space using gross motor movement (crawling like bugs) and open-ended percussive sound.',
      setup: [
        'A bright green play tunnel stretched out across the floor to represent the caterpillar.',
        'A scatter of flat hand drums and tambourines waiting at the exit of the tunnel.'
      ],
      teacherModels: 'The teacher crawls slowly through the tunnel, pops out at the end, and playfully taps a drum with their hands.',
      whatToSay: ['Crawl.', 'Through.', 'Pop out!', 'Tap.']
    },
    activities: [
      {
        name: 'Munching Rhythm Sticks',
        description: 'Children use wooden rhythm sticks to tap out the "crunch, crunch" sounds of the hungry caterpillar, exploring fast and slow beats as he eats.',
        setup: ['Open seating on the floor.', 'One pair of wooden rhythm sticks per child.'],
        whatToSay: ['Tap.', 'Crunch.', 'Fast.', 'Slow.'],
        goal: 'Explore rhythm and tempo through hands-on instrument play.'
      },
      {
        name: 'The Hungry Caterpillar Story',
        description: 'Children listen to The Hungry Caterpillar, actively joining in by feeding small fruit props to a large caterpillar puppet and making loud munching sounds.',
        setup: ['A cozy storytelling space.', 'The teacher holds the book and the large caterpillar puppet.', 'A central basket or tray containing the small fruit props for children to reach.'],
        whatToSay: ['Look.', 'Hungry.', 'Feed him.', 'Munch!'],
        goal: 'Engage in interactive storytelling and active listening.'
      },
      {
        name: 'Make Your Own Cocoon Shaker',
        description: 'Children fill small cardboard tubes with dry beans to create their own cocoon shakers, then shake them together to make gentle, rhythmic resting sounds.',
        setup: ['Individual stations or trays for each child.', 'A cardboard tube (sealed at the bottom), a small bowl of dry beans, and a small scoop.', 'Adults keep tape on hand to quickly seal the top once filled.'],
        whatToSay: ['Scoop.', 'Fill.', 'Seal.', 'Shake gently.'],
        goal: 'Develop fine motor control and explore cause-and-effect with self-made sound.'
      },
      {
        name: 'Sleeping Caterpillars, Flying Butterflies',
        description: 'Children hide under soft play silks while the music is slow and quiet, then throw the silks up to "fly" around the room when the butterfly music starts.',
        setup: ['Clear the floor space for movement.', 'Hand one bright play silk or scarf to each child.', 'Speaker ready with contrasting tracks (slow/quiet vs. fast/upbeat).'],
        whatToSay: ['Hide.', 'Shhh.', 'Up!', 'Fly.'],
        goal: 'Respond to musical cues (tempo/dynamics) using gross motor movement.'
      }
    ],
    materials: ['Bright green play tunnel (pop-up tunnel)', 'Flat hand drums or tambourines', 'Wooden rhythm sticks', 'The Very Hungry Caterpillar board book', 'Large caterpillar puppet (or a decorated box with a mouth hole)', 'Small felt or plastic fruit props', 'Small cardboard tubes (pre-sealed on one end)', 'Dry beans and small scoops', 'Tape (for adults to seal the shakers)', 'Soft play silks or lightweight scarves', 'Music player/speaker (slow/quiet music and upbeat "flying" music)']
  },
  'Butterfly Songs': {
    overview: 'A musical bug world of crawling, munching sounds, and stories where children explore rhythm, tempo, and listening through hands-on play and props.',
    freePlay: {
      purpose: 'To gently invite children into the space using gross motor movement (crawling like bugs) and open-ended percussive sound.',
      setup: [
        'A bright green play tunnel stretched out across the floor to represent the caterpillar.',
        'A scatter of flat hand drums and tambourines waiting at the exit of the tunnel.'
      ],
      teacherModels: 'The teacher crawls slowly through the tunnel, pops out at the end, and playfully taps a drum with their hands.',
      whatToSay: ['Crawl.', 'Through.', 'Pop out!', 'Tap.']
    },
    activities: [
      {
        name: 'Munching Rhythm Sticks',
        description: 'Children use wooden rhythm sticks to tap out the "crunch, crunch" sounds of the hungry caterpillar, exploring fast and slow beats as he eats.',
        setup: ['Open seating on the floor.', 'One pair of wooden rhythm sticks per child.'],
        whatToSay: ['Tap.', 'Crunch.', 'Fast.', 'Slow.'],
        goal: 'Explore rhythm and tempo through hands-on instrument play.'
      },
      {
        name: 'The Hungry Caterpillar Story',
        description: 'Children listen to The Hungry Caterpillar, actively joining in by feeding small fruit props to a large caterpillar puppet and making loud munching sounds.',
        setup: ['A cozy storytelling space.', 'The teacher holds the book and the large caterpillar puppet.', 'A central basket or tray containing the small fruit props for children to reach.'],
        whatToSay: ['Look.', 'Hungry.', 'Feed him.', 'Munch!'],
        goal: 'Engage in interactive storytelling and active listening.'
      },
      {
        name: 'Make Your Own Cocoon Shaker',
        description: 'Children fill small cardboard tubes with dry beans to create their own cocoon shakers, then shake them together to make gentle, rhythmic resting sounds.',
        setup: ['Individual stations or trays for each child.', 'A cardboard tube (sealed at the bottom), a small bowl of dry beans, and a small scoop.', 'Adults keep tape on hand to quickly seal the top once filled.'],
        whatToSay: ['Scoop.', 'Fill.', 'Seal.', 'Shake gently.'],
        goal: 'Develop fine motor control and explore cause-and-effect with self-made sound.'
      },
      {
        name: 'Sleeping Caterpillars, Flying Butterflies',
        description: 'Children hide under soft play silks while the music is slow and quiet, then throw the silks up to "fly" around the room when the butterfly music starts.',
        setup: ['Clear the floor space for movement.', 'Hand one bright play silk or scarf to each child.', 'Speaker ready with contrasting tracks (slow/quiet vs. fast/upbeat).'],
        whatToSay: ['Hide.', 'Shhh.', 'Up!', 'Fly.'],
        goal: 'Respond to musical cues (tempo/dynamics) using gross motor movement.'
      }
    ],
    materials: ['Bright green play tunnel (pop-up tunnel)', 'Flat hand drums or tambourines', 'Wooden rhythm sticks', 'The Very Hungry Caterpillar board book', 'Large caterpillar puppet (or a decorated box with a mouth hole)', 'Small felt or plastic fruit props', 'Small cardboard tubes (pre-sealed on one end)', 'Dry beans and small scoops', 'Tape (for adults to seal the shakers)', 'Soft play silks or lightweight scarves', 'Music player/speaker (slow/quiet music and upbeat "flying" music)']
  },
  'Jungle Beats': {
    overview: 'A lively jungle world of animal sounds, drum beats, and stories where children explore rhythm, volume, and movement through hands-on music play.',
    freePlay: {
      purpose: 'To gently invite children into the jungle environment using gross motor movement and ringing sounds.',
      setup: [
        'A "jungle vine" station: thick green yarn or rope strung safely between two low chairs, with large metal jingle bells securely tied along the line.',
        'A soft green mat underneath for children to sit, roll, or crawl under.'
      ],
      teacherModels: 'The teacher crawls under the "vine", reaches up, and gently bats a bell with an open hand to make it ring, smiling at the sound.',
      whatToSay: ['Reach.', 'Ring.', 'Crawl.', 'Ting!']
    },
    activities: [
      {
        name: 'Monkey Drum Rhythms',
        description: 'Children use their hands to pat large floor drums, making loud and soft monkey beats to explore fast, slow, and heavy rhythms.',
        setup: ['Open seating on the floor.', 'One large floor drum (or sturdy tub) per child, or a few extra-large gathering drums to share.'],
        whatToSay: ['Pat.', 'Loud.', 'Soft.', 'Fast.'],
        goal: 'Explore rhythm, tempo, and volume through hands-on instrument play.'
      },
      {
        name: 'The Noisy Jungle Story',
        description: 'Children listen to a jungle animal story, joining in by shaking colourful maracas and stomping their feet when their favourite animal appears.',
        setup: ['A cozy storytelling space.', 'The teacher holds the jungle picture book.', 'A central basket containing colourful maracas for children to grab.'],
        whatToSay: ['Listen.', 'Shake.', 'Stomp.', 'Roar!'],
        goal: 'Engage in interactive storytelling and active listening.'
      },
      {
        name: 'Crocodile Scrapers',
        description: 'Children use wooden craft sticks to rub across textured, corrugated cardboard "crocodiles", discovering a new scraping action to make rough, rhythmic jungle sounds.',
        setup: ['Individual stations or trays for each child.', 'One corrugated cardboard "crocodile" and one thick wooden craft stick per child.'],
        whatToSay: ['Rub.', 'Scrape.', 'Rough.', 'Listen.'],
        goal: 'Discover different ways to produce sound (scraping vs. hitting) and refine fine motor control.'
      },
      {
        name: 'Animal Action Freeze',
        description: 'Children hold soft jungle animal toys and jump, swing, or stomp as the music plays, then freeze in their animal pose when the music stops.',
        setup: ['Clear the floor space for safe movement.', 'A basket of soft jungle animal toys for children to choose from.', 'Speaker ready with upbeat music that has clear, distinct pauses.'],
        whatToSay: ['Jump.', 'Swing.', 'Stop!', 'Freeze.'],
        goal: 'Respond to musical cues (play/pause) using gross motor movement and practice self-regulation.'
      }
    ],
    materials: ['Large floor drums (or large, safe overturned tubs/buckets)', 'A jungle-themed picture book (e.g., Rumble in the Jungle)', 'Colourful maracas', 'Pre-cut corrugated cardboard pieces (shaped like crocodiles)', 'Thick wooden craft sticks', 'Soft jungle animal toys (monkeys, elephants, lions)', 'Speaker with upbeat "jungle" music with clear pauses', 'Thick green yarn or rope and large jingle bells', 'Low chairs or heavy furniture to anchor the yarn']
  },
  'Nature Press': {
    overview: 'A calm, natural art studio where children press, roll, rub, and stamp leaves and flowers, exploring shapes, textures, and natural colours through hands-on play.',
    freePlay: {
      purpose: 'To gently invite children into the nature theme by exploring the textures and shapes of natural items on a large-scale sticky surface, completely separate from the tabletop pressing, rolling, and painting activities.',
      setup: [
        'A large sheet of clear contact paper (sticky side out) securely taped to the wall at toddler height.',
        'A low, wide basket on the floor filled with light, dry natural items: soft grass, fluffy feathers, and crinkly dry autumn leaves.'
      ],
      teacherModels: 'The teacher takes a dry leaf, crinkles it slightly near their ear to hear the sound, then presses it flat onto the sticky wall, tapping it to make sure it stays.',
      whatToSay: ['Touch.', 'Sticky.', 'Press.', 'Stay.']
    },
    activities: [
      {
        name: 'Magic Leaf Rubbings',
        description: 'Children rub unwrapped wax crayons flat over paper with leaves hidden underneath, watching the "magic" leaf veins and shapes appear.',
        setup: ['Tape a few sturdy leaves flat onto the table, then tape a piece of white paper securely over them so nothing slides around.', 'Provide small baskets of chunky, unwrapped wax crayons for children to grasp with their whole hand.'],
        whatToSay: ['Rub.', 'Hard.', 'Look!', 'Magic.'],
        goal: 'Refine fine motor grasp and discover cause-and-effect through tool use.'
      },
      {
        name: 'Clay Leaf Impressions',
        description: 'Children use small wooden rollers or their hands to press sturdy leaves into soft playdough, then carefully peel them back to reveal the bumpy leaf lines left behind.',
        setup: ['Individual mats for each child with a pre-flattened, thick disc of soft playdough.', 'A selection of heavily veined leaves and small wooden hand-rollers.'],
        whatToSay: ['Press.', 'Roll.', 'Peel.', 'Bumpy.'],
        goal: 'Explore textures and the physical transfer of patterns using safe, moldable materials.'
      },
      {
        name: 'Painted Leaf Stamping',
        description: 'Children dab washable paint onto large, textured leaves using soft sponges, then flip and press them onto heavy paper to make colourful leaf prints.',
        setup: ['Shallow bowls or trays of washable paint.', 'Soft sponges to dab the paint (preventing the leaf from getting too slippery).', 'Large leaves and heavy paper ready for stamping.'],
        whatToSay: ['Dab.', 'Paint.', 'Flip.', 'Press.'],
        goal: 'Explore visual arts and colour transfer through hands-on, messy tool-based play.'
      },
      {
        name: 'Petal Pounding Press',
        description: 'Children place bright flower petals under a piece of cloth or heavy paper and use small wooden blocks or soft mallets to tap and pound them, squishing out the natural colours to make a print.',
        setup: ['Individual stations with a thick mat or wooden board.', 'A small bowl of bright flower petals.', 'Squares of cloth/heavy paper and small wooden blocks or soft mallets.'],
        whatToSay: ['Cover.', 'Tap.', 'Pound.', 'Colour!'],
        goal: 'Develop hand-eye coordination and physical force regulation while discovering natural pigment extraction.'
      }
    ],
    materials: ['Clear contact paper and masking tape', 'Light natural items: dry leaves, feathers, soft grass', 'Unwrapped, chunky wax crayons', 'A large variety of leaves (sturdy, deeply veined, large and small)', 'White paper (regular printer paper and heavy/watercolour paper)', 'Soft playdough or clay', 'Small wooden rollers', 'Washable liquid paint (earthy or bright colours)', 'Soft sponges or sponge dabbers', 'Bright flower petals (e.g., marigolds, roses)', 'Small squares of light cotton cloth or heavy paper', 'Small wooden blocks or soft toy mallets', 'Thick mats or individual wooden boards']
  },
  'Traffic Light Movers': {
    overview: 'A busy, traffic-themed movement space where children toss, drive, stretch, and freeze, exploring gross motor coordination, colour matching, and physical stop-and-go control through hands-on play.',
    freePlay: {
      purpose: 'To gently invite children into the movement space by exploring the physical concepts of "rolling" and "speed".',
      setup: [
        'A clear area with one or two low, sturdy ramps (wooden blocks with a flat board over them).',
        'A basket of large wooden wheels or thick cardboard discs resting at the top.'
      ],
      teacherModels: 'The teacher sits beside the ramp, gently places a large wheel at the top, and lets it go, watching it speed down and roll across the floor.',
      whatToSay: ['Roll.', 'Fast.', 'Down it goes.', 'Catch!']
    },
    activities: [
      {
        name: 'Traffic Light Toss',
        description: 'Children toss red, yellow, and green bean bags or soft balls into matching coloured hoops or baskets, exploring hand-eye coordination and colour sorting.',
        setup: ['Hoops or baskets spread out on the floor by colour.', 'A central bin overflowing with red, yellow, and green bean bags.'],
        whatToSay: ['Hold.', 'Look.', 'Toss.', 'Red in red!'],
        goal: 'Develop gross motor coordination (underhand tossing/releasing) and practice visual discrimination (colour matching).'
      },
      {
        name: 'Taped Road Shapes',
        description: 'Children walk along and push toy vehicles over large red, yellow, and green tape shapes on the floor, navigating physical pathways and tracing traffic light outlines.',
        setup: ['Large, simple shapes (circle, square, zig-zag) taped securely onto the floor using the coloured tape.', 'A basket of small, chunky toy vehicles nearby.'],
        whatToSay: ['Walk.', 'Stay on the line.', 'Drive.', 'Vroom.'],
        goal: 'Enhance dynamic balance and spatial awareness.'
      },
      {
        name: 'Transportation Yoga',
        description: 'Children explore body balance and gentle stretching by mimicking simple transport movements, like reaching tall like a rocket or sitting and rocking like a boat.',
        setup: ['Yoga mats laid out in a semi-circle so everyone has their own soft, defined space.'],
        whatToSay: ['Reach high.', 'Rocket.', 'Sit down.', 'Rock the boat.'],
        goal: 'Build core strength, practice static balance, and increase kinesthetic body awareness.'
      },
      {
        name: 'Stop and Go Dance',
        description: 'Children dance freely to a lively song and practice whole-body control by freezing in place when a red circle is held up, and moving again when they see the green circle.',
        setup: ['Clear the floor space completely so children can move without bumping into objects.', 'Teacher holds the red and green circle paddles, with the music ready to play.'],
        whatToSay: ['Dance.', 'Green means go.', 'Look!', 'Red means stop... freeze.'],
        goal: 'Develop inhibitory control (self-regulation) and practice responding rapidly to visual and auditory cues.'
      }
    ],
    materials: ['Low wooden ramps or sturdy cardboard inclines', 'Large wooden wheels or thick, sturdy cardboard discs', 'Red, yellow, and green bean bags (or soft balls)', 'Red, yellow, and green hula hoops or large baskets', 'Wide floor tape in red, yellow, and green', 'Small, chunky toy vehicles', 'Yoga mats', 'A lively, upbeat song and speaker', 'One large red cardboard circle and one large green cardboard circle (paddles)']
  }
};

export interface CentreTimings {
  name: string;
  days: string;
  weekdaySlots: string;
  weekendSlots: string;
  capacity: {
    weekend: string;
    weekday: string;
  };
}

export const CENTRES_TIMINGS: CentreTimings[] = [
  {
    name: 'Haralur',
    days: 'Mon, Tue, Wed, Thu, Sat',
    weekdaySlots: 'Afternoon: 3:30 - 4:30',
    weekendSlots: 'Sat: 10:00 - 11:30 & 12:00 - 1:00',
    capacity: { weekend: '10 (6 subscribers + 4 non-subscribers)', weekday: '9 (6 subscribers + 3 non-subscribers)' }
  },
  {
    name: 'HRBR',
    days: 'Mon, Tue, Wed, Thu, Sat',
    weekdaySlots: 'Tue & Thu: Morning 10:30 - 11:30, Afternoon 3:30 - 4:30\nMon & Wed: Afternoon 3:30 - 4:30',
    weekendSlots: 'Sat: 10:00 - 11:30 & 12:00 - 1:00',
    capacity: { weekend: '10 (6 subscribers + 4 non-subscribers)', weekday: '9 (6 subscribers + 3 non-subscribers)' }
  },
  {
    name: 'HSR',
    days: 'Mon, Tue, Wed, Thu, Sat',
    weekdaySlots: 'Tue & Thu: Morning 10:30 - 11:30, Afternoon 3:30 - 4:30\nMon & Wed: Afternoon 3:30 - 4:30',
    weekendSlots: 'Sat: 10:00 - 11:30 & 12:00 - 1:00',
    capacity: { weekend: '10 (6 subscribers + 4 non-subscribers)', weekday: '9 (6 subscribers + 3 non-subscribers)' }
  },
  {
    name: 'Indiranagar',
    days: 'Mon, Tue, Wed, Thu, Sat',
    weekdaySlots: 'Tue & Thu: Morning 10:30 - 11:30, Afternoon 3:30 - 4:30\nMon & Wed: Afternoon 3:30 - 4:30',
    weekendSlots: 'Sat: 10:00 - 11:30 & 12:00 - 1:00',
    capacity: { weekend: '10 (6 subscribers + 4 non-subscribers)', weekday: '9 (6 subscribers + 3 non-subscribers)' }
  },
  {
    name: 'Jayanagar',
    days: 'Mon, Tue, Wed, Thu, Sat',
    weekdaySlots: 'Afternoon: 3:30 - 4:30',
    weekendSlots: 'Sat: 10:00 - 11:30 & 12:00 - 1:00',
    capacity: { weekend: '10 (6 subscribers + 4 non-subscribers)', weekday: '9 (6 subscribers + 3 non-subscribers)' }
  },
  {
    name: 'JP Nagar',
    days: 'Mon, Tue, Wed, Thu, Sat',
    weekdaySlots: 'Morning: 10:30 - 11:30',
    weekendSlots: 'Sat: 10:00 - 11:30 & 12:00 - 1:00',
    capacity: { weekend: '10 (6 subscribers + 4 non-subscribers)', weekday: '9 (6 subscribers + 3 non-subscribers)' }
  },
  {
    name: 'Sadashivnagar',
    days: 'Mon, Tue, Wed, Thu, Sat',
    weekdaySlots: 'Morning: 10:30 - 11:30\nAfternoon: 3:30 - 4:30',
    weekendSlots: 'Sat: 10:00 - 11:30 & 12:00 - 1:00',
    capacity: { weekend: '10 (6 subscribers + 4 non-subscribers)', weekday: '9 (6 subscribers + 3 non-subscribers)' }
  },
  {
    name: 'Sahakar Nagar',
    days: 'Mon, Tue, Wed, Thu, Sat',
    weekdaySlots: 'Tue & Thu: Morning 10:30 - 11:30, Afternoon 3:30 - 4:30\nMon & Wed: Afternoon 3:30 - 4:30',
    weekendSlots: 'Sat: 10:00 - 11:30 & 12:00 - 1:00',
    capacity: { weekend: '10 (6 subscribers + 4 non-subscribers)', weekday: '9 (6 subscribers + 3 non-subscribers)' }
  },
  {
    name: 'Sarjapur',
    days: 'Mon, Tue, Wed, Thu, Sat',
    weekdaySlots: 'Afternoon: 3:30 - 4:30',
    weekendSlots: 'Sat: 10:00 - 11:30 & 12:00 - 1:00',
    capacity: { weekend: '10 (6 subscribers + 4 non-subscribers)', weekday: '9 (6 subscribers + 3 non-subscribers)' }
  },
  {
    name: 'Whitefield',
    days: 'Mon, Tue, Wed, Thu, Sat',
    weekdaySlots: 'Tue & Thu: Morning 10:30 - 11:30, Afternoon 3:30 - 4:30\nMon & Wed: Afternoon 3:30 - 4:30',
    weekendSlots: 'Sat: 10:00 - 11:30 & 12:00 - 1:00',
    capacity: { weekend: '10 (6 subscribers + 4 non-subscribers)', weekday: '9 (6 subscribers + 3 non-subscribers)' }
  }
];
