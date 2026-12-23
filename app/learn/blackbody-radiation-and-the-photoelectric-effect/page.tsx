import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("blackbody-radiation-and-the-photoelectric-effect");

export default function Page() {
  const lesson = lessons["blackbody-radiation-and-the-photoelectric-effect"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
