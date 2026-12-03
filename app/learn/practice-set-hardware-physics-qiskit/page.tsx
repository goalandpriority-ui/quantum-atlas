import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("practice-set-hardware-physics-qiskit");

export default function Page() {
  const lesson = lessons["practice-set-hardware-physics-qiskit"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
