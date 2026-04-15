import { useEffect, useRef } from 'react'
import Quill from 'quill'                      
import QuillCursors from 'quill-cursors'        
import * as Y from 'yjs'                          
import { QuillBinding } from 'y-quill'           
import { WebsocketProvider } from 'y-websocket'  


function App() {
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  useEffect(() => {
    Quill.register("modules/cursors", QuillCursors);

    if (editorRef.current && !quillRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        modules: {
          cursors: true,
          toolbar: [
            [{ header: [1, 2, false] }],
            ['bold', 'italic', 'underline'],
            ['image', 'code-block']
          ],
          history: {
            userOnly: true
          }
        },
        placeholder: 'Start collaborating...',
        theme: 'snow'
      });

      const ydoc = new Y.Doc();
      const provider = new WebsocketProvider(
        'wss://demos.yjs.dev', 'quill-demo', ydoc
      );
      const userColors = [
        '#FF5733', // Red-Orange
        '#33FF57', // Green
        '#3357FF', // Blue
        '#F333FF', // Magenta
        '#33FFF5', // Cyan
        '#FFD700', // Gold
        '#FF69B4', // Hot Pink
        '#8A2BE2', // Blue Violet
        '#00CED1', // Dark Turquoise
        '#FF7F50', // Coral
        '#7FFF00', // Chartreuse
        '#DC143C', // Crimson
        '#00BFFF', // Deep Sky Blue
        '#FF8C00', // Dark Orange
        '#ADFF2F', // Green Yellow
        '#FF1493', // Deep Pink
        '#20B2AA', // Light Sea Green
        '#1E90FF', // Dodger Blue
        '#32CD32'  // Lime Green
      ];
      const userId = Math.floor(Math.random() * 10000); // Or use a real user ID
      const color = userColors[userId % userColors.length];

      provider.awareness.setLocalStateField('user', {
        name: `User ${userId}`,
        color: color
      });
      const ytext = ydoc.getText('quill');
      new QuillBinding(ytext, quillRef.current, provider.awareness);
    }
  }, []);

  return (
    <div ref={editorRef} style={{ height: '100vh' }} />
  );
}

export default App
