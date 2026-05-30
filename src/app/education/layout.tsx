import { EducationHeader } from "@/components/education/education-header";

export default function EducationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <EducationHeader />
      <main className="overflow-x-hidden scroll-pt-[4.5rem]">{children}</main>
    </>
  );
}
