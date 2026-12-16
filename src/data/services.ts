import { CalendarDays, CalendarRange } from "lucide-react";
import type { SitePhoto, StayOption } from "@/types";
import { business } from "./business";

export const stayOptions: StayOption[] = [
  {
    id: "daily-stays",
    title: "Daily Stays",
    icon: CalendarDays,
    summary:
      "Accommodation options for short visits and travelers looking for a place to stay.",
    heading: "A room for the night, or a few",
    paragraphs: [
      "Passing through Waynesboro or visiting for a short time? Budget Inn offers daily accommodation at an affordable rate.",
      "Call with your dates and we will tell you what is available and what it costs.",
    ],
    points: ["Suited to short visits", "Current rates given by phone"],
    cta: "Inquire About Daily Rates",
    photo: {
      src: "/images/services/daily-stay.webp",
      alt: "Guest room with a made bed and a window overlooking the motel",
      placeholder: true,
    },
  },
  {
    id: "weekly-stays",
    title: "Weekly Stays",
    icon: CalendarRange,
    summary: "Accommodation options for guests planning an extended visit.",
    heading: "More time in Waynesboro",
    paragraphs: [
      "If your visit will take longer than a few nights, ask about our weekly stay options.",
      "Tell us when you plan to arrive and how long you expect to stay, and we will go over weekly rates and availability with you.",
    ],
    points: ["Suited to extended visits", "Weekly rates given by phone"],
    cta: "Inquire About Weekly Rates",
    photo: {
      src: "/images/services/weekly-stay.webp",
      alt: "Guest room with a bed and a writing desk by the window",
      placeholder: true,
    },
  },
];

export const guestRoomPhotos: SitePhoto[] = [
  {
    src: "/images/services/guest-room.webp",
    alt: "Guest room with a wooden headboard, armchair and bedside lamps",
    placeholder: true,
  },
  {
    src: "/images/gallery/room-02.webp",
    alt: "Dresser with a television beside a writing desk and chair",
    placeholder: true,
  },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: "Do you offer daily stays?",
    answer:
      "Yes. Budget Inn offers daily accommodation. Contact us directly for current rates and availability.",
  },
  {
    question: "Do you offer weekly stays?",
    answer:
      "Yes. Weekly stay options are available. Please call us for more information.",
  },
  {
    question: "Can I reserve a room online?",
    answer:
      "We do not accept online reservations through this website. Please contact us directly by phone to discuss room availability.",
  },
  {
    question: "How can I check room rates?",
    answer: `Please call Budget Inn at ${business.phoneDisplay} for current room rates.`,
  },
  {
    question: "Where is Budget Inn located?",
    answer:
      "Budget Inn is located in Waynesboro, Virginia. Contact us for additional property and location information.",
  },
];
