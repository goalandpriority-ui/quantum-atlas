import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-circuit-simulator-problems");

export default function Page() {
  const lesson = lessons["quantum-circuit-simulator-problems"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
