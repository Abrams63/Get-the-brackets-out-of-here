"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyHaskellStyle = applyHaskellStyle;
const vscode_1 = require("vscode");
/**
 * Applies Haskell bracing style to the given editor content
 * In Haskell style, similar to functional languages, with semicolons on separate lines
 */
function applyHaskellStyle(editor) {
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
    const fullRange = new vscode_1.Range(new vscode_1.Position(0, 0), document.lineAt(document.lineCount - 1).range.end);
    return editor.edit(editBuilder => {
        editBuilder.replace(fullRange, formattedText);
    });
}
//# sourceMappingURL=haskell.js.map