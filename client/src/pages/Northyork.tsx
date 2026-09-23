import { useAuth, type Photo, type AuthContextType } from "../context/AuthContext"
import type {JSX} from "react"
import { useRef } from "react"
import {Link} from "react-router-dom"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"


export default function NorthYork() {
  const auth: AuthContextType | null = useAuth()
    const wrapper = useRef<HTMLImageElement>(null)
    const container = useRef<HTMLDivElement>(null)

   useGSAP(() => {
   gsap.to(wrapper.current, {
    opacity: 1,
    duration: 4,
   })
  }, { scope: container })

  if(!auth) {
    return null
  }

  const { northYorkRestaurants } = auth

  const renderRest: JSX.Element[] = northYorkRestaurants.map((r:Photo):JSX.Element => {
    return( <div className="h-70 mt-10 w-[95%] mx-auto md:h-65 md:w-120 lg:h-60 lg:w-100 xl:h-50 xl:w-90 hover:scale-102 hover:shadow-[0_35px_35px_rgba(0,0,0,0.08)]" key={r.id}>
            <Link className="flex flex-col w-full h-full justify-end items-center relative" to={`/${r.restaurants}`}>
            <img className="w-full h-85 md:w-80 md:h-45 object-cover lg:w-70 xl:w-68 xl:h-35" src={r.image.slice(6)}/>
            <h2 className="text-blue-300 ml-auto pr-5 py-4 text-[2em] font-medium md:text-[3.5rem] xl:bottom-30 xl:text-[2.8rem]">{r.restaurants}</h2>
            </Link>
            </div>
    )
  })

  return (
    <>
    <section>
      <div ref={container} className="northyork-image h-60 w-full flex justify-center items-center">
       <h1 className="text-blue-300 text-[6.5rem] mt-30 lg:mt-40 font-[--playfair] md:text-[8rem]">North York</h1>
      </div>
    </section>
    <section className="toronto-container bg-[#594A2D] py-10 xl:py-40 flex flex-col justify-center">
      <div className="h-50 text-white w-100 mx-auto">
      <p className="text-center mt-5">These restaurants are some of are favourites with great food and experience that we think is worth visitng</p>
    </div>
    <div ref={wrapper} className="wrapper flex flex-col lg:flex-row lg:w-screen lg:flex-wrap lg:justify-center gap-40 mt-10 opacity-0">
    {renderRest}
    </div>
    </section>
    </>
  )
}
