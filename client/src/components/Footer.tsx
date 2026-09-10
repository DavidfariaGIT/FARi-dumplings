import type {JSX} from 'react'

export default function Footer():JSX.Element {
  return (
    <footer className="footer h-35 flex justify-between items-center bg-[#726F4E] px-12">
        <div><h3 className="text-[1.5rem] font-bold text-[#ffff7c] mr-7 mb-2 p-0 h-full mb-8">
          FARi-Dumplings
        </h3> 
        <p className='text-[#ffff7c] font-light text-[0.8em]'>Copyright © 2026, FariaDev</p>
        </div>
        <nav className='flex flex-col gap-2'>
          <li className='list-none text-[#ffff7c] hover:text-[#f8f8b9] cursor-pointer'>home</li>
          <li className='list-none text-[#ffff7c] hover:text-[#f8f8b9] cursor-pointer' >about</li>
          <li className='list-none text-[#ffff7c] hover:text-[#f8f8b9] cursor-pointer' >AI recs</li>
        </nav>    
    </footer>
  )
}
