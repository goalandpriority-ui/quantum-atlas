import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("will-quantum-computers-replace-classical-computers");

export default function Page() {
  const lesson = lessons["will-quantum-computers-replace-classical-computers"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
