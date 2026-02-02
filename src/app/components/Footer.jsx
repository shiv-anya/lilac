import Link from "next/link";
import { Container } from "./UI/Container";

export const Footer = () => {
  return (
    <section>
      <article className="bg-[var(--foreground)] h-[80vh] 2xl:h-[clamp(600px,60vh,1400px)] text-white flex flex-col justify-center items-center gap-[2vw]">
        <h2>Get started today.</h2>

        <p>
          Ready to take the first step towards a happier, healthier you? Contact
          me to book your first session. I look forward to starting this
          therapeutic journey with you.
        </p>
        <button className="hover:bg-white hover:text-[var(--foreground)] transition duration-300 border border-white px-[4vw] py-[0.7vw]">
          Get started
        </button>
      </article>
      <footer className="h-[90vh]">
        <div className="h-[60%] py-[4vw]">
          <Container className="flex">
            <div className="w-[60%]">
              <h2>Lilac Template</h2>

              <p>123 Example Road</p>
              <p>Minneapolis, MN</p>

              <p>
                <a href="mailto:email@example.com">email@example.com</a>
              </p>
              <p>
                <a href="tel:5555555555">(555) 555-5555</a>
              </p>
            </div>
            <div className="w-[40%] flex justify-between">
              <div>
                <h2>Hours</h2>

                <p>Monday – Friday</p>
                <p>10am – 6pm</p>
              </div>

              <div>
                <h2>Find</h2>

                <p>
                  <Link href="/">Home</Link>
                </p>
                <p>
                  <Link href="/contact">Contact</Link>
                </p>
                <p>
                  <Link href="/blog">Blog</Link>
                </p>
              </div>
            </div>
          </Container>
        </div>
        <div className="h-[40%] bg-neutral-100 flex flex-col items-center pt-[4vw] justify-between">
          <div className="text-center">
            <p className="text-[#333] font-medium">
              <Link href="/privacy-policy">Privacy &amp; Cookies Policy</Link>
              {"  "}
              <Link href="/good-faith-estimate">Good Faith Estimate</Link>
              {"  "}
              <Link href="/terms-and-conditions">
                Website Terms &amp; Conditions
              </Link>
              {"  "}
              <Link href="/disclaimer">Disclaimer</Link>
            </p>

            <p>
              Website Template Credits:{" "}
              <Link
                href="https://gobloomcreative.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Go Bloom Creative
              </Link>
            </p>
          </div>

          <p className="mb-[1vw]">
            All Rights Reserved © 2024 Your Business Name Here, LLC.
          </p>
        </div>
      </footer>
    </section>
  );
};
