import Footer from "./Footer"
import { Outlet } from "react-router-dom"

export default function RootLayout() {
  return (
    <div>
      <Outlet/>
      <Footer/>
    </div>
  )
}
