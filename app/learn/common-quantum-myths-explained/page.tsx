import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("common-quantum-myths-explained");

export default function Page() {
  const lesson = lessons["common-quantum-myths-explained"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
