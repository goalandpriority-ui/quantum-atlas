import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("eulers-formula-and-phase");

export default function Page() {
  const lesson = lessons["eulers-formula-and-phase"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
