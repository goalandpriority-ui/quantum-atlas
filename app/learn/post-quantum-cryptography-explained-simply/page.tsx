import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("post-quantum-cryptography-explained-simply");

export default function Page() {
  const lesson = lessons["post-quantum-cryptography-explained-simply"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
