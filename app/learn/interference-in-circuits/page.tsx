import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("interference-in-circuits");

export default function Page() {
  const lesson = lessons["interference-in-circuits"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
