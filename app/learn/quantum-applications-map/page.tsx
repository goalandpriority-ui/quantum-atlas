import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-applications-map");

export default function Page() {
  const lesson = lessons["quantum-applications-map"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
