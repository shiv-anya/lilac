"use client";
import Image from "next/image";
import { Container } from "./UI/Container";
import { motion } from "motion/react";

export const Hero = () => {
  return (
    <section className="h-[130vh] 2xl:h-[clamp(600px,130vh,1400px)] 2xl:min-h-screen w-full pt-[7vw]">
      <Container>
        <div className="w-full h-full flex">
          <motion.div
            className="w-[40%] rounded-t-full relative overflow-hidden"
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Image
              src={"/assets/woman.jpg"}
              alt="woman holding flowers"
              fill
              className="object-cover"
            />
          </motion.div>
          <div className="w-[60%] pt-[10vw] flex flex-col items-center gap-[2vw]">
            <motion.h2
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 3, opacity: 1 }}
              transition={{ duration: 1 }}
              className="leading-tight text-[clamp(1rem,4.5vw,10rem)] text-center font-semibold"
            >
              Live your life <br /> in full bloom
            </motion.h2>
            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 3, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-[clamp(1rem,1.3vw,5rem)]"
            >
              Therapy for Adults in Minneapolis, MN.
            </motion.p>
            <motion.button
              initial={{ y: 5, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="border border-[var(--foreground)] px-[1.5vw] py-[1vw] uppercase hover:bg-[var(--foreground)] hover:text-white transition duration-300 text-[clamp(1rem,1vw,5rem)]"
            >
              connect with me <span>&#10137;</span>
            </motion.button>
          </div>
        </div>
      </Container>
    </section>
  );
};
