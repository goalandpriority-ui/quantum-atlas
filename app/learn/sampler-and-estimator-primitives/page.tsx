import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("sampler-and-estimator-primitives");

export default function Page() {
  const lesson = lessons["sampler-and-estimator-primitives"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
