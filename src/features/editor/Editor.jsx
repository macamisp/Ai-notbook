import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { EditorToolbar } from './EditorToolbar'
import { useEditorStore } from '../../store/editorStore'
import { useEffect } from 'react'

export function Editor() {
    const setEditor = useEditorStore((state) => state.setEditor)

    const editor = useEditor({
        extensions: [
            StarterKit,
        ],
        content: '<p>Hello World! 🌎</p>',
        editorProps: {
            attributes: {
                class: 'prose prose-invert prose-lg max-w-none focus:outline-none min-h-[500px]',
            },
        },
        onCreate: ({ editor }) => {
            setEditor(editor)
        },
    })

    // Cleanup on unmount
    useEffect(() => {
        return () => setEditor(null)
    }, [setEditor])

    return (
        <div className="w-full">
            <EditorToolbar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    )
}
