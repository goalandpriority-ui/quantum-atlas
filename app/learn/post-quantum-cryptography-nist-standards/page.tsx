import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("post-quantum-cryptography-nist-standards");

export default function Page() {
  const lesson = lessons["post-quantum-cryptography-nist-standards"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
