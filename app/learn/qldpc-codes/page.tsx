import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("qldpc-codes");

export default function Page() {
  const lesson = lessons["qldpc-codes"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
