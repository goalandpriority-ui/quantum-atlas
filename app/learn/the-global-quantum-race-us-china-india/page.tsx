import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-global-quantum-race-us-china-india");

export default function Page() {
  const lesson = lessons["the-global-quantum-race-us-china-india"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
