import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-hadamard-gate");

export default function Page() {
  const lesson = lessons["the-hadamard-gate"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
