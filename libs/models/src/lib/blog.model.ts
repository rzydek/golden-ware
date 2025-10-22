export interface BlogPost {
    slug: string;
    title: string;
    author: string;
    publicationDate: string;
    category: string;
    readingTime: string;
    image: string;
    contentHtml: string;
}

export type BlogPostSummary = Omit<BlogPost, 'contentHtml'>;
