"use client";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export const Navbar = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();

    if (latest > previous && latest > 80) {
      setHidden(true); // scrolling down
    } else {
      setHidden(false); // scrolling up
    }
  });
  return (
    <motion.nav
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%" },
      }}
      initial={{ y: 10, opacity: 0 }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="py-[0.6vw] px-[3.75vw] bg-white flex justify-between items-center fixed z-50 w-full"
    >
      <Link href={"/"}>
        <h1 className="text-[clamp(1rem,2.5vw,5rem)]">MedsrX</h1>
      </Link>
      <ul className="flex gap-8 text-[clamp(1rem,1.3vw,5rem)]">
        <Link
          className="hover:text-neutral-500 transition duration-300"
          href={"/blog"}
        >
          <li>Blog</li>
        </Link>
        <Link
          className="hover:text-neutral-500 transition duration-300"
          href={"/contact"}
        >
          <li>Contact</li>
        </Link>
      </ul>
    </motion.nav>
  );
};
