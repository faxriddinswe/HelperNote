import { mergeAttributes, Node } from "@tiptap/core"

export type CalloutKind = "tip" | "warning"

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    callout: {
      toggleCallout: (kind: CalloutKind) => ReturnType
    }
  }
}

/** Highlighted block: `<div data-callout="tip|warning">…</div>`. */
export const Callout = Node.create({
  name: "callout",
  group: "block",
  content: "block+",
  defining: true,

  addAttributes() {
    return {
      kind: {
        default: "tip",
        parseHTML: (element) =>
          element.getAttribute("data-callout") === "warning" ? "warning" : "tip",
        renderHTML: (attributes) => ({ "data-callout": attributes.kind }),
      },
    }
  },

  parseHTML() {
    return [{ tag: "div[data-callout]" }]
  },

  renderHTML({ HTMLAttributes }) {
    return ["div", mergeAttributes(HTMLAttributes), 0]
  },

  addCommands() {
    return {
      toggleCallout:
        (kind) =>
        ({ commands, editor }) => {
          if (editor.isActive("callout", { kind })) return commands.lift(this.name)
          if (editor.isActive("callout")) return commands.updateAttributes(this.name, { kind })
          return commands.wrapIn(this.name, { kind })
        },
    }
  },
})
