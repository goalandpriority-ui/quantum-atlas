import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("nv-centres-and-other-defect-qubits");

export default function Page() {
  const lesson = lessons["nv-centres-and-other-defect-qubits"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
