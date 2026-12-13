import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("ghz-and-w-states");

export default function Page() {
  const lesson = lessons["ghz-and-w-states"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
