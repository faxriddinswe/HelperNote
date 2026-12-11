"use client"

import type { Editor, JSONContent } from "@tiptap/core"
import { Image } from "@tiptap/extension-image"
import { TaskItem, TaskList } from "@tiptap/extension-list"
import { Table, TableCell, TableHeader, TableRow } from "@tiptap/extension-table"
import { Placeholder } from "@tiptap/extensions"
import { EditorContent, useEditor, useEditorState } from "@tiptap/react"
import { StarterKit } from "@tiptap/starter-kit"
import {
  AlertTriangle,
  Bold,
  Code2,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Lightbulb,
  Link2,
  List,
  ListChecks,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  Table2,
  Underline,
  Undo2,
  Unlink,
} from "lucide-react"
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Callout } from "./callout"
import { uploadImage } from "./upload-image"

export interface EditorChange {
  json: JSONContent
  html: string
}

interface RichTextEditorProps {
  /** Tiptap JSON or an HTML string. Read once on mount. */
  initialContent: JSONContent | string
  onChange: (change: EditorChange) => void
  placeholder?: string
  ariaLabel: string
  minHeight?: string
}

function ToolbarButton({
  label,
  onClick,
  active,
  disabled,
  children,
}: {
  label: string
  onClick: () => void
  active?: boolean
  disabled?: boolean
  children: ReactNode
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className={cn("size-8", active && "bg-accent text-primary-text")}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-pressed={active}
      title={label}
    >
      {children}
    </Button>
  )
}

function Divider() {
  return <span className="bg-border mx-1 h-5 w-px" aria-hidden />
}

function Toolbar({
  editor,
  onPickImage,
  uploading,
}: {
  editor: Editor
  onPickImage: () => void
  uploading: boolean
}) {
  const [linkOpen, setLinkOpen] = useState(false)
  const [linkUrl, setLinkUrl] = useState("")

  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      underline: e.isActive("underline"),
      h2: e.isActive("heading", { level: 2 }),
      h3: e.isActive("heading", { level: 3 }),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      task: e.isActive("taskList"),
      quote: e.isActive("blockquote"),
      code: e.isActive("codeBlock"),
      link: e.isActive("link"),
      table: e.isActive("table"),
      tip: e.isActive("callout", { kind: "tip" }),
      warning: e.isActive("callout", { kind: "warning" }),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  })

  function openLink() {
    setLinkUrl((editor.getAttributes("link").href as string | undefined) ?? "https://")
    setLinkOpen(true)
  }

  function applyLink() {
    const url = linkUrl.trim()
    if (!url || url === "https://") {
      editor.chain().focus().unsetLink().run()
    } else {
      editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run()
    }
    setLinkOpen(false)
  }

  const chain = () => editor.chain().focus()

  return (
    <div className="bg-card/95 sticky top-14 z-10 rounded-t-xl border-b backdrop-blur">
      <div
        role="toolbar"
        aria-label="Matn formati"
        className="flex flex-wrap items-center gap-0.5 p-1.5"
      >
        <ToolbarButton
          label="Bekor qilish"
          onClick={() => chain().undo().run()}
          disabled={!state.canUndo}
        >
          <Undo2 className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Qaytarish"
          onClick={() => chain().redo().run()}
          disabled={!state.canRedo}
        >
          <Redo2 className="size-4" />
        </ToolbarButton>
        <Divider />
        <ToolbarButton
          label="Sarlavha 2"
          active={state.h2}
          onClick={() => chain().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Sarlavha 3"
          active={state.h3}
          onClick={() => chain().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 className="size-4" />
        </ToolbarButton>
        <Divider />
        <ToolbarButton label="Qalin" active={state.bold} onClick={() => chain().toggleBold().run()}>
          <Bold className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Kursiv"
          active={state.italic}
          onClick={() => chain().toggleItalic().run()}
        >
          <Italic className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Tagiga chizilgan"
          active={state.underline}
          onClick={() => chain().toggleUnderline().run()}
        >
          <Underline className="size-4" />
        </ToolbarButton>
        <Divider />
        <ToolbarButton
          label="Nuqtali roʻyxat"
          active={state.bullet}
          onClick={() => chain().toggleBulletList().run()}
        >
          <List className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Raqamli roʻyxat"
          active={state.ordered}
          onClick={() => chain().toggleOrderedList().run()}
        >
          <ListOrdered className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Checklist"
          active={state.task}
          onClick={() => chain().toggleTaskList().run()}
        >
          <ListChecks className="size-4" />
        </ToolbarButton>
        <Divider />
        <ToolbarButton
          label="Sitata"
          active={state.quote}
          onClick={() => chain().toggleBlockquote().run()}
        >
          <Quote className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Kod bloki"
          active={state.code}
          onClick={() => chain().toggleCodeBlock().run()}
        >
          <Code2 className="size-4" />
        </ToolbarButton>
        <ToolbarButton label="Ajratuvchi chiziq" onClick={() => chain().setHorizontalRule().run()}>
          <Minus className="size-4" />
        </ToolbarButton>
        <Divider />
        <ToolbarButton label="Havola" active={state.link} onClick={openLink}>
          <Link2 className="size-4" />
        </ToolbarButton>
        {state.link && (
          <ToolbarButton label="Havolani olib tashlash" onClick={() => chain().unsetLink().run()}>
            <Unlink className="size-4" />
          </ToolbarButton>
        )}
        <ToolbarButton label="Rasm yuklash" onClick={onPickImage} disabled={uploading}>
          <ImagePlus className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label={state.table ? "Jadvalni oʻchirish" : "Jadval qoʻshish"}
          active={state.table}
          onClick={() =>
            state.table
              ? chain().deleteTable().run()
              : chain().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
          }
        >
          <Table2 className="size-4" />
        </ToolbarButton>
        <Divider />
        <ToolbarButton
          label="Maslahat bloki"
          active={state.tip}
          onClick={() => chain().toggleCallout("tip").run()}
        >
          <Lightbulb className="size-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Ogohlantirish bloki"
          active={state.warning}
          onClick={() => chain().toggleCallout("warning").run()}
        >
          <AlertTriangle className="size-4" />
        </ToolbarButton>
      </div>

      {linkOpen && (
        // A <div>, not a <form>: the editor lives inside the article <form>, and nested forms are invalid.
        <div className="flex gap-2 border-t p-2">
          <Input
            value={linkUrl}
            onChange={(event) => setLinkUrl(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                applyLink()
              }
            }}
            aria-label="Havola manzili"
            placeholder="https://..."
            autoFocus
          />
          <Button type="button" size="sm" onClick={applyLink}>
            Qoʻllash
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={() => setLinkOpen(false)}>
            Bekor
          </Button>
        </div>
      )}
    </div>
  )
}

export function RichTextEditor({
  initialContent,
  onChange,
  placeholder = "Yozishni boshlang...",
  ariaLabel,
  minHeight = "20rem",
}: RichTextEditorProps) {
  const fileInput = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  const insertImages = useCallback(async (editor: Editor, files: File[]) => {
    setUploading(true)
    try {
      for (const file of files) {
        const url = await uploadImage(file)
        editor
          .chain()
          .focus()
          .setImage({ src: url, alt: file.name.replace(/\.[^.]+$/, "") })
          .run()
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Rasmni yuklab boʻlmadi.")
    } finally {
      setUploading(false)
    }
  }, [])

  const editor = useEditor({
    immediatelyRender: false,
    content: initialContent,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: {
          openOnClick: false,
          autolink: true,
          HTMLAttributes: { rel: "noopener noreferrer nofollow", target: "_blank" },
        },
      }),
      Placeholder.configure({ placeholder }),
      Image.configure({ allowBase64: false }),
      TaskList,
      TaskItem.configure({ nested: true }),
      Table.configure({ resizable: false }),
      TableRow,
      TableHeader,
      TableCell,
      Callout,
    ],
    editorProps: {
      attributes: {
        class: "rich-content focus:outline-none px-4 py-3",
        style: `min-height:${minHeight}`,
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": ariaLabel,
      },
      handleDrop(view, event) {
        const files = Array.from(event.dataTransfer?.files ?? []).filter((f) =>
          f.type.startsWith("image/"),
        )
        if (files.length === 0 || !editorRef.current) return false
        event.preventDefault()
        void insertImages(editorRef.current, files)
        return true
      },
      handlePaste(view, event) {
        const files = Array.from(event.clipboardData?.files ?? []).filter((f) =>
          f.type.startsWith("image/"),
        )
        if (files.length === 0 || !editorRef.current) return false
        event.preventDefault()
        void insertImages(editorRef.current, files)
        return true
      },
    },
    onUpdate({ editor: e }) {
      onChange({ json: e.getJSON(), html: e.getHTML() })
    },
  })

  // The drop/paste handlers are created before `editor` exists, so they read it from a ref.
  const editorRef = useRef<Editor | null>(null)
  useEffect(() => {
    editorRef.current = editor
  }, [editor])

  return (
    <div className="bg-card shadow-soft focus-within:ring-ring/40 rounded-xl border focus-within:ring-2">
      {editor ? (
        <Toolbar
          editor={editor}
          onPickImage={() => fileInput.current?.click()}
          uploading={uploading}
        />
      ) : (
        <div className="bg-muted/40 h-11 rounded-t-xl border-b" aria-hidden />
      )}
      <EditorContent editor={editor} />
      {uploading && (
        <p role="status" className="text-muted-foreground border-t px-4 py-2 text-xs">
          Rasm yuklanmoqda...
        </p>
      )}
      <input
        ref={fileInput}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(event) => {
          const files = Array.from(event.target.files ?? [])
          event.target.value = ""
          if (files.length > 0 && editor) void insertImages(editor, files)
        }}
      />
    </div>
  )
}
