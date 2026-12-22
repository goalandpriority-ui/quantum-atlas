import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("reading-backend-calibration-data");

export default function Page() {
  const lesson = lessons["reading-backend-calibration-data"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
