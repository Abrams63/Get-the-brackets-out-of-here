import * as vscode from 'vscode';
import { selectCodingStyle, CodingStyle } from './selectStyle';
import { applyKandRStyle } from './bracing_style/k&R';
import { applyAllmanStyle } from './bracing_style/allman';
import { applyHorstmannStyle } from './bracing_style/horstmann';
import { applyGnuStyle } from './bracing_style/gnu';
import { applyHaskellStyle } from './bracing_style/haskell';
import { applyLispStyle } from './bracing_style/lisp';

export function activate(context: vscode.ExtensionContext) {

    let disposable = vscode.commands.registerCommand('get-the-brackets-out-of-here.selectStyle', async () => {
        
        const selectedStyle = await selectCodingStyle();

        if (selectedStyle) {
            vscode.window.showInformationMessage(`Успешно! Вы выбрали стиль: ${selectedStyle}`);
            
            // Apply the selected style to the current document
            await applyStyle(selectedStyle);
        } else {
            vscode.window.showInformationMessage('Выбор стиля отменен.');
        }
    });

    context.subscriptions.push(disposable);
}

async function applyStyle(selectedStyle: CodingStyle) {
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

// This method is called when your extension is deactivated
export function deactivate() {}
