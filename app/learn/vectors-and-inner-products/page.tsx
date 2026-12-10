import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("vectors-and-inner-products");

export default function Page() {
  const lesson = lessons["vectors-and-inner-products"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
