
"use client";

import { Mail } from "lucide-react";
import { siGithub } from "simple-icons";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

function GithubIcon() {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      className="w-4 h-4 fill-current"
    >
      <path d={siGithub.path} />
    </svg>
  );
}

const links = [
  {
    label: "LinkedIn",
    icon: null,
  },
  {
    label: "GitHub",
    icon: <GithubIcon />,
  },
  {
    label: "Email",
    icon: <Mail size={16} />,
  },
];

export function ConnectSection() {
  return (
    <section className="page-container py-16 md:py-20 text-center">
      <h2 className="text-[24px] md:text-[32px] font-semibold leading-[1.6] tracking-[-0.02em] mb-3.5">
        Let's Connect
      </h2>

      <p className="text-[16px] leading-[1.6] text-muted-foreground mb-9 max-w-[520px] mx-auto">
        Feel free to reach out — happy to talk about projects, ideas, or
        opportunities.
      </p>

      <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
        {links.map(({ label, icon }) => (
          <AlertDialog key={label}>
            <AlertDialogTrigger asChild>
              <button
                type="button"
                className="group flex items-center justify-center gap-2 border border-border rounded-full px-[22px] py-2.5 text-sm transition-colors duration-150 hover:bg-foreground hover:text-background hover:border-foreground"
              >
                {icon}
                {label}
              </button>
            </AlertDialogTrigger>

            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Coming soon!
                </AlertDialogTitle>

                <AlertDialogDescription>
                  My social profiles and email contact will be added here soon.
                  Stay tuned!
                </AlertDialogDescription>
              </AlertDialogHeader>

              <AlertDialogFooter>
                <AlertDialogAction>
                  Got it
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        ))}
      </div>
    </section>
  );
}
