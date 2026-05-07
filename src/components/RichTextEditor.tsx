
"use client";

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import { Bold, Italic, List, ListOrdered, Minus } from 'lucide-react';
import { Button } from './ui/button';

interface RichTextEditorProps {
    content: string;
    onChange: (content: string) => void;
}

const RichTextEditor = ({ content, onChange }: RichTextEditorProps) => {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Underline,
        ],
        content: content,
        editorProps: {
            attributes: {
                class: 'min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 prose prose-sm dark:prose-invert max-w-none',
            },
        },
        immediatelyRender: false,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
    });

    if (!editor) {
        return null;
    }

    return (
        <div className="flex flex-col gap-2 p-1 border rounded-md">
            <div className="flex gap-1 border-b pb-2 mb-2 sticky top-0 bg-background z-10 hidden">
                {/* Hidden toolbar for now because I wanted to focus on the structure first, but let's uncomment and use it. */}
            </div>
            <div className="flex items-center gap-1 border-b pb-2 mb-2">
                <Button
                    variant={editor.isActive('bold') ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => editor.chain().focus().toggleBold().run()}
                    type="button"
                    className="text-white"
                >
                    <Bold className="h-4 w-4" />
                </Button>
                <Button
                    variant={editor.isActive('italic') ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => editor.chain().focus().toggleItalic().run()}
                    type="button"
                    className="text-white"
                >
                    <Italic className="h-4 w-4" />
                </Button>
                <Button
                    variant={editor.isActive('underline') ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                    type="button"
                    className="text-white"
                >
                    <span className="underline font-bold">U</span>
                </Button>
                <div className="h-4 w-[1px] bg-border mx-1" />
                <Button
                    variant={editor.isActive('bulletList') ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                    type="button"
                    className="text-white"
                >
                    <List className="h-4 w-4" />
                </Button>
                <Button
                    variant={editor.isActive('orderedList') ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                    type="button"
                    className="text-white"
                >
                    <ListOrdered className="h-4 w-4" />
                </Button>
                <div className="h-4 w-[1px] bg-border mx-1" />
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => editor.chain().focus().setHorizontalRule().run()}
                    type="button"
                    className="text-white"
                >
                    <Minus className="h-4 w-4" />
                </Button>
            </div>
            <EditorContent editor={editor} className="min-h-[150px]" />
            <style jsx global>{`
                .ProseMirror {
                    outline: none;
                }
                .ProseMirror ul {
                    list-style-type: disc;
                    padding-left: 1.5em;
                }
                .ProseMirror ol {
                    list-style-type: decimal;
                    padding-left: 1.5em;
                }
                .ProseMirror p {
                    margin-bottom: 0.5em;
                }
            `}</style>
        </div>
    );
};

export default RichTextEditor;
