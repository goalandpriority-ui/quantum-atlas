import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("universal-gate-sets");

export default function Page() {
  const lesson = lessons["universal-gate-sets"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
