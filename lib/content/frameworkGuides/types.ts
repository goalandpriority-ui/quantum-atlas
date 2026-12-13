import type { Reference } from "@/lib/content/gatesGuide";

export type GuideCode = { title: string; code: string; note?: string };

export type FrameworkGuideSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  code?: GuideCode[];
};

export type FrameworkGuide = {
  testedOn: string;
  tested: string;
  sections: FrameworkGuideSection[];
  refs: Reference[];
};
