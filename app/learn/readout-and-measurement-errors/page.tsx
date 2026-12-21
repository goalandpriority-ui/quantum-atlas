import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("readout-and-measurement-errors");

export default function Page() {
  const lesson = lessons["readout-and-measurement-errors"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
