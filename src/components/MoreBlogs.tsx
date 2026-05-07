
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { type BlogPost } from "@/lib/types";
import blogs from '@/data/blogs.json';

const sortedBlogs = [...blogs].sort(() => 0.5 - Math.random());

export function MoreBlogs({ currentSlug }: { currentSlug: string }) {
  const suggestedBlogs = sortedBlogs.filter(blog => blog.slug !== currentSlug).slice(0, 3);

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(dateString));
  };

  if (suggestedBlogs.length === 0) {
    return null;
  }

  return (
    <section className="py-24 px-6 bg-secondary border-y border-border">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Continue Reading
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Explore more insights from the BrokBuddy team.
            </p>
          </div>
          <Link
            href="/blogs"
            className="hidden md:inline-flex items-center justify-center px-6 py-3 border border-border rounded-full text-foreground hover:bg-card hover:border-primary/40 transition-colors group"
          >
            View All <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {suggestedBlogs.map((blog) => (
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
                    <Calendar className="w-3 h-3" /> {formatDate(blog.createdAt)}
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
      </div>
    </section>
  );
}
