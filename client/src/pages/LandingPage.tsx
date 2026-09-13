
import MenuContext from "../components/MenuContext";
import Carousel from "../components/Carousel";
import { useAuth, type AuthContextType } from '../context/AuthContext'


export default function LandingPage() {
  const auth:AuthContextType | null = useAuth()

  if(!auth) {
    return null
  }
  const { photos } = auth 

  return (
    <>
    <header className="background-img h-125 w-full flex justify-between">
      <div className="w-25 ml-7 mt-5 lg:w-3.5 xl:w-35">
        <p className="text-[#ffff7c] text-[1.3em]/[1.25] font-light md:text-[1.5rem] lg:text-[2rem]">Faria and Audreys eats</p>
      </div>
      <div className="p-2 flex justify-end items-end h-full">
        <h1 className="text-[3rem] font-bold text-[#ffff7c] mr-7 mb-2 p-0 md:text-[4rem] lg:text-[5rem]">
          FARi-Dumplings
        </h1>
      </div>
    </header>
    <MenuContext />
    <Carousel photoPath={photos} />
    </>
  );
}
