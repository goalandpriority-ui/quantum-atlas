import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-schrodinger-equation");

export default function Page() {
  const lesson = lessons["the-schrodinger-equation"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
