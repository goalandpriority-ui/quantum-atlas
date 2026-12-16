import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-fourier-transform");

export default function Page() {
  const lesson = lessons["quantum-fourier-transform"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
