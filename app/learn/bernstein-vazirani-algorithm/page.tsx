import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("bernstein-vazirani-algorithm");

export default function Page() {
  const lesson = lessons["bernstein-vazirani-algorithm"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
