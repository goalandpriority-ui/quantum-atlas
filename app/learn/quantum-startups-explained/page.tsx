import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-startups-explained");

export default function Page() {
  const lesson = lessons["quantum-startups-explained"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
