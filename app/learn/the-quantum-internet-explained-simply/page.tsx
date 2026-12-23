import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-quantum-internet-explained-simply");

export default function Page() {
  const lesson = lessons["the-quantum-internet-explained-simply"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
