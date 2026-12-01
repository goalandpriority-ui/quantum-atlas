export type DeepSection = { heading: string; body: string[]; bullets?: string[] };
export type DeepRef = { title: string; url: string; publisher: string; note?: string };
export type DeepProfile = { sections: DeepSection[]; refs: DeepRef[]; checkedOn: string };
