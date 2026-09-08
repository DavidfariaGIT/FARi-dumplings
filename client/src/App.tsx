import LandingPage from "./pages/LandingPage";
import { createBrowserRouter } from "react-router-dom"
import Toronto from "./pages/Toronto";
import NorthYork from "./pages/Northyork";
import Guelph from "./pages/Guelph";


export const router = createBrowserRouter([
  {
    path: '/',
    element: <LandingPage />,
  },
  {
    path: "/toronto",
    element: <Toronto />
  },{
    path: "/northyork",
    element: <NorthYork />
  },{
    path: "/guelph",
    element: <Guelph/>
  }
])
