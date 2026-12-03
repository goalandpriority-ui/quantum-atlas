import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom");

export default function Page() {
  const lesson = lessons["superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
