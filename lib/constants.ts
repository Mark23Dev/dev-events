export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: EventItem[] = [
  {
    title: "Google I/O 2025",
    image: "/images/event1.png",
    slug: "google-io-2025",
    location: "Mountain View, California (USA)",
    date: "May 2025",
    time: "Full Day"
  },
  {
    title: "Microsoft Build 2025",
    image: "/images/event2.png",
    slug: "microsoft-build-2025",
    location: "Seattle, Washington (USA)",
    date: "May 2025",
    time: "Full Day"
  },
  {
    title: "WWDC 2025 (Apple Worldwide Developers Conference)",
    image: "/images/event3.png",
    slug: "wwdc-2025",
    location: "Cupertino, California (USA)",
    date: "June 2025",
    time: "Full Day"
  },
  {
    title: "ETHGlobal London 2025",
    image: "/images/event4.png",
    slug: "ethglobal-london-2025",
    location: "London, United Kingdom",
    date: "April 2025",
    time: "48-Hour Hackathon"
  },
  {
    title: "PyCon US 2025",
    image: "/images/event5.png",
    slug: "pycon-us-2025",
    location: "Pittsburgh, Pennsylvania (USA)",
    date: "May 2025",
    time: "Full Day"
  },
  {
    title: "JSConf EU 2025",
    image: "/images/event6.png",
    slug: "jsconf-eu-2025",
    location: "Berlin, Germany",
    date: "2025 (Dates TBA)",
    time: "Full Day"
  }
];
