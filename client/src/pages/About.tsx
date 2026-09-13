import type {JSX} from 'react'

export default function About():JSX.Element {
  return (
    <section className='h-[85.5vh] lg:h-screen bg-[rgb(26,18,4)] flex flex-col px-10 lg:py-20'>
      <div className='mt-20 lg:mt-10'>
      <img className="w-50 mb-15 md:w-60 lg:w-75" src="../src/assets/selfie.jpeg"/>
      <h1 className='text-[#ffff7c] font-bold text-[1.3em] mb-2'>About this site</h1>
      <p className='text-white'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Est, at? Ipsum eveniet possimus animi vero atque iusto. Quia autem possimus ea aut ab et, ut repellat fugiat eaque non doloremque?</p>
      </div>
      <div className='mt-10'>
      <h2 className='text-[#ffff7c] font-bold text-[1.3em] mb-2'>Our love for food</h2>
      <p className='text-white'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Est, at? Ipsum eveniet possimus animi vero atque iusto. Quia autem possimus ea aut ab et, ut repellat fugiat eaque non doloremque?</p>
      </div>
    </section>
  )
}
