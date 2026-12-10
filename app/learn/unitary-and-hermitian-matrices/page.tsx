import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("unitary-and-hermitian-matrices");

export default function Page() {
  const lesson = lessons["unitary-and-hermitian-matrices"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
