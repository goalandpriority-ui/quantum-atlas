import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("testing-quantum-code");

export default function Page() {
  const lesson = lessons["testing-quantum-code"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
