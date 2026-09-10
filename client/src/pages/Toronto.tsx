import { useAuth, type Photo, type AuthContextType } from "../context/AuthContext"
import type {JSX} from "react"
import {Link} from "react-router-dom"


export default function Toronto() {
  const auth:AuthContextType | null = useAuth()

  if(!auth) {
    return null
  }

  const { torontoRestaurants } = auth

  const renderRest: JSX.Element[] = torontoRestaurants.map((r:Photo):JSX.Element => {
    return( <div className="bg-[#1a1204] h-50 w-80 hover:scale-108 hover:bg-[#77623e] hover:shadow-[0_35px_35px_rgba(0,0,0,0.15)]" key={r.id}>
            <Link className="flex flex-col w-full h-full justify-end items-center relative" to={`/:${r.restaurants}`}>
            <h2 className="text-[rgb(144,255,107)] text-[2.5em] font-medium absolute bottom-30">{r.restaurants}</h2>
            <img className="w-48 h-35 object-cover" src={r.image.slice(6)}/>
            </Link>
            </div>
    )
  })

  return (
    <>
    <section>
      <div className="toronto-image h-90 w-full flex justify-center items-center">
       <h1 className="text-[#90FF6B] text-[6em] mt-50 font-[--playfair]">Toronto</h1>
      </div>
    </section>
    <section className="toronto-container bg-[#594A2D] py-20 flex justify-center">
    <div className="flex flex-col gap-5">
    {renderRest}
    </div>
    </section>
    </>
  )
}
