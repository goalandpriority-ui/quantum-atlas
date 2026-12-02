import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("qiskit-grovers-algorithm");

export default function Page() {
  const lesson = lessons["qiskit-grovers-algorithm"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
