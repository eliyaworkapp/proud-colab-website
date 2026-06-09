import { redirect } from "next/navigation";

export default async function TalentPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/education#waitlist-talent`);
}
