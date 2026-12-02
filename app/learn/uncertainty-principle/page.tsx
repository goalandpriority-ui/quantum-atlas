import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("uncertainty-principle");

export default function Page() {
  const lesson = lessons["uncertainty-principle"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
