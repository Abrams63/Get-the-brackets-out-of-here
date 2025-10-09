"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyAllmanStyle = applyAllmanStyle;
const vscode_1 = require("vscode");
/**
 * Applies Allman bracing style to the given editor content
 * In Allman style, the opening brace is placed on a new line and aligned with the control statement
 */
function applyAllmanStyle(editor) {
    const document = editor.document;
    const text = document.getText();
    // For Allman style, ensure opening braces are on a new line aligned with the control statement
    const formattedText = text
        // Place opening brace on a new line aligned with the control statement
        .replace(/(if\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(else\s+if\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(for\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(while\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(do)\s*{/g, '$1\n{')
        .replace(/(switch\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(try)\s*{/g, '$1\n{')
        .replace(/(catch\s*\([^)]+\))\s*{/g, '$1\n{')
        .replace(/(finally)\s*{/g, '$1\n{');
    const fullRange = new vscode_1.Range(new vscode_1.Position(0, 0), document.lineAt(document.lineCount - 1).range.end);
    return editor.edit(editBuilder => {
        editBuilder.replace(fullRange, formattedText);
    });
}
//# sourceMappingURL=allman.js.map