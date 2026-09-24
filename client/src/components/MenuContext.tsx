import { Link } from "react-router-dom";
import { useState, type JSX } from "react";
import CityDescription from "./CityDescription";


export default function MenuContext(): JSX.Element {
  const [hovered, setHovered] = useState<string>("");

  return (
    <section onMouseLeave={():void => setHovered("")} className="h-85.5 lg:h-102 2xl:h-130 2xl:py-20 bg-[#726F4E] flex flex-col justify-center items-center">
      <nav  className="flex justify-around w-[90%] mt-7 xl:pb-5">
        <Link
          onMouseEnter={() => setHovered("Toronto")}
          className="text-[#ffff7c] font-light hover:scale-120 hover:text-[#f8f8b9] md:text-[1.3rem] md:mt-5.5 2xl:mt-0 lg:text-[1.6rem] lg:mt-4 2xl:text-[2rem]"
          to="/toronto"
        >
          [ Toronto ]
        </Link>
        <Link
          onMouseEnter={() => setHovered("NorthYork")}
          className="text-[#ffff7c] font-light hover:scale-120 hover:text-[#f8f8b9] md:text-[1.3rem] md:mt-5.5 lg:text-[1.6rem] lg:mt-4"
          to="/northyork"
        >
          [ North York ]
        </Link>
        <Link
          onMouseEnter={() => setHovered("Guelph")}
          className="text-[#ffff7c] font-light hover:scale-120 hover:text-[#f8f8b9] md:text-[1.3rem] md:mt-5.5 lg:text-[1.6rem] lg:mt-4 2xl:text-[2rem]"
          to="/guelph"
        >
          [ Guelph ]
        </Link>
      </nav>
      <div className="min-h-50 flex justify-center w-120 md:w-150 lg:w-200 xl:w-225 mt-6 py-6 px-5">
      <CityDescription key={hovered} city={hovered === "" ? <p className="text-[1.1rem]/[2rem] text-[#ffff7c] mt-5 font-light md:text-[1.3rem] lg:text-[1.6rem] will-change-transform">hover the cities to find out the specific food you can expect from each place, and the history</p>: hovered}/>
      </div>
        <p className="ml-auto mr-9 text-[#FFFFFF] font-light opacity-90 mb-6 xl:mt-4 xl:text-[1.1rem]">the cities me and audrey explored the most</p>
    </section>
  ); 
}
