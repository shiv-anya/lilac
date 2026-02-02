import Image from "next/image";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Content } from "./components/Content";
import { Specialities } from "./components/Specialities";
import { Intro } from "./components/Intro";
import { Footer } from "./components/Footer";
import { FAQ } from "./components/FAQ";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Content
        bgColor={"bg-[#ffffe6]"}
        flexDirection={""}
        imageUrl={"/assets/flowers.jpg"}
      >
        <div className="h-full w-full flex flex-col justify-between">
          <div className="flex-1 flex flex-col justify-center">
            <h2>Live a fulfilling life.</h2>

            <p>
              Life can be challenging—especially when you&apos;re trying to
              balance your personal and professional life.
            </p>

            <p>
              It&apos;s easy to feel like you&apos;re alone in facing these
              challenges, but I want you to know that I&apos;m here to help.
            </p>
          </div>
          <button className="w-full border-y border-[var(--foreground)] py-[1vw] hover:bg-[var(--foreground)] transition duration-300 hover:text-white">
            Connect with me
          </button>
        </div>
      </Content>
      <Specialities />
      <Content
        bgColor={"bg-neutral-100"}
        flexDirection={"flex-row-reverse"}
        imageUrl={"/assets/meditation.jpg"}
      >
        <div className="h-full w-full flex flex-col justify-between">
          <div className="flex-1 flex flex-col justify-center p-[8vw]">
            <h2>You don&apos;t have to do this all alone.</h2>

            <p>If you are facing any of these, there&apos;s hope:</p>

            <ul>
              <li>Persistent feelings of sadness or hopelessness</li>
              <li>Trouble focusing or making decisions</li>
              <li>Difficulty maintaining relationships</li>
              <li>Feeling constantly exhausted or unmotivated</li>
              <li>A pervasive sense of being overwhelmed</li>
            </ul>

            <p>
              With empathy and guidance, we&apos;ll work together to navigate
              the challenges life throws your way.
            </p>
          </div>
          <button className="w-full border-y border-[var(--foreground)] py-[1vw] hover:bg-[var(--foreground)] transition duration-300 hover:text-white">
            Connect with me
          </button>
        </div>
      </Content>
      <Intro />
      <FAQ />
      <Footer />
    </>
  );
}
