import { EditorClient } from './_components/editor-client';

export default function EditorPage() {
  return (
    // The parent <main> has flex-1, so we need to ensure this container can grow.
    <div className="flex h-full flex-col">
        <EditorClient />
    </div>
  );
}
