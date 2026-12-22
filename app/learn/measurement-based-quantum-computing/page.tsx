import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("measurement-based-quantum-computing");

export default function Page() {
  const lesson = lessons["measurement-based-quantum-computing"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
