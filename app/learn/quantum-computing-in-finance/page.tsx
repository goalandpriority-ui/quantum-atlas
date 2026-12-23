import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-computing-in-finance");

export default function Page() {
  const lesson = lessons["quantum-computing-in-finance"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
