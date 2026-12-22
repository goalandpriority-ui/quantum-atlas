import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("judging-quantum-advantage-claims");

export default function Page() {
  const lesson = lessons["judging-quantum-advantage-claims"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
