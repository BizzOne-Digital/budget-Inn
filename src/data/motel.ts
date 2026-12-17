/** All wording and details come from the page the client approved. Do not add to them without asking. */
export const motel = {
  name: "Budget Inn",
  phone: "540-942-9551",
  phoneE164: "+1-540-942-9551",
  phoneHref: "tel:+15409429551",
  street: "2240 West Main Street",
  city: "Waynesboro",
  region: "VA",
  postalCode: "22980",
  latitude: 38.077386,
  longitude: -78.918165,
} as const;

const mapQuery = encodeURIComponent(
  `${motel.name}, ${motel.street}, ${motel.city}, ${motel.region} ${motel.postalCode}`,
);

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&z=15&output=embed`;

/** Each amenity is a list of lines. \u00a0 keeps a dash from starting a line on phones. */
export const amenities: string[][] = [
  ["Office-Lobby open 24/7"],
  ["Professional manager"],
  ["In room: A/C – Heater", "T.V.\u00a0– Refrigerator\u00a0– Microwave"],
  ["Complimentary high speed Wi-Fi"],
  ["Parking in front of room"],
  ["Easy walking to the room"],
  ["Pets are welcome with charges"],
  ["Gas station open 24/7"],
  ["Many restaurants are nearby"],
  ["Great scenic mountain view"],
];
