import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("practice-set-foundations-math-qubits-gates");

export default function Page() {
  const lesson = lessons["practice-set-foundations-math-qubits-gates"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
