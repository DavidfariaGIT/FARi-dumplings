import { Link } from "react-router-dom";
import { useState, type JSX } from "react";
import CityDescription from "./CityDescription";


export default function MenuContext(): JSX.Element {
  const [hovered, setHovered] = useState<string>("");

  return (
    <section onMouseLeave={():void => setHovered("")} className="h-85.5 bg-[#726F4E] flex flex-col justify-center items-center">
      <nav  className="flex justify-around w-[90%] mt-7">
        <Link
          onMouseEnter={() => setHovered("Toronto")}
          className="text-[#ffff7c] font-light hover:scale-120 hover:text-[#f8f8b9]"
          to="/toronto"
        >
          [ Toronto ]
        </Link>
        <Link
          onMouseEnter={() => setHovered("NorthYork")}
          className="text-[#ffff7c] font-light hover:scale-120 hover:text-[#f8f8b9]"
          to="/northyork"
        >
          [ North York ]
        </Link>
        <Link
          onMouseEnter={() => setHovered("Guelph")}
          className="text-[#ffff7c] font-light hover:scale-120 hover:text-[#f8f8b9]"
          to="/guelph"
        >
          [ Guelph ]
        </Link>
      </nav>
      <div className="min-h-50 w-full flex justify-center mt-6 p-3 mr-15">
      <CityDescription city={hovered}/>
      </div>
        <p className="ml-auto mr-9 text-[#FFFFFF] font-light opacity-75 mb-6">the cities me and audrey explored the most</p>
    </section>
  );
}
