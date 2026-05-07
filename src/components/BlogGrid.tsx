
"use client";

import React, { useEffect, useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Clock, Calendar, Loader2 } from "lucide-react";
import { type BlogPost } from "@/lib/types";
import { BlogMaker } from "./BlogMaker";
import { Toaster } from "@/components/ui/toaster";
interface BlogGridProps {
  blogs: BlogPost[];
}

export function BlogGrid({ blogs }: BlogGridProps) {
  const searchParams = useSearchParams();
  const isAdmin = searchParams.get('admin') === 'true';

  // Sort blogs by serialNumber
  const sortedBlogs = [...blogs].sort((a, b) => a.serialNumber - b.serialNumber);

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(dateString as string));
  };

  return (
    <section className="py-24 px-6 bg-background min-h-screen relative">
      {isAdmin && <BlogMaker />}
      <Toaster />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 relative">
          {/* Admin shortcut (can be hidden or protected in real app, but requested to have button) */}
          {/* Admin shortcut (can be hidden or protected in real app, but requested to have button) */}
          {/* <div className="absolute top-0 right-0">
            <Link href="/blogs/manage">
              <button className="text-xs bg-muted hover:bg-muted/80 text-muted-foreground px-3 py-1 rounded-full flex items-center gap-1 transition-colors">
                Manage Blogs <ArrowRight className="w-3 h-3" />
              </button>
            </Link>
          </div> */}

          <span className="text-primary font-bold uppercase tracking-wider text-sm mb-4 block">
            Our Blog
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Insights for the <span className="text-primary">Modern Agent</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Stay ahead of the curve with our expert analysis on market trends, technology, and growth strategies.
          </p>
        </div>

        {sortedBlogs.length === 0 ? (
          <div className="text-center text-muted-foreground">No blog posts found. {isAdmin && "Click 'Manage Blogs' to create one!"}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedBlogs.map((blog) => (
              <article
                key={blog.id}
                className="group bg-card border border-border rounded-3xl overflow-hidden hover:border-primary/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.16)] flex flex-col"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={blog.coverImage}
                    alt={blog.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {formatDate(blog.createdAt as string)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {Math.ceil(blog.contentPages.map(p => p.content).join(' ').split(' ').length / 200)} min read
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                    {blog.description}
                  </p>

                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="inline-flex items-center text-sm font-bold text-foreground group-hover:text-primary transition-colors mt-auto"
                  >
                    Read Article <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
