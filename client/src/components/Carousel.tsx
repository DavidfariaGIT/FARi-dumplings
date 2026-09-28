import { useCallback, useEffect, useRef } from "react";
import type { JSX } from "react";

type CarouselProps = {
  photoPath: string[]
};

export default function Carousel({ photoPath }: CarouselProps): JSX.Element {
  const carouselContainer = useRef<HTMLDivElement>(null);


  const autoScroll = useCallback((): void => {
    if (carouselContainer.current) {
      const { scrollLeft, clientWidth, scrollWidth } =
        carouselContainer.current;
      if (scrollLeft + clientWidth >= scrollWidth) {
        return
      } else {
        carouselContainer.current.scrollLeft += 1;
      }
    }
  }, []);

  useEffect(() => {
    const scrollInterval = setInterval(autoScroll, 20)

    return () => clearInterval(scrollInterval)
  }, [autoScroll]);



  const renderPhotos:JSX.Element[] = photoPath.map((p:string):JSX.Element => {
    return <img key={p} 
            className="flex-[33%]" 
            src={p}
            alt={`photo of the restaurant: ${p.slice(12)}`}
             />
  });

  return (
    <section
      ref={carouselContainer}
      className="flex h-70 lg:h-90 3xl:h-110 max-w-full scroll-smooth scrollbar-none overflow-scroll"
      role="region"
      aria-label="photo carousel"
    >
      {renderPhotos}
    </section>
  );
}
