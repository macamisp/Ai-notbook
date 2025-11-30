import { create } from 'zustand'

export const useEditorStore = create((set) => ({
    editor: null,
    setEditor: (editor) => set({ editor }),
    insertText: (text) => {
        set((state) => {
            if (state.editor) {
                state.editor.chain().focus().insertContent(text).run()
            }
            return {}
        })
    },
}))
