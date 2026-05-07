
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { saveBlog, deleteBlog } from '@/actions/blogActions';
import { type BlogPost } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import RichTextEditor from './RichTextEditor';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, Pencil, Trash2, Loader2, ArrowLeft, X, BookOpen } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { ScrollArea, ScrollBar } from './ui/scroll-area';

// Extracted BlogEditor Component
function BlogEditor({
    initialBlog,
    isOpen,
    onClose,
    onSave,
    onDelete,
}: {
    initialBlog: Partial<BlogPost>;
    isOpen: boolean;
    onClose: () => void;
    onSave: (blog: Partial<BlogPost>) => Promise<void>;
    onDelete: (id: string, title: string) => Promise<void>;
}) {
    const [title, setTitle] = useState(initialBlog?.title || '');
    const [description, setDescription] = useState(initialBlog?.description || '');
    const [contentPages, setContentPages] = useState<{ subHeading: string; content: string }[]>(
        initialBlog.contentPages && initialBlog.contentPages.length > 0
            ? initialBlog.contentPages
            : [{ subHeading: '', content: '' }]
    );
    const [activeTab, setActiveTab] = useState('page-0');
    const [isSaving, setIsSaving] = useState(false);
    const { toast } = useToast();

    const handlePageContentChange = (index: number, field: 'subHeading' | 'content', value: string) => {
        const newPages = [...contentPages];
        newPages[index] = { ...newPages[index], [field]: value };
        setContentPages(newPages);
    };

    const handleAddNewPage = () => {
        if (contentPages.length >= 15) {
            toast({ title: "Page Limit Reached", description: "You can have a maximum of 15 pages.", variant: "destructive" });
            return;
        }
        setContentPages([...contentPages, { subHeading: '', content: '' }]);
        setActiveTab(`page-${contentPages.length}`);
    };

    const handleRemovePage = (index: number) => {
        if (contentPages.length <= 1) {
            toast({ title: "Cannot Remove", description: "A blog must have at least one page.", variant: "destructive" });
            return;
        }
        const newPages = contentPages.filter((_, i) => i !== index);
        setContentPages(newPages);
        if (parseInt(activeTab.split('-')[1]) >= newPages.length) {
            setActiveTab(`page-${newPages.length - 1}`);
        }
    };

    const handleSave = async () => {
        if (!title) {
            toast({ title: "Error", description: "Title is required.", variant: "destructive" });
            return;
        }
        if (!description) {
            toast({ title: "Error", description: "Description is required.", variant: "destructive" });
            return;
        }
        setIsSaving(true);
        await onSave({
            ...initialBlog,
            title,
            description,
            contentPages
        });
        setIsSaving(false);
    };

    const handleDeleteBlog = async () => {
        if (initialBlog.id && initialBlog.title) {
            await onDelete(initialBlog.id, initialBlog.title);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-w-6xl h-[95vh] w-[95vw] bg-card/90 dark:bg-neutral-900/90 backdrop-blur-xl border-border text-foreground flex flex-col p-0">
                <DialogHeader className="flex flex-row items-center justify-between p-4 border-b border-border">
                    <DialogTitle className="text-orange-500">{initialBlog.id ? 'Edit Blog Post' : 'Create New Blog Post'}</DialogTitle>
                    <DialogClose asChild>
                        <Button variant="ghost" size="icon" onClick={onClose}>
                            <X className="h-4 w-4" />
                        </Button>
                    </DialogClose>
                </DialogHeader>

                <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input
                        placeholder="Blog Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="bg-background border-border"
                    />
                    <Textarea
                        placeholder="Short Description / Subtitle"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="md:col-span-2 bg-background border-border resize-none h-[42px] leading-tight pt-2"
                    />
                </div>

                <div className="flex-grow flex flex-col min-h-0 p-4 pt-0">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-grow flex flex-col">
                        <div className="flex items-center justify-between mb-2">
                             <ScrollArea className="whitespace-nowrap">
                                <TabsList className="bg-muted">
                                    {contentPages.map((_, index) => (
                                        <TabsTrigger key={index} value={`page-${index}`} className="data-[state=active]:bg-orange-500 data-[state=active]:text-white">
                                            Page {index + 1}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                                <ScrollBar orientation="horizontal" />
                             </ScrollArea>
                            <Button variant="ghost" size="icon" onClick={handleAddNewPage} className="ml-2">
                                <PlusCircle className="text-orange-500" />
                            </Button>
                        </div>
                        {contentPages.map((page, index) => (
                            <TabsContent key={index} value={`page-${index}`} className="flex-grow mt-0 flex flex-col gap-4">
                                <Input
                                    placeholder="Page Sub-Heading"
                                    value={page.subHeading}
                                    onChange={(e) => handlePageContentChange(index, 'subHeading', e.target.value)}
                                    className="bg-background border-border font-bold text-lg"
                                />
                                <div className="relative flex-grow">
                                  <div className="absolute inset-0 overflow-y-auto">
                                    <RichTextEditor
                                        content={page.content}
                                        onChange={(value) => handlePageContentChange(index, 'content', value)}
                                    />
                                  </div>
                                </div>
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>

                <DialogFooter className="p-4 border-t border-border flex-row justify-between w-full">
                     <div className="flex gap-2">
                        {initialBlog.id && (
                             <Button variant="destructive" onClick={handleDeleteBlog}>
                                <Trash2 className="mr-2 h-4 w-4" /> Delete Blog
                            </Button>
                        )}
                        <Button variant="outline" onClick={() => handleRemovePage(parseInt(activeTab.split('-')[1]))}>
                            <Trash2 className="mr-2 h-4 w-4" /> Delete Page
                        </Button>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={onClose}>Cancel</Button>
                        <Button onClick={handleSave} disabled={isSaving} className="bg-orange-500 hover:bg-orange-600">
                            {isSaving ? <Loader2 className="animate-spin" /> : 'Publish Changes'}
                        </Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export function BlogManager({ blogs = [] }: { blogs?: BlogPost[] }) {
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [currentBlog, setCurrentBlog] = useState<Partial<BlogPost> | null>(null);
    const [localBlogs, setLocalBlogs] = useState(blogs);
    const { toast } = useToast();


    // Sort blogs by createdAt (descending)
    const sortedBlogs = [...localBlogs].sort((a, b) => new Date(b.createdAt as string).getTime() - new Date(a.createdAt as string).getTime());

    const handleCreateNew = () => {
        setCurrentBlog({
            title: '',
            description: '',
            contentPages: [{ subHeading: '', content: '' }],
        });
        setIsEditorOpen(true);
    };

    const handleEdit = (blog: BlogPost) => {
        setCurrentBlog(blog);
        setIsEditorOpen(true);
    };

    const handleDelete = async (id: string, title: string) => {
        if (window.confirm(`Are you sure you want to delete the blog post "${title}"? This action cannot be undone.`)) {
            try {
                const result = await deleteBlog(id);
                if (result.success) {
                    toast({ title: "Deleted", description: `Blog "${title}" deleted successfully.` });
                    // Optimistically update UI and close editor if open
                    setLocalBlogs(prev => prev.filter(b => b.id !== id));
                    if (currentBlog && currentBlog.id === id) {
                        setIsEditorOpen(false);
                        setCurrentBlog(null);
                    }
                } else {
                    toast({ title: "Error", description: result.message, variant: "destructive" });
                }
            } catch (error) {
                toast({ title: "Error", description: "Failed to delete blog.", variant: "destructive" });
            }
        }
    }

    const handleSaveBlog = async (blogToSave: Partial<BlogPost>) => {
        try {
            await saveBlog(blogToSave as any);
            toast({ title: "Success", description: `Blog post "${blogToSave.title}" has been saved.` });

            // Simple reload to refresh data
            window.location.reload();
        } catch (error) {
            console.error("Error saving blog post: ", error);
            toast({ title: "Error", description: "Failed to save blog post. Check server logs.", variant: "destructive" });
        }
    };

    return (
        <div className="container mx-auto py-12 px-4 max-w-5xl">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link href="/blogs">
                        <Button variant="outline" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold">Manage Blogs</h1>
                </div>
                <Button onClick={handleCreateNew} className="bg-orange-500 hover:bg-orange-600">
                    <PlusCircle className="mr-2 h-4 w-4" /> Create New Post
                </Button>
            </div>

            <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
                <ul className="divide-y divide-border">
                    {sortedBlogs.map(blog => (
                        <li key={blog.id} className="p-4 hover:bg-muted/50 transition-colors flex items-center justify-between group">
                            <div className="flex items-center gap-4">
                                <div className="ml-2">
                                    <h3 className="font-medium text-lg">{blog.title}</h3>
                                    <p className="text-sm text-neutral-400 mb-1">{blog.description}</p>
                                    <p className="text-xs text-muted-foreground flex gap-2">
                                        <span>{new Date(blog.createdAt as string).toLocaleDateString()}</span>
                                        <span>•</span>
                                        <span>{blog.contentPages.length} Pages</span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Link href={`/blogs/${blog.slug}`} target='_blank'>
                                    <Button variant="ghost" size="icon" title="View">
                                        <BookOpen className="h-4 w-4 text-blue-500" />
                                    </Button>
                                </Link>
                                <Button variant="ghost" size="icon" onClick={() => handleEdit(blog as BlogPost)} title="Edit">
                                    <Pencil className="h-4 w-4 text-orange-500" />
                                </Button>
                                <Button variant="ghost" size="icon" className="hover:bg-red-500/10 text-red-500 hover:text-red-600" title="Delete" onClick={() => handleDelete(blog.id, blog.title)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        </li>
                    ))}
                    {sortedBlogs.length === 0 && (
                        <div className="p-12 text-center text-muted-foreground">
                            <p className="mb-4">No blogs found.</p>
                            <Button onClick={handleCreateNew} variant="outline">Create your first blog</Button>
                        </div>
                    )}
                </ul>
            </div>

            {isEditorOpen && currentBlog && (
                <BlogEditor
                    initialBlog={currentBlog}
                    isOpen={isEditorOpen}
                    onClose={() => setIsEditorOpen(false)}
                    onSave={handleSaveBlog}
                    onDelete={handleDelete}
                />
            )}
        </div>
    );
}
