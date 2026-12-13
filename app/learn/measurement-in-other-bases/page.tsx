import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("measurement-in-other-bases");

export default function Page() {
  const lesson = lessons["measurement-in-other-bases"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
