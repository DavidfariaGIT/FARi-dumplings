import { useParams } from "react-router-dom";
import {useEffect, useState, Fragment } from "react";
import type {JSX} from 'react'
import { getRestaurants } from "../api";
import type { Photo } from "../context/AuthContext";

export default function RestaurantsDetail() {
  const params = useParams<string>();
  const [details, setDetails] = useState<Photo[]>([]);

  useEffect(() => {
    const getRestDetail = async () => {
      const details = await getRestaurants();
      setDetails(details);
    };
    getRestDetail();
  }, []);

  const currentRestaurant: Photo[] = details.filter(
    (r: Photo) => r.restaurants === params.city,
  );

  const renderDetails:JSX.Element[] = currentRestaurant.map((r:Photo):JSX.Element => {
    return (
      <Fragment key={r.id}>
    <div className="bg-[#1a0900]" key={r.id}>
      <h1 className="text-[4em] font-bold text-[#ffff7c] text-center py-8 bg-[#59563b]">{r.restaurants.toUpperCase()}</h1>
      <img className="w-screen lg:w-auto lg:m-auto max-h-130 brightness-75 lg:max-h-180" src={r.image.slice(6)} />
    </div>
    <div className="lg:h-80 xl:h-85 bg-amber-950 px-12 py-14 lg:p-20 xl:p-30 2xl:px-55 2xl:pb-32 flex flex-col justify-center items-start">
        <h2 className="font-bold text-white mb-2 text-[1.3rem] xl:text-[1.8rem]">{r.restaurants}</h2>
        <p className="text-white opacity-90 xl:text-[1.2rem] 2xl:text-[1.5rem] 2xl:font-light">{r.description}</p>
      </div>
      </Fragment>
    )
  });

  return (
    <section>
      {renderDetails}
    </section>
  );
}
