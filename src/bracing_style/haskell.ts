import { TextEditor, Range, Position, TextEdit } from 'vscode';

/**
 * Applies Haskell bracing style to the given editor content
 * In Haskell style, similar to functional languages, with semicolons on separate lines
 */
export function applyHaskellStyle(editor: TextEditor): Thenable<boolean> {
    const document = editor.document;
    const text = document.getText();
    
    // For Haskell style, we format with semicolons and braces appropriately
    const formattedText = text
        // Ensure semicolons are properly placed
        .replace(/\s*;\s*\n\s*}/g, ';\n}')
        // Handle function definitions and other constructs
        .replace(/(let|where|in)\s+/g, '$1 ')
        .replace(/\s+/g, ' ') // Normalize whitespace
        .replace(/{\s+/g, '{ ') // Space after opening brace
        .replace(/\s+}/g, ' }'); // Space before closing brace
    
    const fullRange = new Range(
        new Position(0, 0),
        document.lineAt(document.lineCount - 1).range.end
    );
    
    return editor.edit(editBuilder => {
        editBuilder.replace(fullRange, formattedText);
    });
}