import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("control-electronics-for-qubits");

export default function Page() {
  const lesson = lessons["control-electronics-for-qubits"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
