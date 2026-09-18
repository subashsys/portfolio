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
    <section className="page-container py-16 md:py-24 border-t border-border">
      <h2 className="text-xl md:text-3xl font-bold mb-3">
        Let&apos;s Connect
      </h2>

      <p className="text-sm md:text-base text-muted-foreground mb-8 max-w-md">
        Feel free to reach out — happy to talk about projects, ideas, or
        opportunities.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        {links.map(({ label, href, icon }) => (
          <a
            key={label}
            href={href}
            target={label !== "Email" ? "_blank" : undefined}
            rel={label !== "Email" ? "noopener noreferrer" : undefined}
            className="group flex items-center justify-center gap-2 border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            {icon}
            {label}
          </a>
        ))}
      </div>
    </section>
  );
}