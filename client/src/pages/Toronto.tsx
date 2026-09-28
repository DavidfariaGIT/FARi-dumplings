import { useAuth, type Photo, type AuthContextType } from "../context/AuthContext"
import {useRef, type JSX} from "react"
import {Link} from "react-router-dom"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"

export default function Toronto() {
  const auth:AuthContextType | null = useAuth()
  const container = useRef(null)

  gsap.registerPlugin(useAuth)

  if(!auth) {
    return null
  }

  const { torontoRestaurants } = auth

  const renderRest: JSX.Element[] = torontoRestaurants.map((r:Photo ):JSX.Element => {
    return( <div className={`card-${r.id} bg-[#381111af] h-70 mt-10 md:mt-25 lg:mt-22 w-[95%] lg:w-[40%] lg:h-full lg:mb-10 mx-auto hover:scale-102 hover:shadow-[0_35px_35px_rgba(0,0,0,0.20)] border-b border-white`} key={r.id}>
            <Link className="flex flex-col h-full justify-end items-center relative" to={`/${r.restaurants}`} aira-label={`view details for the ${r.restaurants} restaurant`}>
            <img className="w-full h-85 md:h-95 object-cover" src={r.image.slice(6)}/>
            <p className="text-white ml-auto pr-5 py-4 text-[2em] font-medium md:text-[3.5rem] xl:text-[2.8rem]">{r.restaurants}</p>
            </Link>
            </div>
    )
  })

  useGSAP(() => {
    gsap.fromTo('.wrapper', {
      opacity: 0,
      x: 500,
      stagger: 0
    }, {
      opacity: 100,
      x: 0
    })
  }, {scope: container})


  return (
    <>
    <section> 
      <div className="toronto-image h-60 xl:h-85 w-full flex justify-center items-center">
       <h1 className="text-[#90FF6B] text-[9rem] md:text-[10rem] lg:text-[12rem] xl:text-[14rem] mt-27 md:mt-25 lg:mt-18 xl:mt-32 font-[--playfair] ">Toronto</h1>
      </div>
    </section>
    <section ref={container} className="toronto-container bg-[#4e1818] w-full py-10 xl:py-30 flex flex-col justify-center lg:min-h-screen">
    <div className="h-50 lg:h-10 xl:h-20 xl:text-[1.3rem] text-white w-100 xl:w-150 xl:mb-5 mx-auto">
      <p className="text-center mt-5">These restaurants are some of are favourites with great food and experience that we think is worth visitng</p>
    </div>
    <div className="wrapper flex flex-col lg:flex-row lg:flex-wrap lg:justify-center gap-40 lg:gap-5 lg:mt-0 mt-10">
    {renderRest}
    </div>
    </section>
    </>
  )
}
