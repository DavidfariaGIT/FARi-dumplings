import { useEffect, useRef } from "react";
import type { JSX } from "react";

type CarouselProps = {
  photoPath: string[];
};

export default function Carousel({ photoPath }: CarouselProps): JSX.Element {
  const carouselContainer = useRef<HTMLDivElement>(null);

  const autoScroll = (): void => {
    if (carouselContainer.current) {
      const { scrollLeft, clientWidth, scrollWidth } =
        carouselContainer.current;
      if (scrollLeft + clientWidth >= scrollWidth) {
        return
      } else {
        carouselContainer.current.scrollLeft += 1;
      }
    }
  };

  useEffect(() => {
    const scrollInterval = setInterval(autoScroll, 20);
    return () => {
      clearInterval(scrollInterval);
    };
  }, [autoScroll]);

  const renderPhotos = photoPath.map((p, index) => {
    return <img key={index} className="flex-[33%]" src={p} />;
  });

  return (
    <div
      ref={carouselContainer}
      className="flex h-70 max-w-full scroll-smooth scrollbar-none overflow-scroll"
    >
      {renderPhotos}
    </div>
  );
}
