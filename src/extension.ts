import * as vscode from 'vscode';
import { selectCodingStyle, CodingStyle } from './selectStyle';
import { applyStyle } from './formatters/bracingStyleHandler';

export function activate(context: vscode.ExtensionContext) {

    let disposable = vscode.commands.registerCommand('get-the-brackets-out-of-here.selectStyle', async () => {
        
        const selectedStyle = await selectCodingStyle();

        if (selectedStyle) {
            vscode.window.showInformationMessage(`Успешно! Вы выбрали стиль: ${selectedStyle}`);
            
            await applyStyle(selectedStyle);
        } else {
            vscode.window.showInformationMessage('Выбор стиля отменен.');
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}