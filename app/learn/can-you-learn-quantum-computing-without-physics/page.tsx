import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("can-you-learn-quantum-computing-without-physics");

export default function Page() {
  const lesson = lessons["can-you-learn-quantum-computing-without-physics"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
