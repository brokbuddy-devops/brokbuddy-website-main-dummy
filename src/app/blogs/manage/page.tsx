import { BlogManager } from '@/components/BlogManager';
import { Suspense } from 'react';

import blogs from '@/data/blogs.json';

export default function BlogManagePage() {
    return (
        <div className="min-h-screen bg-background">
            <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
                <BlogManager blogs={blogs} />
            </Suspense>
        </div>
    );
}
