import CardStack from "./kokonutui/card-stack";
import stack1 from "../assets/customers/customer1.jpeg";
import stack2 from "../assets/customers/customer2.jpeg";
import stack3 from "../assets/customers/customer3.jpeg";
import stack4 from "../assets/customers/customer4.jpeg";
import stack5 from "../assets/customers/customer5.jpeg";
import stack6 from "../assets/customers/customer8.jpeg";

const imgSrc = (img: string | { src?: string }) =>
  typeof img === "string" ? img : img.src;

const CARDS = [
  {
    id: "work-1",
    title: "Gold Blush Tips",
    subtitle: "Customs",
    art: (
      <img
        src={imgSrc(stack1)}
        alt="Work 01"
        className="size-full object-cover"
        loading="lazy"
        draggable={false}
      />
    ),
    price: "₹1500",
    description: "",
    specs: [
      {
        label: "Finish",
        value: "Gelx Extensions",
      },
      {
        label: "Product",
        value: "Custom",
      },
    ],
  },
  {
    id: "work-2",
    title: "Spotted Star",
    subtitle: "Customs",
    art: (
      <img
        src={imgSrc(stack2)}
        alt="Work 02"
        className="size-full object-cover"
        loading="lazy"
        draggable={false}
      />
    ),
    price: "₹1000",
    description: "",
    specs: [
      {
        label: "Finish",
        value: "Gel Polish",
      },
      {
        label: "Product",
        value: "Custom",
      },
    ],
  },
  {
    id: "work-3",
    title: "Shine Swirl",
    subtitle: "Customs",
    art: (
      <img
        src={imgSrc(stack3)}
        alt="Work 03"
        className="size-full object-cover"
        loading="lazy"
        draggable={false}
      />
    ),
    price: "₹1100",
    description: "",
    specs: [
      {
        label: "Finish",
        value: "Gelx Extensions",
      },
      {
        label: "Product",
        value: "Custom",
      },
    ],
  },
  {
    id: "work-4",
    title: "Soft Fangs",
    subtitle: "Customs",
    art: (
      <img
        src={imgSrc(stack4)}
        alt="Work 04"
        className="size-full object-cover"
        loading="lazy"
        draggable={false}
      />
    ),
    price: "₹920",
    description: "",
    specs: [
      {
        label: "Finish",
        value: "Gelx Extensions",
      },
      {
        label: "Product",
        value: "Custom",
      },
    ],
  },
  {
    id: "work-5",
    title: "Golden Glaze",
    subtitle: "Customs",
    art: (
      <img
        src={imgSrc(stack5)}
        alt="Work 05"
        className="size-full object-cover"
        loading="lazy"
        draggable={false}
      />
    ),
    price: "₹1000",
    description: "",
    specs: [
      {
        label: "Finish",
        value: "Gel Polish",
      },
      {
        label: "Product",
        value: "Custom",
      },
    ],
  },
  {
    id: "work-6",
    title: "Arora Black",
    subtitle: "Customs",
    art: (
      <img
        src={imgSrc(stack6)}
        alt="Work 06"
        className="size-full object-cover"
        loading="lazy"
        // draggable={false}
      />
    ),
    price: "₹800",
    description: "",
    specs: [
      {
        label: "Finish",
        value: "Gel Polish",
      },
      {
        label: "Product",
        value: "Custom",
      },
    ],
  },
];

export default function MyWork() {
  return (
    <section className="py-20 bg-background overflow-hidden bg-surface p-6 sm:px-8">
      <div className="mx-auto">
        <div className=" mb-8">
          <h2 className="font-bold text-gray-300 tracking-tighter uppercase leading-[0.88] whitespace-nowrap text-[clamp(3.8rem,7.8vw,6rem)] mask-b-from-35% mask-b-to-100%">
            our work
          </h2>
        </div>
        <CardStack
          cards={CARDS}
          accent="#E2B4BD"
          className="-mt-8 sm:mt-0"
          actionLabel="DM on Instagram"
        />
      </div>
    </section>
  );
}
