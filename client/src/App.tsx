import LandingPage from "./pages/LandingPage";
import { createBrowserRouter } from "react-router-dom"
import Toronto from "./pages/Toronto";
import NorthYork from "./pages/Northyork";
import Guelph from "./pages/Guelph";
import RootLayout from "./components/RootLayout";
import RestaurantsDetail from "./components/RestaurantsDetail";



export const router = createBrowserRouter([
  { 
    element: <RootLayout />,
    children: [
  {
    path: '/',
    element: (
      <>
      <LandingPage />
      </>
    )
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
  },
  {
    path: "/:city",
    element: <RestaurantsDetail />
  }
]
}])
