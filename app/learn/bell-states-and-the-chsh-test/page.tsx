import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("bell-states-and-the-chsh-test");

export default function Page() {
  const lesson = lessons["bell-states-and-the-chsh-test"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
