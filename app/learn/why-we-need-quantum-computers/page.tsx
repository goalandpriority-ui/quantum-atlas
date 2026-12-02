import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("why-we-need-quantum-computers");

export default function Page() {
  const lesson = lessons["why-we-need-quantum-computers"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
