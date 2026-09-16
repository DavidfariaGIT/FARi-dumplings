import type {JSX} from "react"
type CityDescProps = {
    city: string | JSX.Element
}

export default function CityDescription({city}: CityDescProps):JSX.Element {

 if (city === "Toronto") {
    return (
        <p className="text-[1.1rem] text-[#ffff7c] w-[70%] font-light md:text-[1.3rem] lg:text-[1.5rem]"> Toronto's food scene is one of the most exciting in North America, largely because the city itself is a mosaic of cultures from every corner of the globe.
        </p>
    ) 
 } 
 
 if (city === "NorthYork")
    return (
        <p className="text-[1.1rem] text-[#ffff7c] w-[70%] font-light md:text-[1.3rem] lg:text-[1.5rem]">
            North York offers a food scene that's more low-key than downtown Toronto but still packed with variety, especially along stretches like Yonge Street and around Finch. 
        </p>
    )  
    
    if (city === "Guelph") {
       return ( 
       <p className="text-[1.1rem] text-[#ffff7c] w-[70%] font-light md:text-[1.3rem] lg:text-[1.5rem]">
            Guelph's food scene is smaller and more low-key, but it has its own charm rooted in a mix of local, farm-to-table cooking and a surprising range of international spots for a city its size.
        </p>
       )
    }

  return (
    <div className="text-center">
      {city} 
    </div>
  )
}
