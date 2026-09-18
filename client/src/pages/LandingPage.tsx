
import MenuContext from "../components/MenuContext";
import Carousel from "../components/Carousel";
import { useAuth, type AuthContextType } from '../context/AuthContext'
import {Link, useNavigate} from 'react-router-dom'



export default function LandingPage() {
  const auth:AuthContextType | null = useAuth()
  const navigate = useNavigate()
 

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
    <header className="background-img h-125 2xl:h-160 w-screen flex flex-col justify-between">
      <div className="mt-5 px-7 w-full flex justify-evenly">
        <p className="text-[#ffff7c] w-[22%] text-[1.3em]/[1.35] font-light md:text-[1.5rem] lg:text-[2rem] mr-auto">Faria and Audreys eats</p>
        {username ? <p className="text-[#ffff7c] mr-3">welcome {username}</p> : <p className="text-[#ffff7c] mr-3">welcome guest</p>}
        <div className="bg-[#ffff7c] hover:bg-[#f8f8b9] hover:scale-110 py-1 px-3 text-center rounded-sm h-8 cursor-pointer">{ user?.isLoggedIn ? <button onClick={handleLogout}>Log out</button> : <Link to="/login">Log in</Link>}</div>
      </div>
      <div className="flex justify-end items-end">
        <h1 className="text-[3rem] font-bold text-[#ffff7c] pr-7 mb-2 p-0 md:text-[4rem] lg:text-[5rem] 2xl:text-[8em]">
          FARi-Dumplings
        </h1>
      </div>
    </header>
    <MenuContext />
    <Carousel photoPath={photos} />
    </>
  );
}
