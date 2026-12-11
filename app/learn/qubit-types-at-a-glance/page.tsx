import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("qubit-types-at-a-glance");

export default function Page() {
  const lesson = lessons["qubit-types-at-a-glance"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
