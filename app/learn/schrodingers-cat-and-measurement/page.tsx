import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("schrodingers-cat-and-measurement");

export default function Page() {
  const lesson = lessons["schrodingers-cat-and-measurement"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
