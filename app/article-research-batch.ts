export type ResearchPost = { slug:string; title:string; excerpt:string; updated:string; datePublished?:string; image:string; imageAlt:string; body:string[]; sources:Array<{label:string;href:string}>; related:Array<{label:string;href:string}>; cta:string };

export const researchPosts: ResearchPost[] = [];
