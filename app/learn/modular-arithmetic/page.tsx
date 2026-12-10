import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("modular-arithmetic");

export default function Page() {
  const lesson = lessons["modular-arithmetic"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
