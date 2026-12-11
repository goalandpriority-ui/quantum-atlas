import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("units-scales-and-numbers");

export default function Page() {
  const lesson = lessons["units-scales-and-numbers"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
