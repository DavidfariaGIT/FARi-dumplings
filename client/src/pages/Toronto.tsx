import { useAuth } from "../context/AuthContext"

export default function Toronto() {
  const auth = useAuth()

  if(!auth) {
    return null
  }

  const { torontoRestaurants } = auth

  const renderRest = torontoRestaurants.map((r) => {
    return( <div className="bg-[#1a1204] flex flex-col justify-end items-center relative h-50 w-80" key={r.id}>
            <h2 className="text-[rgb(144,255,107)] text-[2.5em] font-medium absolute bottom-30">{r.restaurants}</h2>
            <img className="w-48 h-35 object-cover" src={r.image.slice(6)}/>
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
