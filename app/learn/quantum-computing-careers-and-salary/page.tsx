import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-computing-careers-and-salary");

export default function Page() {
  const lesson = lessons["quantum-computing-careers-and-salary"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
