import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("reading-a-quantum-circuit-diagram");

export default function Page() {
  const lesson = lessons["reading-a-quantum-circuit-diagram"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
