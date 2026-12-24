import { TechStack } from "./tech-stack";
import { ThemeToggle } from "@/components/theme-toggle";

export function HeroSection() {
  return (
   
<section className="page-container border-b border-border pt-12 pb-[80px] md:pt-14 md:pb-[110px]">
 <div className="flex flex-col md:ml-20">
  <h1 className="display-heading text-[38px] md:text-[58px] lg:text-[64px] max-w-[1100px]">
    Hi, I’m <span className="text-muted-foreground">Subash Ghimire</span>
  </h1>

  <div className="max-w-[780px]">
    <p className="mt-8 text-[19px] leading-[1.7] md:text-[21px]">
      I build full-stack applications with Next.js, Node and Express,
      backed by PostgreSQL, MongoDB and Redis.
    </p>

    <p className="mt-4 text-[17px] leading-[1.7] text-muted-foreground md:text-[18px]">
      Shipping code is only half of it. I want to understand the systems
      and architecture that hold it together.
    </p>

    <p className="mt-4 text-sm text-muted-foreground">
      Currently exploring: RAG, agentic AI and AWS infrastructure.
    </p>
  </div>


  <div className="mt-12">
    <TechStack />
  </div>
</div>
</section>

  );
}
