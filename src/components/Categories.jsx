import {
  faAudible,
  faWatchmanMonitoring,
} from "@fortawesome/free-brands-svg-icons";
import {
  faDesktop,
  faGamepad,
  faLaptop,
  faMobile,
  faMobilePhone,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { faMobileAndroid } from "@fortawesome/free-solid-svg-icons/faMobileAndroid";
import { faStopwatch } from "@fortawesome/free-solid-svg-icons/faStopwatch";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import Img1 from "../assets/cat5.jpg";
import Img2 from "../assets/cat4.jpg";
import Img3 from "../assets/product17.jpg";
import Img4 from "../assets/cat-3.jpg";
import Img5 from "../assets/product9.jpg";

const Categories = () => {
 const CategoryLists = [
  {
    id: 1,
    name: "Ready-to-Wear",
    slug: "ready-to-wear",
    description: "Pre-made, elegant outfits ready for immediate pickup or delivery.",
    image: Img1
  },
  {
    id: 2,
    name: "Bespoke Tailoring",
    slug: "bespoke-tailoring",
    description: "Custom-made garments tailored perfectly to your unique measurements.",
    image: Img2
  },
  {
    id: 3,
    name: "Aso-Ebi & Owambe",
    slug: "aso-ebi-owambe",
    description: "Premium party wear including Lace dresses and coordinated group outfits.",
    image: Img3
  },
  {
    id: 4,
    name: "Ankara Collections",
    slug: "ankara-collections",
    description: "Vibrant African print styles, from casual tops to sophisticated gowns.",
    image: Img4
  },
  {
    id: 5,
    name: "Men's Kaftan & Agbada",
    slug: "mens-wear",
    description: "Traditional and contemporary male attire for the modern gentleman.",
    image: Img5
  },
];



  return (
    <div id="collections">
      <div className="flex flex-col gap-2 text-center mb-12">
        <h1 className="text-3xl font-bold">Top Collections</h1>
        <p className="text-grey">
          Check out our full product collections from store
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CategoryLists.map((service) => {
          return (
            <div
              className="relative flex justify-center"
              key={service.id}
              data-aos="fade-right"
            >
              <img
                src={service.image}
                alt=""
                className="rounded-lg h-80 w-full object-cover"
              />
              <h2 className="absolute bg-faintbtn font-bold text-primary w-[90%] bottom-5 text-xl p-4 text-center rounded-full">
                {service.name}
              </h2>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
