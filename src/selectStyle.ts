import * as vscode from 'vscode';

// Define an enumeration (Enum) for reliable representation of coding styles
export enum CodingStyle {
    KnR = 'K&R (Kernighan & Ritchie style)',
    Allman = 'Allman style',
    Horstmann = 'Horstmann style',
    GNU = 'GNU style',
    Haskell = 'Haskell style',
    Lisp = 'Lisp style',
}

/**
 * @returns
 */
export async function selectCodingStyle(): Promise<CodingStyle | undefined> {
    const styleOptions: vscode.QuickPickItem[] = [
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
        return selection.label as CodingStyle;
    }

    return undefined;
}