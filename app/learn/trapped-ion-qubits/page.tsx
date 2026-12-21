import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("trapped-ion-qubits");

export default function Page() {
  const lesson = lessons["trapped-ion-qubits"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
