import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("other-sdks-and-cloud-services");

export default function Page() {
  const lesson = lessons["other-sdks-and-cloud-services"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
