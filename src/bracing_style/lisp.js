"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyLispStyle = applyLispStyle;
const vscode_1 = require("vscode");
/**
 * Applies Lisp bracing style to the given editor content
 * In Lisp style, entire blocks are on a single line
 */
function applyLispStyle(editor) {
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
    const fullRange = new vscode_1.Range(new vscode_1.Position(0, 0), document.lineAt(document.lineCount - 1).range.end);
    return editor.edit(editBuilder => {
        editBuilder.replace(fullRange, formattedText);
    });
}
//# sourceMappingURL=lisp.js.map