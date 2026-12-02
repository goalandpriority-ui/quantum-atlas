import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("wave-particle-duality-double-slit");

export default function Page() {
  const lesson = lessons["wave-particle-duality-double-slit"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
