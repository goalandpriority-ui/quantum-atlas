import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("amplitude-amplification");

export default function Page() {
  const lesson = lessons["amplitude-amplification"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
