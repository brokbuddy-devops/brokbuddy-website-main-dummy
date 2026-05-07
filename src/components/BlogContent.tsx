
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Calendar, Clock, Users, ArrowLeft, ArrowRight } from 'lucide-react';
import { type BlogPost } from '@/lib/types';
import { CTASection } from '@/components/CTASection';
import { MoreBlogs } from '@/components/MoreBlogs';
import { Button } from '@/components/ui/button';

export function BlogContent({ blog }: { blog: BlogPost }) {
  const [currentPage, setCurrentPage] = useState(0);

  const handleNextPage = () => {
    if (currentPage < blog.contentPages.length - 1) {
      setCurrentPage(currentPage + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      window.scrollTo(0, 0);
    }
  };

  const formatDate = (date: Date) => {
    if (!date) return '';
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date);
  };

  const readTime = Math.ceil(blog.contentPages.map(p => p.content).join(' ').split(' ').length / 200);

  return (
    <div className="bg-background text-foreground selection:bg-primary/20">
      <header className="relative h-[60vh] md:h-[70vh] w-full">
        <div className="absolute inset-0">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-12">
          <div className="max-w-4xl mx-auto w-full">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
              {blog.title}
            </h1>
            <p className="text-lg md:text-xl text-neutral-300 mb-8 max-w-3xl">
              {blog.description}
            </p>
            <div className="flex items-center gap-6 text-sm text-neutral-400">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                  <Users className="w-4 h-4 text-neutral-400" />
                </div>
                <span>BrokBuddy Team</span>
              </div>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" /> {formatDate(blog.createdAt as Date)}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" /> {Math.ceil(blog.contentPages.map(p => p.content).join(' ').split(' ').length / 200)} min read
              </span>
            </div>
          </div>
        </div>
      </header>

      <article className="py-16 md:py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-primary mb-8">{blog.contentPages[currentPage].subHeading}</h2>
          <div
            className="prose dark:prose-invert prose-lg md:prose-xl w-full prose-headings:font-headline prose-a:text-accent hover:prose-a:text-primary prose-strong:text-foreground"
            dangerouslySetInnerHTML={{ __html: blog.contentPages[currentPage].content }}
          />
        </div>
      </article>

      {blog.contentPages.length > 1 && (
        <div className="max-w-4xl mx-auto px-6 pb-16 flex justify-between items-center">
          <Button onClick={handlePrevPage} disabled={currentPage === 0} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous Page
          </Button>
          <span className="text-muted-foreground text-sm">
            Page {currentPage + 1} of {blog.contentPages.length}
          </span>
          <Button onClick={handleNextPage} disabled={currentPage === blog.contentPages.length - 1} variant="outline">
            Next Page <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      )}

      <MoreBlogs currentSlug={blog.slug} />
      <CTASection />
    </div>
  );
}
