
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { saveBlog } from '@/actions/blogActions';
import { type BlogPost } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, Pencil, Trash2, Loader2, Settings, X, ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import blogsData from '@/data/blogs.json';
import { ScrollArea } from './ui/scroll-area';

const sortedBlogs = [...blogsData].sort((a, b) => a.serialNumber - b.serialNumber);

export function BlogMaker() {
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [currentBlog, setCurrentBlog] = useState<Partial<BlogPost> | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleCreateNew = () => {
    const nextSerialNumber = sortedBlogs.length > 0 ? Math.max(...sortedBlogs.map(b => b.serialNumber)) + 1 : 1;
    setCurrentBlog({
      title: '',
      serialNumber: nextSerialNumber,
      contentPages: [''],
    });
    setIsEditorOpen(true);
    setIsDashboardOpen(false);
  };

  const handleEdit = (blog: BlogPost) => {
    setCurrentBlog(blog);
    setIsEditorOpen(true);
    setIsDashboardOpen(false);
  };

  const handleBackToDashboard = () => {
    setIsEditorOpen(false);
    setIsDashboardOpen(true);
    setCurrentBlog(null);
  }

  const handlePublish = async () => {
    if (!currentBlog || !currentBlog.title) {
        toast({ title: "Error", description: "Title is required.", variant: "destructive" });
        return;
    }
    setIsSaving(true);
    
    try {
        await saveBlog(currentBlog);
        toast({ title: "Success", description: `Blog post "${currentBlog.title}" has been saved.` });
        // After saving, reload the page to see the new content from the updated JSON file.
        window.location.reload();
    } catch (error) {
        console.error("Error saving blog post: ", error);
        toast({ title: "Error", description: "Failed to save blog post. Check server logs.", variant: "destructive" });
        setIsSaving(false);
    }
  };
  
  const BlogEditor = () => {
    const [title, setTitle] = useState(currentBlog?.title || '');
    const [serialNumber, setSerialNumber] = useState(currentBlog?.serialNumber || 0);
    const [contentPages, setContentPages] = useState<string[]>(currentBlog?.contentPages && currentBlog.contentPages.length > 0 ? currentBlog.contentPages : ['']);
    const [activeTab, setActiveTab] = useState('page-0');

    const handlePageContentChange = (index: number, content: string) => {
        const newPages = [...contentPages];
        newPages[index] = content;
        setContentPages(newPages);
    };
    
    const handleAddNewPage = () => {
        if (contentPages.length >= 15) {
            toast({ title: "Page Limit Reached", description: "You can have a maximum of 15 pages.", variant: "destructive" });
            return;
        }
        setContentPages([...contentPages, '']);
        setActiveTab(`page-${contentPages.length}`);
    };

    const handleRemovePage = (index: number) => {
        if (contentPages.length <= 1) {
            toast({ title: "Cannot Remove", description: "A blog must have at least one page.", variant: "destructive"});
            return;
        }
        const newPages = contentPages.filter((_, i) => i !== index);
        setContentPages(newPages);
        if (parseInt(activeTab.split('-')[1]) >= newPages.length) {
            setActiveTab(`page-${newPages.length - 1}`);
        }
    };

    useEffect(() => {
        setCurrentBlog(prev => ({
            ...prev,
            title,
            serialNumber,
            contentPages,
        }));
    }, [title, serialNumber, contentPages]);

    if (!currentBlog) return null;

    return (
        <Dialog open={isEditorOpen} onOpenChange={setIsEditorOpen}>
            <DialogContent className="max-w-6xl h-[95vh] w-[95vw] bg-card/90 dark:bg-neutral-900/90 backdrop-blur-xl border-border text-foreground flex flex-col p-0">
                <DialogHeader className="flex flex-row items-center justify-between p-4 border-b border-border">
                    <DialogTitle className="text-primary">{currentBlog.id ? 'Edit Blog Post' : 'Create New Blog Post'}</DialogTitle>
                     <DialogClose asChild>
                        <Button variant="ghost" size="icon" onClick={handleBackToDashboard}>
                            <X className="h-4 w-4" />
                        </Button>
                    </DialogClose>
                </DialogHeader>
                
                <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Input 
                        placeholder="Blog Title" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="md:col-span-2 bg-background border-border"
                    />
                    <Input 
                        type="number"
                        placeholder="Serial Number (for ordering)" 
                        value={serialNumber}
                        onChange={(e) => setSerialNumber(parseInt(e.target.value) || 0)}
                        className="bg-background border-border"
                    />
                </div>
                
                <div className="flex-grow flex flex-col min-h-0 p-4 pt-0">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-grow flex flex-col">
                        <div className="flex items-center justify-between mb-2">
                             <ScrollArea className="whitespace-nowrap">
                                <TabsList className="bg-muted">
                                    {contentPages.map((_, index) => (
                                        <TabsTrigger key={index} value={`page-${index}`} className="data-[state=active]:bg-primary data-[state=active]:text-white">
                                            Page {index + 1}
                                        </TabsTrigger>
                                    ))}
                                </TabsList>
                                <ScrollBar orientation="horizontal" />
                             </ScrollArea>
                            <Button variant="ghost" size="icon" onClick={handleAddNewPage} className="ml-2">
                                <PlusCircle className="text-primary" />
                            </Button>
                        </div>
                        {contentPages.map((page, index) => (
                            <TabsContent key={index} value={`page-${index}`} className="flex-grow mt-0">
                                <Textarea 
                                    placeholder={`Start writing content for page ${index + 1}...`}
                                    value={page}
                                    onChange={(e) => handlePageContentChange(index, e.target.value)}
                                    className="w-full h-full resize-none bg-background border-border"
                                />
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>

                <DialogFooter className="p-4 border-t border-border flex-row justify-between w-full">
                     <Button variant="destructive" onClick={() => handleRemovePage(parseInt(activeTab.split('-')[1]))}>
                        <Trash2 className="mr-2 h-4 w-4" /> Delete Page
                    </Button>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handleBackToDashboard}>Cancel</Button>
                        <Button onClick={handlePublish} disabled={isSaving} className="bg-primary hover:bg-accent">
                            {isSaving ? <Loader2 className="animate-spin" /> : 'Publish Changes'}
                        </Button>
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
  };


  return (
    <>
        <Button onClick={() => setIsDashboardOpen(true)} className="fixed top-24 right-6 z-20 bg-foreground text-background hover:bg-foreground/80 shadow-lg">
            <Settings className="mr-2 h-4 w-4" /> Manage Blogs
        </Button>

        <Dialog open={isDashboardOpen} onOpenChange={setIsDashboardOpen}>
            <DialogContent className="max-w-2xl bg-card/90 dark:bg-neutral-900/90 backdrop-blur-xl border-border text-foreground">
                <DialogHeader>
                    <DialogTitle className="text-primary">Blog Management</DialogTitle>
                </DialogHeader>
                <ScrollArea className="max-h-[70vh] -mx-6 px-6">
                    <ul className="space-y-2 py-4">
                        {sortedBlogs.map(blog => (
                            <li key={blog.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                                <div>
                                    <span className="font-bold text-muted-foreground">{blog.serialNumber}.</span>
                                    <span className="ml-2 ">{blog.title}</span>
                                </div>
                                <div className='flex gap-2'>
                                    <Link href={`/blogs/${blog.slug}`} target='_blank'>
                                        <Button variant="ghost" size="icon" >
                                            <BookOpen className="h-4 w-4 text-blue-500" />
                                        </Button>
                                    </Link>
                                    <Button variant="ghost" size="icon" onClick={() => handleEdit(blog as BlogPost)}>
                                        <Pencil className="h-4 w-4 text-primary" />
                                    </Button>
                                </div>
                            </li>
                        ))}
                         {sortedBlogs.length === 0 && <p className="text-center text-muted-foreground py-8">No blogs yet. Create one!</p>}
                    </ul>
                </ScrollArea>
                <DialogFooter className="mt-4">
                    <Button onClick={handleCreateNew} className="w-full bg-primary hover:bg-accent">
                        <PlusCircle className="mr-2 h-4 w-4" /> Create New Blog Post
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        {isEditorOpen && <BlogEditor />}
    </>
  );
}
