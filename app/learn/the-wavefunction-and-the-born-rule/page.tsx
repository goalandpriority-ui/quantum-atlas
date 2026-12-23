import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-wavefunction-and-the-born-rule");

export default function Page() {
  const lesson = lessons["the-wavefunction-and-the-born-rule"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
