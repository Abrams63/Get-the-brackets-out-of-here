"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.CodingStyle = void 0;
exports.selectCodingStyle = selectCodingStyle;
const vscode = __importStar(require("vscode"));
// Define an enumeration (Enum) for reliable representation of coding styles
var CodingStyle;
(function (CodingStyle) {
    CodingStyle["KnR"] = "K&R (Kernighan & Ritchie style)";
    CodingStyle["Allman"] = "Allman style";
    CodingStyle["Horstmann"] = "Horstmann style";
    CodingStyle["GNU"] = "GNU style";
    CodingStyle["Haskell"] = "Haskell style";
    CodingStyle["Lisp"] = "Lisp style";
})(CodingStyle || (exports.CodingStyle = CodingStyle = {}));
/**
 * @returns
 */
async function selectCodingStyle() {
    const styleOptions = [
        { label: CodingStyle.KnR, description: '{ brace on the same line as the while statement.' },
        { label: CodingStyle.Allman, description: '{ brace always on a new line, aligned.' },
        { label: CodingStyle.Horstmann, description: 'Opening { brace on a new line with indentation.' },
        { label: CodingStyle.GNU, description: '{ } braces on a new line with inward indentation.' },
        { label: CodingStyle.Haskell, description: 'Similar to functional languages, with ; on separate lines.' },
        { label: CodingStyle.Lisp, description: 'Entire block on a single line.' },
    ];
    const selection = await vscode.window.showQuickPick(styleOptions, {
        placeHolder: 'Select a coding style',
        title: 'Brace Style Selection'
    });
    if (selection) {
        return selection.label;
    }
    return undefined;
}
//# sourceMappingURL=selectStyle.js.map