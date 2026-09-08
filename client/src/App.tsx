import LandingPage from "./pages/LandingPage";
import { createBrowserRouter } from "react-router-dom"
import Toronto from "./pages/toronto";
import NorthYork from "./pages/northyork";
import Guelph from "./pages/guelph";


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
