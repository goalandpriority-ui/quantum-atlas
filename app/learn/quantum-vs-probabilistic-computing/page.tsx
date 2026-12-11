import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-vs-probabilistic-computing");

export default function Page() {
  const lesson = lessons["quantum-vs-probabilistic-computing"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
