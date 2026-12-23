import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("angular-momentum-in-quantum-mechanics");

export default function Page() {
  const lesson = lessons["angular-momentum-in-quantum-mechanics"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
