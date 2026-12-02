import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("choosing-your-first-quantum-framework");

export default function Page() {
  const lesson = lessons["choosing-your-first-quantum-framework"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
