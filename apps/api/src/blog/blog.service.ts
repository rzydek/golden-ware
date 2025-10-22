import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { BlogPost, BlogPostSummary } from '@golden-ware/models';
import * as fs from 'fs';
import * as path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';

@Injectable()
export class BlogService implements OnModuleInit {
    private posts: BlogPost[] = [];
    private readonly postsDirectory = path.join(process.cwd(), 'apps/api/src/assets/posts');

    public onModuleInit(): void {
        this.loadPostsFromDisk();
    }

    private loadPostsFromDisk(): void {
        const fileNames = fs.readdirSync(this.postsDirectory);
        this.posts = fileNames
            .map((fileName) => {
                const fullPath = path.join(this.postsDirectory, fileName);
                const fileContents = fs.readFileSync(fullPath, 'utf8');

                const { data, content } = matter(fileContents);
                const contentHtml = marked(content) as string;

                return {
                    ...(data as Omit<BlogPost, 'contentHtml' | 'slug'>),
                    slug: data.slug || fileName.replace(/\.md$/, ''),
                    contentHtml,
                };
            })
            .sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
        console.log(`Loaded ${this.posts.length} blog posts.`);
    }

    getAllPosts(): BlogPostSummary[] {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        return this.posts.map(({ contentHtml, ...summary }) => summary);
    }

    getPostBySlug(slug: string): BlogPost {
        console.log(this.posts);
        const post = this.posts.find((p) => p.slug === slug);
        if (!post) {
            throw new NotFoundException(`Blog post with slug "${slug}" not found.`);
        }
        return post;
    }
}
