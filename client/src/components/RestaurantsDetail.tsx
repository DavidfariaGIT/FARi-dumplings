import { useParams } from "react-router-dom";
import {useEffect, useState } from "react";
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
    <div className="bg-[#1a0900]" key={r.id}>
      <h1 className="text-[4em] font-bold text-[#ffff7c] text-center py-8 bg-[#726F4E]">{r.restaurants.toUpperCase()}</h1>
      <img className="w-screen lg:w-auto lg:m-auto max-h-130 brightness-75 lg:max-h-180" src={r.image.slice(6)} />
    </div>
    )
  });

  return (
    <section className="bg-[#726F4E]">
      {renderDetails}
      <div className="h-63 lg:h-80 xl:h-85 bg-amber-950 px-12 py-12 lg:p-20 xl:p-30 flex flex-col justify-center items-start">
        <h2 className="font-bold text-white mb-2 xl:text-[1.8rem]">Example:</h2>
        <p className="text-white opacity-90 xl:text-[1.2rem]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi velit facilis soluta in veritatis repellat consectetur nobis. Similique voluptate veritatis vel nobis vero deserunt porro provident obcaecati, quod placeat perferendis?</p>
      </div>
    </section>
  );
}
