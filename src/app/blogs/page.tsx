
import { Suspense } from 'react';
import { BlogGrid } from '@/components/BlogGrid';
import blogs from '@/data/blogs.json';

export default function BlogsPage() {
  return (
    // Suspense is required for useSearchParams in child components
    <Suspense fallback={<div className="bg-background min-h-screen"></div>}>
      <BlogGrid blogs={blogs} />
    </Suspense>
  );
}
