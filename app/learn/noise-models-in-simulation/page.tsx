import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("noise-models-in-simulation");

export default function Page() {
  const lesson = lessons["noise-models-in-simulation"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
