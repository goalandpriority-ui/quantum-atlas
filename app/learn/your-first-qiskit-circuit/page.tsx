import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("your-first-qiskit-circuit");

export default function Page() {
  const lesson = lessons["your-first-qiskit-circuit"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
