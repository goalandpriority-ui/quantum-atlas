import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-qiskit-transpiler");

export default function Page() {
  const lesson = lessons["the-qiskit-transpiler"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
