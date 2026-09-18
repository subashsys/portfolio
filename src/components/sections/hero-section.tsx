import Image from "next/image";
import { TechStack } from "./tech-stack";
import { ThemeToggle } from "@/components/theme-toggle";

export function HeroSection() {
  return (
    <section className="page-container pt-6 pb-16 md:pt-10 md:pb-24">
      <div className="flex justify-end mb-8 md:mb-12">
        <ThemeToggle />
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-14">
        <div className="flex flex-col gap-4 md:gap-5">
          <h1 className="text-2xl md:text-4xl font-medium leading-snug">
            Its me {" "}
            <span className="text-accent text-3xl md:text-6xl font-bold">
              Subash Ghimire
            </span>
          </h1>

          <div className="flex flex-col ">
            <p className="text-base md:text-xl text-foreground/80">
              I build full-stack JavaScript applications — Next.js on the frontend, 
              with Node, Express and Next.js on the backend, using Prisma, MongoDB and 
              PostgreSQL for data, Redis for caching, and Cloudflare
               for infrastructure and delivery.
            </p>
            <p className="text-sm md:text-base text-muted-foreground">
              But I care less about shipping code and more about the systems and
              architecture that hold it together.
            </p>
          </div>

          <TechStack />
        </div>
      </div>
    </section>
  );
}
