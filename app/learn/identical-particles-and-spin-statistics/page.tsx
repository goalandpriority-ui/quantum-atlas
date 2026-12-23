import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("identical-particles-and-spin-statistics");

export default function Page() {
  const lesson = lessons["identical-particles-and-spin-statistics"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
