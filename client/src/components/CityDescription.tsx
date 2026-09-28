import { useRef } from "react"
import type {JSX} from "react"
import { gsap } from 'gsap'
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";

gsap.registerPlugin(useGSAP, SplitText);


type CityDescProps = {
    city: string | JSX.Element
}

export default function CityDescription({city}: CityDescProps):JSX.Element {

   const headerContainer = useRef<HTMLDivElement>(null)
  

   useGSAP(() => {
    const headerContainerExists = headerContainer.current?.querySelectorAll('.text-wrapper')

    if(headerContainerExists?.length === 0) return 
    
    const split = SplitText.create(".text-wrapper", {
    type: "words, lines",
    mask: "words"
    })
  

  gsap.from(split.words, {
    opacity: 0,
    y: 40,
    stagger: 0.05,
    duration: 0.3,
    ease: 'power3.out'
  })
}, {scope: headerContainer, dependencies:[city]}
)


const description = () => {
 if (city === "Toronto") {
    return (
        <p className="text-wrapper text-[1.1rem] text-[#ffff7c] w-105 md:w-150 lg:w-180 xl:w-220 3xl:w-350 pl-2 font-light md:text-[1.3rem] lg:text-[1.5rem] 2xl:text-[1.8rem]"> Toronto's food scene is one of the most exciting in North America, largely because the city itself is a mosaic of cultures from every corner of the globe.
        </p>
    ) 
 } 
 
 if (city === "NorthYork")
    return (
        <p className="text-wrapper text-[1.1rem] text-[#ffff7c] w-105 md:w-150 lg:w-180 xl:w-220 3xl:w-350  pl-2 font-light md:text-[1.3rem] lg:text-[1.5rem] 2xl:text-[1.8rem]">
            North York offers a food scene that's more low-key than downtown Toronto but still packed with variety, especially along stretches like Yonge Street and around Finch. 
        </p>
    )  
    
    if (city === "Guelph") {
       return ( 
       <p className="text-wrapper text-[1.1rem] text-[#ffff7c] w-105 md:w-150 lg:w-180 xl:w-220 3xl:w-350  pl-2 font-light md:text-[1.3rem] lg:text-[1.5rem] 2xl:text-[1.8rem]">
            Guelph's food scene is smaller and more low-key, but it has its own charm rooted in a mix of local, farm-to-table cooking and a surprising range of international spots for a city its size.
        </p>
       )
}
  return <>{city}</>
}

  return (
    <section aria-labelledby="city-heading" ref={headerContainer} className="text-center">
      {description()} 
    </section>
  )
}
