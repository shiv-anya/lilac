import Image from "next/image";
import { Container } from "./UI/Container";

const content = [
  {
    imageUrl: "/assets/flowers.jpg",
    heading: "Self-Esteem",
    para: "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem.",
  },
  {
    imageUrl: "/assets/flowers.jpg",
    heading: "Relationships",
    para: "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections.",
  },
  {
    imageUrl: "/assets/flowers.jpg",
    heading: "Burnout",
    para: "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout.",
  },
];

export const Specialities = () => {
  return (
    <section className="py-[8vw]">
      <h2 className="text-center">My specialities</h2>
      <Container>
        <div>
          <div className="flex gap-[2vw]">
            {content.map((el, idx) => (
              <div
                key={idx}
                className="flex-1 bg-[#ffffe6] border border-[var(--foreground)] p-8 flex flex-col gap-[2vw]"
              >
                <h3>{el.heading}</h3>
                <p>{el.para}</p>
                <div className="relative size-[18vw] rounded-full overflow-hidden">
                  <Image
                    src={el.imageUrl}
                    fill
                    alt="meditation"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
