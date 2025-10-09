"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyGnuStyle = applyGnuStyle;
const vscode_1 = require("vscode");
/**
 * Applies GNU bracing style to the given editor content
 * In GNU style, opening and closing braces are on a new line with inward indentation
 */
function applyGnuStyle(editor) {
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
    const fullRange = new vscode_1.Range(new vscode_1.Position(0, 0), document.lineAt(document.lineCount - 1).range.end);
    return editor.edit(editBuilder => {
        editBuilder.replace(fullRange, formattedText);
    });
}
//# sourceMappingURL=gnu.js.map