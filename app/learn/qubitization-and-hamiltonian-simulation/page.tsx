import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("qubitization-and-hamiltonian-simulation");

export default function Page() {
  const lesson = lessons["qubitization-and-hamiltonian-simulation"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
