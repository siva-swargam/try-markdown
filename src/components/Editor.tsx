import React from 'react';

interface EditorProps {
    value: string;
    onChange: (value: string) => void;
}

const Editor: React.FC<EditorProps> = ({ value, onChange }) => {
    return (
        <div className="editor-container">
            <div className="pane-header">
                <h3>Editor</h3>
                <div className="pane-badge">Markdown</div>
            </div>
            <textarea
                className="editor-textarea"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Type your markdown here..."
                spellCheck="false"
            />
        </div>
    );
};

export default Editor;
