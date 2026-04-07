import { icon } from "@fortawesome/fontawesome-svg-core";
import { faClock, faGlobe, faHandSparkles, faLeaf, faRuler, faScissors } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const Services = () => {

const ServiceLists = [
  {
    id: 1,
    title: "Bespoke Perfection",
    description: "Every stitch is crafted to your exact measurements, ensuring a flawless fit that boosts your confidence.",
    icon: <FontAwesomeIcon icon={faScissors}/>
  },
  {
    id: 2,
    title: "Sustainable Fashion",
    description: "We lead the way in eco-friendly fashion by upcycling materials and minimizing waste in our production.",
    icon: <FontAwesomeIcon icon={faLeaf}/>
  },
  {
    id: 3,
    title: "Worldwide Delivery",
    description: "Based in Ibadan, serving the world. We offer reliable international shipping to our global clientele.",
    icon: <FontAwesomeIcon icon={faGlobe}/>
  },
  {
    id: 4,
    title: "Afrocentric Elegance",
    description: "We celebrate African heritage through vibrant Ankara prints and modern, sophisticated silhouettes.",
    icon: <FontAwesomeIcon icon={faHandSparkles}/>,
  },
  {
    id: 5,
    title: "Attention to Detail",
    description: "From fabric selection to the final hem, our rigorous quality control ensures luxury in every garment.",
    icon: <FontAwesomeIcon icon={faRuler}/>,
  },
  {
    id: 6,
    title: "Timely Delivery",
    description: "We respect your schedule. Our team works diligently to ensure your 'Owambe' outfit is ready before the big day.",
    icon: <FontAwesomeIcon icon={faClock}/>,
  }
];

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 lg:grid-cols-3" id="services">
      {ServiceLists.map((service) => {
        return (
          <div className="bg-light p-4 rounded-lg flex flex-col items-center gap-3 text-center transition duration-300 hover:shadow-2xl" key={service.id} data-aos="fade-right">
            <span className="text-3xl text-primary">{service.icon}</span>
            <h2 className="text-xl font-bold">{service.title}</h2>
            <p className="text-grey">{service.description}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Services;
