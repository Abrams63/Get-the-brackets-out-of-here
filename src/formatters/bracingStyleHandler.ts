import * as vscode from 'vscode';
import { CodingStyle } from '../selectStyle';
import { applyKandRStyle } from './k&R';
import { applyAllmanStyle } from './allman';
import { applyHorstmannStyle } from './horstmann';
import { applyGnuStyle } from './gnu';
import { applyHaskellStyle } from './haskell';
import { applyLispStyle } from './lisp';

export async function applyStyle(selectedStyle: CodingStyle) {
    const editor = vscode.window.activeTextEditor;
    
    if (!editor) {
        vscode.window.showErrorMessage('No active editor found');
        return;
    }
    
    try {
        switch (selectedStyle) {
            case CodingStyle.KnR:
                await applyKandRStyle(editor);
                break;
            case CodingStyle.Allman:
                await applyAllmanStyle(editor);
                break;
            case CodingStyle.Horstmann:
                await applyHorstmannStyle(editor);
                break;
            case CodingStyle.GNU:
                await applyGnuStyle(editor);
                break;
            case CodingStyle.Haskell:
                await applyHaskellStyle(editor);
                break;
            case CodingStyle.Lisp:
                await applyLispStyle(editor);
                break;
            default:
                vscode.window.showErrorMessage(`Unknown coding style: ${selectedStyle}`);
                return;
        }
        
        vscode.window.showInformationMessage(`Applied ${selectedStyle} style to the document`);
    } catch (error) {
        vscode.window.showErrorMessage(`Error applying style: ${error}`);
    }
}