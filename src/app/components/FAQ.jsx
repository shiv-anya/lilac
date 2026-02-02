import Image from "next/image";
import { Accordion } from "./UI/Accordion";
import { Container } from "./UI/Container";

const faqs = [
  {
    question: "Do you take insurance?",
    answer:
      "Insurance coverage varies by provider and plan. Please contact me directly to discuss your insurance options and determine whether your plan is accepted.",
  },
  {
    question: "What are your rates?",
    answer:
      "Session rates depend on the type and length of the appointment. Reach out to learn more about current pricing and available options.",
  },
  {
    question: "Do you have any openings?",
    answer:
      "Availability can change regularly. Please get in touch to find out about current openings and scheduling options.",
  },
];

export const FAQ = () => {
  return (
    <section className="h-[130vh] 2xl:h-[clamp(600px,130vh,1400px)] bg-neutral-100 2xl:min-h-screen">
      <Container className="flex">
        <div className="w-[45%] px-[4vw] py-[8vw]">
          <div className="h-full w-full relative rounded-t-full bg-red-500 overflow-hidden">
            <Image
              src={"/assets/flowers.jpg"}
              fill
              alt="flowers"
              className="object-cover"
            />
          </div>
        </div>
        <div className="flex-1 flex justify-center items-center">
          <div className="w-[80%]">
            <Accordion heading={"FAQ"} content={faqs} />
          </div>
        </div>
      </Container>
    </section>
  );
};
