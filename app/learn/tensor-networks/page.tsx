import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("tensor-networks");

export default function Page() {
  const lesson = lessons["tensor-networks"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
