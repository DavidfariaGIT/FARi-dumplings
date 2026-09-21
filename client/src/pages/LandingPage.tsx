
import { useRef } from "react";
import MenuContext from "../components/MenuContext";
import Carousel from "../components/Carousel";
import { useAuth, type AuthContextType } from '../context/AuthContext'
import {Link, useNavigate} from 'react-router-dom'
import { gsap } from 'gsap'
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function LandingPage() {
  const auth:AuthContextType | null = useAuth()
  const navigate = useNavigate()
 
  const headerContainer = useRef<HTMLInputElement>(null)


  useGSAP(() => {
   gsap.fromTo(".wrapper", 
    { y:-100 },
    {y: 0, duration: 0.8 }
  ) 
  })

  useGSAP(() => {
   gsap.fromTo(".logo", 
    { x: 300 },
    {x: 0, duration: 0.8 }
  ) 
  })



       

  


  if(!auth) {
    return null
  }
  const { photos, user, signOut } = auth 

  const username = user?.username

  const handleLogout = async () => {
    const result = await signOut();
    if (result.success) {
      navigate('/');
    }
  };


  return (
    <>
    
    <header ref={headerContainer} className="background-img h-[60vh] 2xl:h-160 w-full flex flex-col justify-between">
       <div className="wrapper mt-5 px-7 w-full flex justify-evenly items-center">
        <p className="text-[#ffff7c] w-[50%] text-[1.2em]/[1.35] font-bold md:text-[1.5rem] lg:text-[2rem] mr-auto">Faria and Audreys eats</p>
        <div className="hidden sm:block">
        {username ? <p className="text-[#ffff7c] mr-3">welcome {username}</p> : <p className="text-[#ffff7c] mr-3">welcome guest</p>}
        </div>
        <div className="bg-[#ffff7c] hover:bg-[#f8f8b9] hover:scale-110 py-1 px-3 text-center rounded-sm h-8 cursor-pointer">{ user?.isLoggedIn ? <button onClick={handleLogout}>Log out</button> : <Link to="/login">Log in</Link>}</div>
      </div>
      <div className="flex justify-end items-end">
        <h1 className="logo text-[3rem] font-bold text-[#ffff7c] pr-7 mb-2 p-0 md:text-[4rem] lg:text-[5rem] 2xl:text-[8em]">
          FARi-Dumplings
        </h1>
      </div>
    </header>
    <MenuContext />
    <Carousel photoPath={photos} />
    </>
  );
}
