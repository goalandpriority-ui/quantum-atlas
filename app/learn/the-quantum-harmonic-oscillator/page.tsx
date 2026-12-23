import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-quantum-harmonic-oscillator");

export default function Page() {
  const lesson = lessons["the-quantum-harmonic-oscillator"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
