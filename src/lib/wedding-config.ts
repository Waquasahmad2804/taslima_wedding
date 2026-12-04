// Single source of truth for all wedding content shown on the invitation site.
export const theme = {
  emerald: "#0A4233",
  royal: "#062D23",
  deep: "#021712",
  gold: "#DFB976",
  goldLight: "#F7E5B8",
  goldDeep: "#B58942",
  ivory: "#FFFDF7",
  beige: "#EDE1CA",
  maroon: "#6E1929",
  roseGold: "#E6B8A2",
};

export const fonts = {
  script: "Great Vibes",
  serif: "Cormorant Garamond",
  arabic: "Amiri",
  sans: "Inter",
};

export type WeddingEvent = {
  id: string;
  name: string;
  enabled: boolean;
  start: string; // ISO local with offset
  end: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  address: string;
};

export const wedding = {
  bride: { name: "Taslima Fatima", relation: "D/o Mrs & Mr. Mahfooz Alam" },
  groom: {
    name: "Mohammad Wasim Ansari",
    relation: "S/o Late Mohammad Jalaluddin",
    address: "Quarter No. 629, H Sector, Rourkela",
  },
  hosts: "Mrs & Mr. Mahfooz Alam",
  complimentsFrom: "Mahfooz Alam",
  closingFamily: [
    "Late Mohammad Muslim",
    "Mohammad Mehboob",
    "Mohammad Razzab",
    "Mohammad Minhaz",
    "Mohammad Mazhar",
  ],
  bismillahArabic: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  bismillahEnglish: "In the name of Allah, the Most Beneficent, the Most Merciful",
  verseArabic: "وَمِنْ ءَايَٰتِهِۦٓ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَٰجًا لِّتَسْكُنُوٓا۟ إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
  verseEnglish:
    "And among His signs is that He created for you spouses from among yourselves, that you may find tranquillity in them; and He placed between you affection and mercy.",
  verseRef: "Surah Ar-Rum 30:21",
  blessing: "May Allah bless this union and fill it with love, mercy and barakah.",
  mainDate: "2026-12-12T19:00:00+05:30",
  mainDateLabel: "Saturday, 12 December 2026",
  events: [
    {
      id: "miladun-nabi",
      name: "Miladun-Nabi",
      enabled: true,
      start: "2026-12-09T14:00:00+05:30",
      end: "2026-12-09T16:00:00+05:30",
      dateLabel: "Wednesday, 9 December 2026",
      timeLabel: "2:00 PM",
      venue: "Al-Khalifa Banquet & Hotel",
      address: "Road No. 12 (W), Old Purulia Road, Zakir Nagar, Mango, Jamshedpur",
    },
    {
      id: "haldi",
      name: "Rasm-e-Haldi",
      enabled: true,
      start: "2026-12-10T14:00:00+05:30",
      end: "2026-12-10T17:00:00+05:30",
      dateLabel: "Thursday, 10 December 2026",
      timeLabel: "2:00 PM",
      venue: "Al-Khalifa Banquet & Hotel",
      address: "Road No. 12 (W), Old Purulia Road, Zakir Nagar, Mango, Jamshedpur",
    },
    {
      id: "mehndi",
      name: "Rasm-e-Mehndi",
      enabled: true,
      start: "2026-12-11T16:00:00+05:30",
      end: "2026-12-11T20:00:00+05:30",
      dateLabel: "Friday, 11 December 2026",
      timeLabel: "4:00 PM",
      venue: "Al-Khalifa Banquet & Hotel",
      address: "Road No. 12 (W), Old Purulia Road, Zakir Nagar, Mango, Jamshedpur",
    },
    {
      id: "barat",
      name: "Arrival of Barat",
      enabled: true,
      start: "2026-12-12T18:00:00+05:30",
      end: "2026-12-12T19:00:00+05:30",
      dateLabel: "Saturday, 12 December 2026",
      timeLabel: "6:00 PM",
      venue: "Al-Khalifa Banquet & Hotel",
      address: "Road No. 12 (W), Old Purulia Road, Zakir Nagar, Mango, Jamshedpur",
    },
    {
      id: "nikah",
      name: "Nikah",
      enabled: true,
      start: "2026-12-12T19:00:00+05:30",
      end: "2026-12-12T20:00:00+05:30",
      dateLabel: "Saturday, 12 December 2026",
      timeLabel: "7:00 PM",
      venue: "Al-Khalifa Banquet & Hotel",
      address: "Road No. 12 (W), Old Purulia Road, Zakir Nagar, Mango, Jamshedpur",
    },
    {
      id: "dinner",
      name: "Dinner",
      enabled: true,
      start: "2026-12-12T20:00:00+05:30",
      end: "2026-12-12T23:00:00+05:30",
      dateLabel: "Saturday, 12 December 2026",
      timeLabel: "8:00 PM",
      venue: "Al-Khalifa Banquet & Hotel",
      address: "Road No. 12 (W), Old Purulia Road, Zakir Nagar, Mango, Jamshedpur",
    },
    {
      id: "rukhsati",
      name: "Rukhsati",
      enabled: true,
      start: "2026-12-13T07:00:00+05:30",
      end: "2026-12-13T08:00:00+05:30",
      dateLabel: "Sunday, 13 December 2026",
      timeLabel: "7:00 AM",
      venue: "Al-Khalifa Banquet & Hotel",
      address: "Road No. 12 (W), Old Purulia Road, Zakir Nagar, Mango, Jamshedpur",
    },
  ] as WeddingEvent[],
};

export const venue = {
  name: "Al-Khalifa Banquet & Hotel",
  address: "Road No. 12 (W), Old Purulia Road, Zakir Nagar, Mango, Jamshedpur",
  city: "Jamshedpur · Jharkhand",
};

export const enabledEvents = () => wedding.events.filter((e) => e.enabled);

export const mapsLink = (e: WeddingEvent) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.venue}, ${e.address}`)}`;
export const mapsEmbed = (e: WeddingEvent) =>
  `https://www.google.com/maps?q=${encodeURIComponent(`${e.venue}, ${e.address}`)}&output=embed`;

const gcal = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");
export const calendarLink = (e: WeddingEvent) =>
  `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    `${e.name} — ${wedding.bride.name} & ${wedding.groom.name}`,
  )}&dates=${gcal(e.start)}/${gcal(e.end)}&location=${encodeURIComponent(`${e.venue}, ${e.address}`)}`;
