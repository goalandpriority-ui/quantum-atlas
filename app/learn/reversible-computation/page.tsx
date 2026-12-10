import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("reversible-computation");

export default function Page() {
  const lesson = lessons["reversible-computation"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
