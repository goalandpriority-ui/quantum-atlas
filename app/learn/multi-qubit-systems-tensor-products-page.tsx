import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("multi-qubit-systems-tensor-products");

export default function Page() {
  const lesson = lessons["multi-qubit-systems-tensor-products"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
