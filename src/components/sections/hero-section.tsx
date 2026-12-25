
import { TechStack } from "./tech-stack";
import { ThemeToggle } from "@/components/theme-toggle";

export function HeroSection() {
  return (
    <section className="page-container relative overflow-hidden border-b border-border">
      <div className="relative py-10 md:py-16 lg:py-10">

        {/* Top bar */}
        <div className="flex items-center justify-end">
          <ThemeToggle />
        </div>

        {/* Main content */}
        <div className="mt-12 max-w-5xl md:mt-16">
          <h1 className="display-heading text-5xl leading-[1.08] tracking-tight md:text-7xl lg:text-8xl">
            Hi, I am
            <br />
            <span className="text-muted-foreground">
              Subash Ghimire.
            </span>
          </h1>

          <div className="mt-10 max-w-2xl">
  <p className="text-xl leading-relaxed md:text-2xl">
    Full-stack developer building{" "}
    <span className="relative inline-block font-semibold text-foreground">
      full stack
      <svg
        className="absolute -bottom-0 left-0 h-[7px] w-full"
        viewBox="0 0 120 7"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M2 6 C25 1, 42 2, 62 4 S96 6, 118 2"
          stroke="#39FF14"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </span>{" "}
    applications and exploring the architecture behind great software.
  </p>

  <p className="mt-5 text-base leading-8 text-muted-foreground md:text-lg">
    I work with Typescript, Next.js, Node.js, Express, PostgreSQL, Prisma, 
    MongoDB and Redis. Beyond shipping features, I am
    interested in understanding how systems work,
    scale and evolve.
  </p>
</div>

          {/* Current focus */}
          <div className="mt-8 flex flex-wrap items-center gap-1">
            <span className="mr-1 text-sm text-muted-foreground">
              Currently exploring:
            </span>

            {["RAG", "Agentic AI", "AWS Infrastructure"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-border px-2 py-1.5 text-xs font-medium"
                >
                  {item}
                </span>
              )
            )}
          </div>

          {/* Tech stack */}
          <div className="mt-16 border-t border-border pt-8">
            <TechStack />
          </div>
        </div>
      </div>
    </section>
  );
}
