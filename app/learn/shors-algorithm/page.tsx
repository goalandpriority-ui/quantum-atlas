import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("shors-algorithm");

export default function Page() {
  const lesson = lessons["shors-algorithm"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
