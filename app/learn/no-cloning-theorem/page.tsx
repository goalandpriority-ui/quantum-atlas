import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("no-cloning-theorem");

export default function Page() {
  const lesson = lessons["no-cloning-theorem"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
