import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("eigenvalues-and-eigenvectors");

export default function Page() {
  const lesson = lessons["eigenvalues-and-eigenvectors"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
