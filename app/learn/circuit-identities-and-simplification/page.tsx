import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("circuit-identities-and-simplification");

export default function Page() {
  const lesson = lessons["circuit-identities-and-simplification"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
