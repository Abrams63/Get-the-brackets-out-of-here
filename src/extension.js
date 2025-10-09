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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const selectStyle_1 = require("./selectStyle"); // Убедитесь, что путь правильный
const k_R_1 = require("./bracing_style/k&R");
const allman_1 = require("./bracing_style/allman");
const horstmann_1 = require("./bracing_style/horstmann");
const gnu_1 = require("./bracing_style/gnu");
const haskell_1 = require("./bracing_style/haskell");
const lisp_1 = require("./bracing_style/lisp");
function activate(context) {
    let disposable = vscode.commands.registerCommand('get-the-brackets-out-of-here.selectStyle', async () => {
        const selectedStyle = await (0, selectStyle_1.selectCodingStyle)();
        if (selectedStyle) {
            vscode.window.showInformationMessage(`Успешно! Вы выбрали стиль: ${selectedStyle}`);
            // Apply the selected style to the current document
            await applyStyle(selectedStyle);
        }
        else {
            vscode.window.showInformationMessage('Выбор стиля отменен.');
        }
    });
    context.subscriptions.push(disposable);
}
// Apply the selected coding style to the current document
async function applyStyle(selectedStyle) {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
        vscode.window.showErrorMessage('No active editor found');
        return;
    }
    try {
        switch (selectedStyle) {
            case selectStyle_1.CodingStyle.KnR:
                await (0, k_R_1.applyKandRStyle)(editor);
                break;
            case selectStyle_1.CodingStyle.Allman:
                await (0, allman_1.applyAllmanStyle)(editor);
                break;
            case selectStyle_1.CodingStyle.Horstmann:
                await (0, horstmann_1.applyHorstmannStyle)(editor);
                break;
            case selectStyle_1.CodingStyle.GNU:
                await (0, gnu_1.applyGnuStyle)(editor);
                break;
            case selectStyle_1.CodingStyle.Haskell:
                await (0, haskell_1.applyHaskellStyle)(editor);
                break;
            case selectStyle_1.CodingStyle.Lisp:
                await (0, lisp_1.applyLispStyle)(editor);
                break;
            default:
                vscode.window.showErrorMessage(`Unknown coding style: ${selectedStyle}`);
                return;
        }
        vscode.window.showInformationMessage(`Applied ${selectedStyle} style to the document`);
    }
    catch (error) {
        vscode.window.showErrorMessage(`Error applying style: ${error}`);
    }
}
// This method is called when your extension is deactivated
function deactivate() { }
//# sourceMappingURL=extension.js.map