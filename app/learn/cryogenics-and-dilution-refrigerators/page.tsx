import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("cryogenics-and-dilution-refrigerators");

export default function Page() {
  const lesson = lessons["cryogenics-and-dilution-refrigerators"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
