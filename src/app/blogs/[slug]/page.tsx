
import { notFound } from 'next/navigation';
import { BlogContent } from '@/components/BlogContent';
import blogsData from '@/data/blogs.json';
import { type BlogPost } from '@/lib/types';

async function getBlog(slug: string): Promise<BlogPost | null> {
  const blog = blogsData.find((post) => post.slug === slug);
  if (!blog) {
    return null;
  }
  // We're casting because the imported JSON won't have the Date type by default
  return {
    ...blog,
    createdAt: new Date(blog.createdAt),
  } as BlogPost;
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const blog = await getBlog(params.slug);

  if (!blog) {
    notFound();
  }

  return <BlogContent blog={blog} />;
}

export async function generateStaticParams() {
  return blogsData.map((post) => ({
    slug: post.slug,
  }));
}
