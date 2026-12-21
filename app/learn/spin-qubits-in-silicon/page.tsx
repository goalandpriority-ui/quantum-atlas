import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("spin-qubits-in-silicon");

export default function Page() {
  const lesson = lessons["spin-qubits-in-silicon"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
