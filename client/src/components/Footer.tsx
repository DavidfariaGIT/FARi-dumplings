import type {JSX} from 'react'
import {Link} from "react-router-dom"

export default function Footer():JSX.Element {
  return (
    <footer className="footer w-full h-35 md:h-40 lg:h-50 flex justify-between items-center bg-[#59563b] px-12">
        <div><h3 className="text-[2rem] xl:text-[2rem] font-bold text-[#ffff7c] mr-7 p-0 h-full mb-6 md:mb-10 lg:mb-13">
          FARi-Dumplings
        </h3> 
        <p className='text-[#ffff7c] font-light text-[0.8em]'>Copyright © {new Date().getFullYear()}, FariaDev</p>
        </div>
        <nav className='flex flex-col xl:flex-row gap-2 lg:gap-4.5 xl:gap-10 xl:mb-auto xl:mt-12 border-l border-[#ffff7c] pl-12'>
          <Link to="/"><li className='list-none text-[#ffff7c] xl:text-[1.3rem] hover:text-[#f8f8b9] hover:underline cursor-pointer'>home</li></Link>
          <Link to="/about"><li className='list-none text-[#ffff7c] xl:text-[1.3rem] hover:text-[#f8f8b9] hover:underline cursor-pointer'>about</li></Link>
          <Link to="/recs"><li className='list-none text-[#ffff7c] xl:text-[1.3rem] hover:text-[#f8f8b9] hover:underline cursor-pointer'>AI recs</li></Link>
        </nav>    
    </footer>
  )
}
