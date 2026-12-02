import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("qiskit-deutsch-jozsa-bernstein-vazirani");

export default function Page() {
  const lesson = lessons["qiskit-deutsch-jozsa-bernstein-vazirani"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
