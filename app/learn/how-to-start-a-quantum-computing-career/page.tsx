import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("how-to-start-a-quantum-computing-career");

export default function Page() {
  const lesson = lessons["how-to-start-a-quantum-computing-career"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
