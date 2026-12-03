import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("is-quantum-computing-real-or-hype");

export default function Page() {
  const lesson = lessons["is-quantum-computing-real-or-hype"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
