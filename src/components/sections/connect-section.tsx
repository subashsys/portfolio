import { Mail } from "lucide-react";
import { siGithub } from "simple-icons";

function GithubIcon() {
  return (
    <svg role="img" viewBox="0 0 24 24" className="w-4 h-4 fill-current">
      <path d={siGithub.path} />
    </svg>
  );
}

const links = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/yourprofile",
    icon: null,
  },
  {
    label: "GitHub",
    href: "https://github.com/yourusername",
    icon: <GithubIcon />,
  },
  {
    label: "Email",
    href: "mailto:you@example.com",
    icon: <Mail size={16} />,
  },
];

export function ConnectSection() {
  return (
    <section className="page-container py-16 md:py-20 text-center">
      <h2 className="text-[24px] md:text-[32px] font-semibold leading-[1.6] tracking-[-0.02em] mb-3.5">
        Let&apos;s Connect
      </h2>

      <p className="text-[16px] leading-[1.6] text-muted-foreground mb-9 max-w-[520px] mx-auto">
        Feel free to reach out — happy to talk about projects, ideas, or
        opportunities.
      </p>

      <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-3.5 justify-center">
        {links.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target={label !== "Email" ? "_blank" : undefined}
            rel={label !== "Email" ? "noopener noreferrer" : undefined}
            className="group flex items-center justify-center gap-2 border border-border rounded-full px-[22px] py-2.5 text-sm transition-colors duration-150 hover:bg-foreground hover:text-background hover:border-foreground"
          >
            {icon}
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}
