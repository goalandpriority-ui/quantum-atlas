import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("kronecker-products-by-hand");

export default function Page() {
  const lesson = lessons["kronecker-products-by-hand"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
