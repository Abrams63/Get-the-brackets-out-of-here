import { TextEditor, Range, Position, TextEdit } from 'vscode';
import { normalizeCode } from './base';

export function applyHaskellStyle(editor: TextEditor): Thenable<boolean> {
    const document = editor.document;
    let text = document.getText();

    text = normalizeCode(text);

    const placeholders: { [key: string]: string } = {};
    let placeholderIndex = 0;

    text = text.replace(/(["'`])(?:(?!\1)[^\\]|\\.)*\1|\/\/.*?$|\/\*[\s\S]*?\*\//gm, match => {
        const placeholder = `__PLACEHOLDER_${placeholderIndex++}__`;
        placeholders[placeholder] = match;
        return placeholder;
    });

    text = text.replace(/\s*;\s*\n\s*}/g, ';\n}');
    text = text.replace(/(let|where|in)\s+/g, '$1 ');
    text = text.replace(/\s+/g, ' ');
    text = text.replace(/{\s+/g, '{ ');
    text = text.replace(/\s+}/g, ' }');

    text = text.replace(/__PLACEHOLDER_(\d+)__/g, (match, index) => {
        return placeholders[match] || match;
    });

    text = text.replace(/\n{3,}/g, '\n\n');

    const fullRange = new Range(
        new Position(0, 0),
        document.lineAt(document.lineCount - 1).range.end
    );
    
    return editor.edit(editBuilder => {
        editBuilder.replace(fullRange, text);
    });
}