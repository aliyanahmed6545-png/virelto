"use client";

import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Heading2, Heading3, Italic, Link2, List, ListOrdered, Quote, Redo2, Undo2, type LucideIcon } from "lucide-react";
import { createElement, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Fields";
import { cn } from "@/lib/cn";
import { ActionButton } from "./ActionButton";

interface RichTextFieldProps {
  id: string;
  label: string;
  /** HTML. The server cleans it when the article is saved. */
  value: string;
  onChange: (html: string) => void;
}

const isAddress = (href: string) => /^(https?:\/\/\S+\.\S+|mailto:\S+@\S+|tel:\+?\d+|\/[^/\s]\S*|\/)$/.test(href);

/** A small text editor: headings, bold, italic, lists, quotes and links. */
export default function RichTextField({ id, label, value, onChange }: RichTextFieldProps) {
  // The address in the link box, or null while the box is closed.
  const [link, setLink] = useState<string | null>(null);
  const [linkError, setLinkError] = useState("");
  const editor = useEditor({
    immediatelyRender: false,
    content: value,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        horizontalRule: false,
        strike: false,
        link: { openOnClick: false, protocols: ["http", "https", "mailto", "tel"] },
      }),
    ],
    editorProps: {
      attributes: {
        id, role: "textbox", "aria-multiline": "true", "aria-label": label, "aria-describedby": `${id}-error`,
        class: "article min-h-[340px] px-4 py-3.5 outline-none",
      },
    },
    onUpdate: ({ editor: now }) => onChange(now.isEmpty ? "" : now.getHTML()),
  });
  const state = useEditorState({
    editor,
    selector: ({ editor: now }) => ({
      h2: now?.isActive("heading", { level: 2 }) ?? false,
      h3: now?.isActive("heading", { level: 3 }) ?? false,
      bold: now?.isActive("bold") ?? false,
      italic: now?.isActive("italic") ?? false,
      bullets: now?.isActive("bulletList") ?? false,
      numbers: now?.isActive("orderedList") ?? false,
      quote: now?.isActive("blockquote") ?? false,
      link: now?.isActive("link") ?? false,
      undo: now?.can().undo() ?? false,
      redo: now?.can().redo() ?? false,
    }),
  });

  const run = () => editor?.chain().focus();
  const tools: { name: string; icon: LucideIcon; active?: boolean; off?: boolean; use: () => void }[] = [
    { name: "Heading", icon: Heading2, active: state?.h2, use: () => run()?.toggleHeading({ level: 2 }).run() },
    { name: "Small heading", icon: Heading3, active: state?.h3, use: () => run()?.toggleHeading({ level: 3 }).run() },
    { name: "Bold", icon: Bold, active: state?.bold, use: () => run()?.toggleBold().run() },
    { name: "Italic", icon: Italic, active: state?.italic, use: () => run()?.toggleItalic().run() },
    { name: "List with dots", icon: List, active: state?.bullets, use: () => run()?.toggleBulletList().run() },
    { name: "List with numbers", icon: ListOrdered, active: state?.numbers, use: () => run()?.toggleOrderedList().run() },
    { name: "Quote", icon: Quote, active: state?.quote, use: () => run()?.toggleBlockquote().run() },
    {
      name: "Link", icon: Link2, active: state?.link,
      use: () => setLink(link === null ? String(editor?.getAttributes("link").href ?? "") : null),
    },
    { name: "Undo", icon: Undo2, off: !state?.undo, use: () => run()?.undo().run() },
    { name: "Redo", icon: Redo2, off: !state?.redo, use: () => run()?.redo().run() },
  ];

  const closeLink = () => {
    setLink(null);
    setLinkError("");
  };

  const saveLink = () => {
    const href = (link ?? "").trim();
    if (!isAddress(href)) return setLinkError("Write the full address, for example https://example.com or /contact.");
    const chain = run()?.extendMarkRange("link");
    // Without selected text, the address itself becomes the text of the link.
    if (editor?.state.selection.empty && !state?.link) chain?.insertContent({ type: "text", text: href, marks: [{ type: "link", attrs: { href } }] }).run();
    else chain?.setLink({ href }).run();
    closeLink();
  };

  return (
    <div className="overflow-clip rounded-[11px] border-2 border-field bg-white focus-within:border-blue">
      <div role="group" aria-label="Text formatting" className="sticky top-16 z-10 border-b border-line bg-pale p-1">
        <div className="flex flex-wrap gap-0.5">
          {tools.map(({ name, icon, active, off, use }) => (
            <button
              key={name}
              type="button"
              aria-label={name}
              title={name}
              aria-pressed={active}
              disabled={off || !editor}
              onClick={use}
              className={cn("grid size-11 place-items-center rounded-[10px] disabled:opacity-40", active ? "bg-deep text-white" : "hover:bg-sky")}
            >
              {createElement(icon, { "aria-hidden": true, className: "size-5" })}
            </button>
          ))}
        </div>
        {link !== null && (
          <div className="flex flex-wrap items-center gap-2 p-1.5">
            <Input
              autoFocus
              aria-label="Address of the link"
              aria-describedby={`${id}-link-error`}
              placeholder="https://"
              className="min-w-0 flex-[1_1_220px]"
              value={link}
              onChange={(event) => setLink(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") closeLink();
                if (event.key !== "Enter") return;
                event.preventDefault();
                saveLink();
              }}
            />
            <Button variant="blue" onClick={saveLink}>Add link</Button>
            {state?.link && (
              <ActionButton danger onClick={() => { run()?.extendMarkRange("link").unsetLink().run(); closeLink(); }}>
                Remove link
              </ActionButton>
            )}
            <p id={`${id}-link-error`} role="alert" className="basis-full text-sm text-bad empty:hidden">{linkError}</p>
          </div>
        )}
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
