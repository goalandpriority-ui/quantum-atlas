import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-computing-in-medicine-and-chemistry");

export default function Page() {
  const lesson = lessons["quantum-computing-in-medicine-and-chemistry"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
