import { StaticImageData } from "next/image";

import photo1 from "../../../public/photo-feed/1.jpg";
import photo2 from "../../../public/photo-feed/2.jpg";
import photo3 from "../../../public/photo-feed/3.jpg";
import photo4 from "../../../public/photo-feed/4.jpg";
import photo5 from "../../../public/photo-feed/5.jpg";
import photo6 from "../../../public/photo-feed/6.jpg";

export type vedimage = {
  id: number;
  name: string;
  src: StaticImageData;
  location: string;
  photographer: string;
};

export const vedimages: vedimage[] = [
  {
    id: 1,
    name: "Great Wall Of China",
    src: photo1,
    location: "China",
    photographer: "Ved",
  },
  {
    id: 2,
    name: "Petra",
    src: photo2,
    location: "Jordan",
    photographer: "Revanth",
  },
  {
    id: 3,
    name: "Christ The Redeemer",
    src: photo3,
    location: "Rio De Janerio",
    photographer: "Ved",
  },
  {
    id: 4,
    name: "Macchu Picchu",
    src: photo4,
    location: "Cuzco Region",
    photographer: "Ved",
  },
  {
    id: 5,
    name: "Chichen Itza",
    src: photo5,
    location: "Yucatan",
    photographer: "Ved",
  },
  {
    id: 6,
    name: "Colosseum",
    src: photo6,
    location: "Rome",
    photographer: "Ved",
  },
];
