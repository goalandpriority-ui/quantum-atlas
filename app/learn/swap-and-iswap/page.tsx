import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("swap-and-iswap");

export default function Page() {
  const lesson = lessons["swap-and-iswap"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
