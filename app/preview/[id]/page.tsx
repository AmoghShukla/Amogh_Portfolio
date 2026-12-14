import ThemeToggle from "@/components/ThemeToggle";
import Link from "next/link";
import { resumes } from "../../resumes";
import Image from "next/image";
import { notFound } from "next/navigation";

export const dynamicParams = false;
export function generateStaticParams() {
  return resumes.map(([, id]) => ({ id }));
}
export default async function Preview({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const resume = resumes.find(([, slug]) => id === slug);
  if (!resume) notFound();
  const base = "/resumes/Amogh_Shukla_" + id;
  return (
    <main className="preview">
      <div className="row">
        <Link href="/#resumes">← All resumes</Link>
        <ThemeToggle />
      </div>
      <h1>{resume[0]}</h1>
      <div className="actions">
        <a href={base + ".pdf"} className="btn">
          Open PDF
        </a>
        <a href={base + ".pdf"} download className="btn primary">
          Download PDF
        </a>
      </div>
      <Image
        unoptimized
        loading="eager"
        src={base + ".webp"}
        width={1401}
        height={1980}
        alt={
          "Amogh Shukla’s " +
          resume[0] +
          " resume. Open PDF above for selectable text."
        }
      />
    </main>
  );
}
