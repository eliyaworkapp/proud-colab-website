export type TeamMember = {
  slug: string;
  name: string;
  title: string;
  subtitle?: string;
  credentials?: string;
  bio: readonly string[];
  photoPlaceholderLabel: string;
  photo?: string;
};

function getNameParts(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part.replace(/,$/, ""))
    .filter(
      (part) =>
        part.length > 0 && !/^(MA|PhD|Jr|Sr)\.?$/i.test(part)
    );
}

export function getTeamMemberShortName(name: string) {
  const parts = getNameParts(name);

  if (parts.length <= 2) {
    return parts.join(" ");
  }

  return `${parts[0]} ${parts[parts.length - 1]}`;
}

export function getTeamMemberInitials(name: string) {
  return getNameParts(name)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
