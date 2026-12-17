import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("fixed-point-quantum-search");

export default function Page() {
  const lesson = lessons["fixed-point-quantum-search"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
