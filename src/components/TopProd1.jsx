import {
  faArrowCircleRight,
  faArrowLeft,
  faArrowRight,
  faNairaSign,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";
import { ProductLists } from "./ProductLists";

const TopProd1 = () => {
  const topProds = ProductLists.filter((prod) => prod.category === "kids");
  return (
    <div id="store">
      <div className="flex flex-col gap-2 mb-12">
        <h1 className="text-3xl font-bold">Kids Clothings</h1>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {topProds.map((product) => {
          return (
            <div
              key={product.id}
              className="shadow-lg rounded-lg "
              data-aos="fade-right"
            >
              <img
                src={product.image}
                alt=""
                className="rounded-lg h-[360px] w-full object-cover"
              />
              <div className="flex flex-col gap-2 my-6 mx-3">
                <h3 className="text-2xl font-bold">{product.name}</h3>
                <p className="text-grey font-bold">{product.category}</p>
                <div className="flex gap-4">
                  <button className="btn-primary">
                    <a href="https://wa.me/2348062338880">Book Order </a>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TopProd1;
