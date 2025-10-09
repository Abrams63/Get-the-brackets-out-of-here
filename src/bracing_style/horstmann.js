"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyHorstmannStyle = applyHorstmannStyle;
const vscode_1 = require("vscode");
/**
 * Applies Horstmann bracing style to the given editor content
 * In Horstmann style, the opening brace is on a new line but with indentation
 */
function applyHorstmannStyle(editor) {
    const document = editor.document;
    const text = document.getText();
    // For Horstmann style, opening brace is on a new line with indentation
    const formattedText = text
        // Place opening brace on a new line with indentation
        .replace(/(if\s*\([^)]+\))\s*{/g, '$1\n    {')
        .replace(/(else\s+if\s*\([^)]+\))\s*{/g, '$1\n    {')
        .replace(/(for\s*\([^)]+\))\s*{/g, '$1\n    {')
        .replace(/(while\s*\([^)]+\))\s*{/g, '$1\n    {')
        .replace(/(do)\s*{/g, '$1\n    {')
        .replace(/(switch\s*\([^)]+\))\s*{/g, '$1\n    {')
        .replace(/(try)\s*{/g, '$1\n    {')
        .replace(/(catch\s*\([^)]+\))\s*{/g, '$1\n    {')
        .replace(/(finally)\s*{/g, '$1\n    {');
    const fullRange = new vscode_1.Range(new vscode_1.Position(0, 0), document.lineAt(document.lineCount - 1).range.end);
    return editor.edit(editBuilder => {
        editBuilder.replace(fullRange, formattedText);
    });
}
//# sourceMappingURL=horstmann.js.map