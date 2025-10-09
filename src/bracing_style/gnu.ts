import { TextEditor, Range, Position, TextEdit } from 'vscode';

/**
 * Applies GNU bracing style to the given editor content
 * In GNU style, opening and closing braces are on a new line with inward indentation
 */
export function applyGnuStyle(editor: TextEditor): Thenable<boolean> {
    const document = editor.document;
    const text = document.getText();
    
    // For GNU style, braces are on a new line with inward indentation
    const formattedText = text
        // Handle opening braces on new line with proper indentation
        .replace(/(if\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(else\s+if\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(for\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(while\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(do)\s*{/g, '$1\n{')
        .replace(/(switch\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(try)\s*{/g, '$1\n{')
        .replace(/(catch\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(finally)\s*{/g, '$1\n{');
    
    const fullRange = new Range(
        new Position(0, 0),
        document.lineAt(document.lineCount - 1).range.end
    );
    
    return editor.edit(editBuilder => {
        editBuilder.replace(fullRange, formattedText);
    });
}