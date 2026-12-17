export interface Picture {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Which part stays visible when the thumbnail is cropped. */
  focus?: string;
}

const photo = (name: string, caption: string, alt: string, extra: Partial<Picture> = {}): Picture => ({
  src: `/images/${name}.webp`,
  width: 1600,
  height: 1200,
  alt,
  caption,
  ...extra,
});

/** The client's own photos. The first one is the main picture and is shown large. */
export const pictures: Picture[] = [
  photo(
    "sign-at-dusk",
    "The Budget Inn sign on West Main Street at dusk",
    "The Budget Inn sign lit up at dusk by the entrance on West Main Street, with a vacancy board below",
    { focus: "92% 20%" },
  ),
  photo(
    "guest-room",
    "Guest room",
    "Guest room with green and yellow walls, a bed with a floral spread, bedside lamps and a red armchair",
  ),
  photo(
    "room-two-beds",
    "Room with two beds",
    "Guest room with two beds, a TV, a fridge and a vanity area",
  ),
  photo(
    "rooms-exterior",
    "Park right outside your door",
    "Red guest rooms with white porch railings and green trim, with parking spaces right in front",
  ),
  photo(
    "room-fridge-microwave",
    "Fridge and microwave in the room",
    "Guest room with a floral bedspread, a fridge, a microwave and a desk",
  ),
  photo(
    "walkway",
    "The walkway outside the rooms",
    "Brick building with green shutters, a white bench and a red-and-yellow painted walkway",
  ),
  photo(
    "room-tv-dresser",
    "TV, fridge and dresser",
    "Wall-mounted TV, a mini fridge and a wooden dresser in a guest room",
    { focus: "70% 50%" },
  ),
  photo(
    "office-at-night",
    "The front office at night",
    "The front office at night, with a lit OPEN sign, a night service window and a white bench on the yellow walkway",
  ),
  photo(
    "room-bed",
    "Freshly made bed",
    "A freshly made bed with white linens against a green wall, with a bedside lamp",
  ),
  photo(
    "room-loveseat",
    "Room with a loveseat",
    "Guest room with a bed, a red loveseat and a window",
  ),
  photo(
    "accessible-parking",
    "Accessible parking by the rooms",
    "Blue accessible parking spaces beside the walkway, with the road in the background",
  ),
  photo(
    "room-wood-floors",
    "Room with wood floors",
    "Guest room with wood floors, a bed, a window and a small table",
  ),
  photo(
    "room-108",
    "Room 108",
    "Guest room seen from the open door of room 108, with wood floors and a bed",
  ),
  photo(
    "office-at-dusk",
    "The front office at dusk",
    "The front office at dusk, with a drinks machine, an OPEN sign and an accessible parking space in front",
    { width: 1504, height: 738 },
  ),
  photo(
    "bathroom",
    "Tub and shower",
    "Bathroom with a tub and shower and a red-and-white striped shower curtain",
  ),
  photo(
    "painted-path",
    "Painted paths around the grounds",
    "A bright blue painted path between grass and red-and-yellow painted steps",
    { width: 1200, height: 1296 },
  ),
  photo(
    "snowy-night",
    "A snowy night at the inn",
    "Snow falling at night over the parking lot and the row of guest rooms",
  ),
];
