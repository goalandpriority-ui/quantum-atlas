export type DeepTable = { caption: string; headers: string[]; rows: string[][] };
export type DeepCode = { caption: string; lines: string[] };
export type DeepSection = { heading: string; body: string[]; bullets?: string[]; table?: DeepTable; code?: DeepCode; after?: string[] };
export type DeepRef = { title: string; url: string; publisher: string; note?: string };
export type DeepProfile = { sections: DeepSection[]; refs: DeepRef[]; checkedOn: string };
