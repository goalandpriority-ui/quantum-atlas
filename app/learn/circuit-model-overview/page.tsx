import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("circuit-model-overview");

export default function Page() {
  const lesson = lessons["circuit-model-overview"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
