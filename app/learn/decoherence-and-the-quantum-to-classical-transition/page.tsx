import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("decoherence-and-the-quantum-to-classical-transition");

export default function Page() {
  const lesson = lessons["decoherence-and-the-quantum-to-classical-transition"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
