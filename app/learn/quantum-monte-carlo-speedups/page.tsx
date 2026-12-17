import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-monte-carlo-speedups");

export default function Page() {
  const lesson = lessons["quantum-monte-carlo-speedups"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
