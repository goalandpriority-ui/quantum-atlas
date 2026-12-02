import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("spin-and-stern-gerlach");

export default function Page() {
  const lesson = lessons["spin-and-stern-gerlach"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
