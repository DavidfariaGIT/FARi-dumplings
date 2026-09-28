import { Link } from "react-router-dom";
import { useState, type JSX } from "react";
import CityDescription from "./CityDescription";


export default function MenuContext(): JSX.Element {
  const [hovered, setHovered] = useState<string>("");

  return (
    <section onMouseLeave={():void => setHovered("")} className="h-85.5 lg:h-102 2xl:h-118 3xl:h-155 bg-[#59563b] flex flex-col justify-center items-center">
      <nav onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovered("")}} aria-label="City menu" aria-describedby="city menu hint" className="flex justify-around w-[90%] mt-7 xl:pb-5 border-b border-[#ffff7c] pb-5">
        <Link
          onMouseEnter={() => setHovered("Toronto")}
          onFocus={() => setHovered("Toronto")}
          className="text-[#ffff7c] font-light hover:scale-120 hover:text-[#f8f8b9] focus:scale-120 focus:text-[#f8f8b9] md:text-[1.3rem] md:mt-5.5  lg:text-[1.6rem] lg:mt-4 2xl:text-[1.8rem]"
          to="/toronto"
        >
          [ Toronto ]
        </Link>
        <Link
          onMouseEnter={() => setHovered("NorthYork")}
          onFocus={() => setHovered("NorthYork")}
          className="text-[#ffff7c] font-light hover:scale-120 hover:text-[#f8f8b9] focus:scale-120 focus:text-[#f8f8b9] md:text-[1.3rem] md:mt-5.5 lg:text-[1.6rem] lg:mt-4 2xl:text-[1.8rem]"
          to="/northyork"
        >
          [ North York ]
        </Link>
        <Link
          onMouseEnter={() => setHovered("Guelph")}
          onFocus={() => setHovered("Guelph")}
          className="text-[#ffff7c] font-light hover:scale-120 hover:text-[#f8f8b9] focus:scale-120 focus:text-[#f8f8b9] md:text-[1.3rem] md:mt-5.5 lg:text-[1.6rem] lg:mt-4 2xl:text-[1.8rem]"
          to="/guelph"
        >
          [ Guelph ]
        </Link>
      </nav>
      <div aria-live="polite" className="min-h-50 flex justify-center w-120 md:w-150 lg:w-200 xl:w-225 2xl:w-235 3xl:w-350 mt-6 3xl:mt-30 3xl:mb-10 py-6 px-5">
      <CityDescription key={hovered} city={hovered === "" ? <p className="text-[1.1rem]/[2rem] text-[#ffff7c] mt-5 font-light md:text-[1.3rem] lg:text-[1.6rem] will-change-transform">hover the cities to find out the specific food you can expect from each place, and the history</p>: hovered}/>
      </div>
        <p className="ml-auto mr-9 3xl:mr-33 text-[#faf9f5] text-[1.1rem] font-light opacity-100 mb-10 xl:mt-4 xl:text-[1.1rem] 2xl:text-[1.2rem]">the cities me and audrey explored the most</p>
    </section>
  ); 
}
