import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("cost-of-a-quantum-computer");

export default function Page() {
  const lesson = lessons["cost-of-a-quantum-computer"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
