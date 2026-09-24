import { TechStack } from "./tech-stack";
import { ThemeToggle } from "@/components/theme-toggle";

export function HeroSection() {
  return (
    <section className="page-container border-b border-border pt-10 pb-[60px] md:pt-10 md:pb-[90px]">
      <div className="flex justify-end mb-8 md:mb-12">
        <ThemeToggle />
      </div>

      <div className="flex flex-col md:ml-30">
        <h1 className="display-heading text-[30px] md:text-[46px] max-w-[800px] md:justify-center">
          Its me{" "}
          <span className="text-muted-foreground">Subash Ghimire</span>
        </h1>

        <div className="flex flex-col">
          <p className="text-[17px] leading-[1.6] mt-7 max-w-[560px]">
            I build full-stack JavaScript applications — Next.js on the frontend,
            with Node, Express and Next.js on the backend, using Prisma, MongoDB
            and PostgreSQL for data, Redis for caching, and Cloudflare
            for infrastructure and delivery.
          </p>
          <p className="text-[15px] leading-[1.6] text-muted-foreground mt-3.5 max-w-[520px]">
            But I care less about shipping code and more about the systems and
            architecture that hold it together.
          </p>
        </div>

        <div className="mt-10">
          <TechStack />
        </div>
      </div>
    </section>
  );
}
