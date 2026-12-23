import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("fault-tolerant-resource-estimate-worked");

export default function Page() {
  const lesson = lessons["fault-tolerant-resource-estimate-worked"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
