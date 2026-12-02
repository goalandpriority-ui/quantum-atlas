import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("adiabatic-quantum-computing");

export default function Page() {
  const lesson = lessons["adiabatic-quantum-computing"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
