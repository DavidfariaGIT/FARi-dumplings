import Footer from "./Footer"
import { Outlet } from "react-router-dom"
import type {JSX} from 'react'

export default function RootLayout():JSX.Element {
  return (
    <div>
      <Outlet/>
      <Footer/>
    </div>
  )
}
