import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("numpy-for-quantum-computing");

export default function Page() {
  const lesson = lessons["numpy-for-quantum-computing"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
