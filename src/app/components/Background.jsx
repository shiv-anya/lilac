import { Accordion } from "./UI/Accordion";

const background = [
  {
    question: "Education",
    answer:
      "Details about academic background, degrees earned, and relevant training that support professional practice.",
  },
  {
    question: "Licensure",
    answer:
      "Information about professional licenses, issuing authorities, and current licensure status.",
  },
  {
    question: "Certifications",
    answer:
      "Additional certifications and specialized credentials that enhance professional expertise.",
  },
];

export const Background = () => {
  return (
    <section className="bg-neutral-200 h-[130vh] 2xl:h-[clamp(600px,130vh,1400px)]">
      <Accordion heading={"Background"} content={background} />
    </section>
  );
};
