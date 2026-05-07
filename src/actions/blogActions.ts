
'use server';

import fs from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';
import { type BlogPost } from '@/lib/types';

// Define a type for the data coming from the client, which might be partial
type BlogData = Partial<BlogPost> & {
  title: string;
  description: string;
  contentPages: { subHeading: string; content: string }[];
};

const blogsFilePath = path.join(process.cwd(), 'src/data/blogs.json');

const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')       // Replace spaces with -
    .replace(/[^\w-]+/g, '')    // Remove all non-word chars
    .replace(/--+/g, '-');      // Replace multiple - with single -
};

export async function saveBlog(data: BlogData) {
  try {
    // 1. Read existing blogs
    const fileContents = fs.readFileSync(blogsFilePath, 'utf8');
    const blogs: BlogPost[] = JSON.parse(fileContents);

    if (data.id) {
      // UPDATE: Find the blog by ID and update it
      const blogIndex = blogs.findIndex(b => b.id === data.id);
      if (blogIndex !== -1) {
        const existingBlog = blogs[blogIndex];
        blogs[blogIndex] = {
          ...existingBlog,
          ...data,
          slug: slugify(data.title),
          coverImage: data.coverImage || existingBlog.coverImage || `https://source.unsplash.com/random/1600x900/?${slugify(data.title)}&sig=${Math.random()}`,
        };
      } else {
        throw new Error(`Blog with ID ${data.id} not found.`);
      }
    } else {
      // CREATE: It's a new blog post
      const newBlog: BlogPost = {
        id: Date.now().toString(), // Simple unique ID
        description: data.description,
        title: data.title,
        slug: slugify(data.title),
        coverImage: data.coverImage || `https://source.unsplash.com/random/1600x900/?${slugify(data.title)}&sig=${Math.random()}`,
        contentPages: data.contentPages,
        createdAt: new Date().toISOString(),
      };
      blogs.push(newBlog);
    }

    // Sort blogs by createdAt (newest first)
    blogs.sort((a, b) => new Date(b.createdAt as string).getTime() - new Date(a.createdAt as string).getTime());

    // 2. Write the updated array back to the file
    // The `null, 2` argument prettifies the JSON output for readability
    fs.writeFileSync(blogsFilePath, JSON.stringify(blogs, null, 2));

    // 3. Revalidate paths to reflect changes immediately
    revalidatePath('/blogs');
    revalidatePath(`/blogs/[slug]`);

    return { success: true, message: 'Blog saved successfully!' };
  } catch (error) {
    console.error('Error saving blog:', error);
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
    return { success: false, message: 'An unknown error occurred.' };
  }
}

export async function deleteBlog(id: string) {
  try {
    const fileContents = fs.readFileSync(blogsFilePath, 'utf8');
    let blogs: BlogPost[] = JSON.parse(fileContents);

    const initialLength = blogs.length;
    blogs = blogs.filter(blog => blog.id !== id);

    if (blogs.length === initialLength) {
      throw new Error(`Blog with ID ${id} not found.`);
    }

    fs.writeFileSync(blogsFilePath, JSON.stringify(blogs, null, 2));

    revalidatePath('/blogs');
    revalidatePath(`/blogs/[slug]`); // Revalidate potentially deleted page (though it will 404 now)

    return { success: true, message: 'Blog deleted successfully!' };
  } catch (error) {
    console.error('Error deleting blog:', error);
    if (error instanceof Error) {
      return { success: false, message: error.message };
    }
    return { success: false, message: 'An unknown error occurred.' };
  }
}
