import Image from "next/image";
import { Container } from "./UI/Container";

export const Intro = () => {
  return (
    <section className="h-[130vh] 2xl:h-[clamp(600px,130vh,1400px)] 2xl:min-h-screen w-full">
      <Container>
        <div className="h-full w-full flex">
          <div className="w-[55%] h-full flex items-center justify-center">
            <div className="flex flex-col gap-[2vw] px-[4vw]">
              <h2>Hi, I&apos;m Lilac.</h2>

              <p>
                I&apos;m committed to providing a safe and supportive
                environment where we can explore your thoughts, feelings, and
                behaviors. With empathy and guidance, we&apos;ll work together
                to navigate the challenges life throws your way.
              </p>
              <button className="self-center border border-[var(--foreground)] py-[0.7vw] px-[4vw] hover:bg-[var(--foreground)] hover:text-white transition duration-300">
                connect
              </button>
            </div>
          </div>
          <div className="w-[45%] py-[8vw] pb-[12vw] px-[4vw]">
            <div className="relative h-full w-full rounded-t-full">
              <Image
                fill
                className="object-cover rounded-t-full"
                src={"/assets/flowers.jpg"}
                alt="flowers"
              />
              <div className="absolute -bottom-[5vw] -right-[5vw] bg-yellow-500 size-[20vw] rounded-full">
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image
                    fill
                    className="object-cover"
                    src={"/assets/meditation.jpg"}
                    alt="flowers"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
