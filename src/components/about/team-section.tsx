"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  getTeamMemberInitials,
  getTeamMemberShortName,
  type TeamMember,
} from "@/components/about/team-member-utils";
import type { SiteContent } from "@/content";

function TeamMemberAvatar({
  name,
  photo,
  photoPlaceholderLabel,
  photoComingSoonLabel,
  size = "md",
}: {
  name: string;
  photo?: string;
  photoPlaceholderLabel: string;
  photoComingSoonLabel: string;
  size?: "sm" | "md";
}) {
  const initials = getTeamMemberInitials(name);
  const sizeClass =
    size === "sm" ? "size-24 sm:size-28" : "size-28 sm:size-32";

  if (photo) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full ring-1 ring-proud-navy/10 transition-transform group-hover:scale-105 group-focus-visible:scale-105",
          sizeClass
        )}
      >
        <Image
          src={photo}
          alt={name}
          fill
          sizes={size === "sm" ? "(max-width: 640px) 96px, 112px" : "128px"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-proud-light-blue ring-1 ring-proud-navy/10 transition-transform group-hover:scale-105 group-focus-visible:scale-105",
        sizeClass
      )}
      aria-hidden
    >
      <span
        className={cn(
          "font-extrabold tracking-tight text-proud-sage",
          size === "sm" ? "text-2xl sm:text-3xl" : "text-3xl"
        )}
      >
        {initials}
      </span>
      <span className="sr-only">
        {photoComingSoonLabel.replace("{name}", photoPlaceholderLabel)}
      </span>
    </div>
  );
}

function TeamMemberDetail({
  member,
  photoComingSoonLabel,
}: {
  member: TeamMember;
  photoComingSoonLabel: string;
}) {
  return (
    <div className="pt-2">
      <div className="mx-auto mb-6 flex justify-center">
        <TeamMemberAvatar
          name={member.name}
          photo={member.photo}
          photoPlaceholderLabel={member.photoPlaceholderLabel}
          photoComingSoonLabel={photoComingSoonLabel}
          size="md"
        />
      </div>
      <p className="text-center text-sm font-bold text-proud-sage">{member.title}</p>
      {member.subtitle ? (
        <p className="mt-1 text-center text-sm italic text-proud-text-subtle">
          {member.subtitle}
        </p>
      ) : null}
      {member.credentials ? (
        <p className="mt-1 text-center text-xs text-proud-text-subtle">
          {member.credentials}
        </p>
      ) : null}
      <div className="mt-6 space-y-3">
        {member.bio.map((paragraph) => (
          <p
            key={paragraph.slice(0, 48)}
            className="text-sm leading-relaxed text-proud-text-muted sm:text-base"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </div>
  );
}

export function TeamSection({
  members,
  chrome,
  className,
}: {
  members: readonly TeamMember[];
  chrome: SiteContent["chromeContent"];
  className?: string;
}) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const selectedMember =
    members.find((member) => member.slug === selectedSlug) ?? null;

  return (
    <>
      <ul
        className={cn(
          "mt-8 grid grid-cols-2 justify-items-center gap-x-4 gap-y-8 sm:mt-10 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-6",
          className
        )}
      >
        {members.map((member) => (
          <li key={member.slug} className="w-full max-w-[10.5rem] sm:max-w-none">
            <button
              type="button"
              onClick={() => setSelectedSlug(member.slug)}
              className="group flex w-full flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-proud-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-proud-cream"
              aria-haspopup="dialog"
              aria-expanded={selectedSlug === member.slug}
              aria-label={chrome.aria.viewProfileFor.replace(
                "{name}",
                member.name
              )}
            >
              <TeamMemberAvatar
                name={member.name}
                photo={member.photo}
                photoPlaceholderLabel={member.photoPlaceholderLabel}
                photoComingSoonLabel={chrome.aria.photoComingSoon}
                size="sm"
              />
              <span className="mt-3 block text-xs font-extrabold uppercase leading-snug tracking-tight text-proud-navy sm:text-sm">
                {getTeamMemberShortName(member.name)}
              </span>
              <span className="mt-1 block text-[10px] font-semibold leading-snug text-proud-sage sm:text-xs">
                {member.title}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog
        open={selectedSlug !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedSlug(null);
        }}
      >
        {selectedMember ? (
          <DialogContent aria-describedby={undefined}>
            <DialogHeader className="pr-8">
              <DialogTitle>{selectedMember.name}</DialogTitle>
              <DialogDescription className="sr-only">
                {selectedMember.title}
              </DialogDescription>
            </DialogHeader>
            <TeamMemberDetail
              member={selectedMember}
              photoComingSoonLabel={chrome.aria.photoComingSoon}
            />
          </DialogContent>
        ) : null}
      </Dialog>
    </>
  );
}
