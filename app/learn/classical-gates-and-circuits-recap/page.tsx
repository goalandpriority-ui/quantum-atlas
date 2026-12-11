import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("classical-gates-and-circuits-recap");

export default function Page() {
  const lesson = lessons["classical-gates-and-circuits-recap"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
