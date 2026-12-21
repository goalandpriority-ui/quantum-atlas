import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("magic-states-and-decoders");

export default function Page() {
  const lesson = lessons["magic-states-and-decoders"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
