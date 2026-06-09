import { redirect } from "next/navigation";

export default async function SocietiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/education/hi-amplifier/organisations`);
}
