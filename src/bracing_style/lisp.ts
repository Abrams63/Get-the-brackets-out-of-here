import { TextEditor, Range, Position, TextEdit } from 'vscode';

/**
 * Applies Lisp bracing style to the given editor content
 * In Lisp style, entire blocks are on a single line
 */
export function applyLispStyle(editor: TextEditor): Thenable<boolean> {
    const document = editor.document;
    const text = document.getText();
    
    // For Lisp style, try to put entire blocks on single lines where possible
    const formattedText = text
        // Remove newlines within parentheses/braces to create single-line blocks
        .replace(/\(\s*\n\s*/g, '(')
        .replace(/{\s*\n\s*/g, '{ ')
        .replace(/\n\s*}/g, ' }')
        .replace(/\n\s*,\s*/g, ', ')
        // Normalize spaces
        .replace(/\s+/g, ' ');
    
    const fullRange = new Range(
        new Position(0, 0),
        document.lineAt(document.lineCount - 1).range.end
    );
    
    return editor.edit(editBuilder => {
        editBuilder.replace(fullRange, formattedText);
    });
}