import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("a-tour-of-the-dictionary-and-glossary");

export default function Page() {
  const lesson = lessons["a-tour-of-the-dictionary-and-glossary"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
