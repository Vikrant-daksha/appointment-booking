import customer1 from "../assets/customers/customer8.jpeg";
import customer2 from "../assets/customers/customer9.jpeg";
import customer3 from "../assets/customers/customer10.jpeg";
import customer4 from "../assets/customers/customer11.jpeg";
import customer5 from "../assets/customers/customer12.jpeg";
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";

const customerPhotos = [customer1, customer2, customer3, customer4, customer5];

const REVIEW_CARDS = customerPhotos.map((photo, index) => ({
  id: `customer-review-${index + 1}`,
  img: photo.src,
  width: photo.width,
  height: photo.height,
  alt: `Cherrybrush Jaipur customer nail art review ${index + 1}`,
}));

export default function CustomerReview() {
  return (
    <section className="py-20 px-6 bg-muted/50">
      <div className="mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-bold text-gray-300 tracking-tighter uppercase leading-[0.88] whitespace-nowrap text-[clamp(1.5rem,7.2vw,6rem)] mask-b-from-35% mask-b-to-100%">
            Customer Reviews
          </h2>
          <a
            href="/book/customer-reviews"
            aria-label="View all customer reviews"
            className="shrink-0 inline-flex items-center justify-center rounded-full p-1.5 text-gray-600 transition-all duration-200 hover:translate-x-0.5 hover:-translate-y-0.5 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              aria-hidden="true"
              focusable="false"
              className="w-6 h-6 sm:w-10 sm:h-10 md:w-14 md:h-14"
            >
              <title>Arrow Right Top</title>
              <path d="M19 13V5h-8" />
              <path strokeLinecap="round" d="M19 5l-1 1" />
              <path d="M18 6L5 19" />
            </svg>
          </a>
        </div>

        <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
          <CarouselContent className="-ml-4 sm:-ml-6 lg:-ml-8 pt-2 pb-12">
            {REVIEW_CARDS.map((src) => (
              <CarouselItem
                key={src.id}
                className="pl-4 sm:pl-6 lg:pl-8 basis-[46.5%] sm:basis-[31.7%] lg:basis-[24%]"
              >
                <img
                  src={src.img}
                  alt={src.alt}
                  loading="lazy"
                  draggable={false}
                  className="w-full aspect-[9/10] rounded-2xl object-cover border border-gray-300 shadow-2xl select-none"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
