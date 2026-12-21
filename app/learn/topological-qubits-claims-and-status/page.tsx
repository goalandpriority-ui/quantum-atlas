import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("topological-qubits-claims-and-status");

export default function Page() {
  const lesson = lessons["topological-qubits-claims-and-status"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
