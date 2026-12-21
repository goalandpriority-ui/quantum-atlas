import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("t1-t2-and-decoherence");

export default function Page() {
  const lesson = lessons["t1-t2-and-decoherence"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
