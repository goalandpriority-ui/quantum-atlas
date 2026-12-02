import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("how-a-quantum-computer-works");

export default function Page() {
  const lesson = lessons["how-a-quantum-computer-works"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
