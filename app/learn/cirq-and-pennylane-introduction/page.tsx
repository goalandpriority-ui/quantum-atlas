import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("cirq-and-pennylane-introduction");

export default function Page() {
  const lesson = lessons["cirq-and-pennylane-introduction"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
