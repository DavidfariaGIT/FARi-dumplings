import { useAuth, type Photo, type AuthContextType } from "../context/AuthContext"
import type {JSX} from "react"
import {Link} from "react-router-dom"


export default function Toronto() {
  const auth:AuthContextType | null = useAuth()

  if(!auth) {
    return null
  }

  const { torontoRestaurants } = auth

  const renderRest: JSX.Element[] = torontoRestaurants.map((r:Photo ):JSX.Element => {
    return( <div className="bg-[#1a1204] h-50 w-80 md:h-65 md:w-120 lg:h-60 lg:w-100 xl:h-50 xl:w-90 hover:scale-108 hover:bg-[#77623e] hover:shadow-[0_35px_35px_rgba(0,0,0,0.15)]" key={r.id}>
            <Link className="flex flex-col w-full h-full justify-end items-center relative" to={`/${r.restaurants}`}>
            <h2 className="text-[rgb(144,255,107)] text-[2.5em] font-medium absolute bottom-30 md:bottom-38 md:text-[3.5rem] xl:bottom-30 xl:text-[2.8rem]">{r.restaurants}</h2>
            <img className="w-48 h-35 md:w-80 md:h-45 object-cover lg:w-70 xl:w-68 xl:h-35" src={r.image.slice(6)}/>
            </Link>
            </div>
    )
  })

  return (
    <>
    <section> 
      <div className="toronto-image h-90 w-full flex justify-center items-center">
       <h1 className="text-[#90FF6B] text-[6rem] mt-50 lg:mt-40 font-[--playfair] md:text-[8rem]">Toronto</h1>
      </div>
    </section>
    <section className="toronto-container bg-[#594A2D] py-20 xl:py-40 flex justify-center">
    <div className="flex flex-col lg:flex-row lg:w-screen lg:flex-wrap lg:justify-center gap-5 md:gap-10">
    {renderRest}
    </div>
    </section>
    </>
  )
}
