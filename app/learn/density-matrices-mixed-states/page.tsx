import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("density-matrices-mixed-states");

export default function Page() {
  const lesson = lessons["density-matrices-mixed-states"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
