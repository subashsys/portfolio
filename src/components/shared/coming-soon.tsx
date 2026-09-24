"use client";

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

export function ComingSoonLink({
  label,
  itemName,
}: {
  label: string;
  itemName: string;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button className="underline-link text-sm">
          {label} ↗
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Coming soon</AlertDialogTitle>
          <AlertDialogDescription>
            The {itemName} isn&apos;t live yet — it&apos;ll be added here
            once it&apos;s ready.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction>Got it</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}