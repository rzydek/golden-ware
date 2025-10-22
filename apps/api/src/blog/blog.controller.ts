import { Controller, Get, Param } from '@nestjs/common';
import { BlogService } from './blog.service';

@Controller('blog')
export class BlogController {
    constructor(private readonly blogService: BlogService) {}

    @Get()
    getAllPosts() {
        return this.blogService.getAllPosts();
    }

    @Get(':slug')
    getPostBySlug(@Param('slug') slug: string) {
        return this.blogService.getPostBySlug(slug);
    }
}
