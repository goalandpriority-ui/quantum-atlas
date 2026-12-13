import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-solovay-kitaev-idea");

export default function Page() {
  const lesson = lessons["the-solovay-kitaev-idea"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
