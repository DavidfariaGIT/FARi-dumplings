
import MenuContext from "../components/MenuContext";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const [data, setData] = useState([])

  useEffect(() => {
    fetch("http://localhost:8000/gallery") 
    .then(res => res.json())
    .then(data => setData(data))
  }, [])

  console.log(data)

  return (
    <>
    <header className="background-img h-125 w-full flex justify-between">
      <div className="w-25 ml-7 mt-5">
        <p className="text-[#ffff7c] text-[1.3em]/[1.25] font-light spa">Faria and Audreys eats</p>
      </div>
      <div className="p-2 flex justify-end items-end h-full">
        <h1 className="text-[3rem] font-bold text-[#ffff7c] mr-7 mb-2 p-0">
          FARi-Dumplings
        </h1>
      </div>
    </header>
    <MenuContext />
    </>
  );
}
