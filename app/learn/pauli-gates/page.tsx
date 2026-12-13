import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("pauli-gates");

export default function Page() {
  const lesson = lessons["pauli-gates"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
