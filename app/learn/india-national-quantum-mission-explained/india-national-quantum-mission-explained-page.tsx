import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("india-national-quantum-mission-explained");

export default function Page() {
  const lesson = lessons["india-national-quantum-mission-explained"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
