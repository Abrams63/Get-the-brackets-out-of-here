"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyKandRStyle = applyKandRStyle;
const vscode_1 = require("vscode");
/**
 * Applies K&R (Kernighan & Ritchie) bracing style to the given editor content
 * In K&R style, the opening brace is placed on the same line as the control statement
 */
function applyKandRStyle(editor) {
    const document = editor.document;
    const text = document.getText();
    // For K&R style, we ensure opening braces are on the same line as the control statement
    // This is the default style in many languages, so we may just need to format properly
    const formattedText = text
        // Ensure opening braces after control statements are on the same line
        .replace(/(if\s*\([^)]+\))\s*\n\s*{/g, '$1 {')
        .replace(/(else\s+if\s*\([^)]+\))\s*\n\s*{/g, '$1 {')
        .replace(/(for\s*\([^)]+\))\s*\n\s*{/g, '$1 {')
        .replace(/(while\s*\([^)]+\))\s*\n\s*{/g, '$1 {')
        .replace(/(do)\s*\n\s*{/g, '$1 {')
        .replace(/(switch\s*\([^)]+\))\s*\n\s*{/g, '$1 {')
        .replace(/(try)\s*\n\s*{/g, '$1 {')
        .replace(/(catch\s*\([^)]+\))\s*\n\s*{/g, '$1 {')
        .replace(/(finally)\s*\n\s*{/g, '$1 {');
    const fullRange = new vscode_1.Range(new vscode_1.Position(0, 0), document.lineAt(document.lineCount - 1).range.end);
    return editor.edit(editBuilder => {
        editBuilder.replace(fullRange, formattedText);
    });
}
//# sourceMappingURL=k&R.js.map