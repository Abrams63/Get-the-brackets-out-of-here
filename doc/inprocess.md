# Features in Development

## 1. Updated Generator
The updated generator will include enhanced algorithms for detecting brace styles with support for more programming languages and more accurate identification of various code formatting styles.

## 2. Hotkeys
Adding support for hotkeys to quickly switch between different brace styles, as well as to enable/disable the display of closing bracket labels.

## 3. Preview
The preview feature will allow users to see how the closing bracket labels will look in real-time before applying changes to the code.

## 4. View Changes (like Git)
Adding a Git-like feature to view changes made by the extension to the code, with the ability to rollback or confirm changes.

## 5. New Display Type (as in inprocess.png)

The image inprocess.png shows an example of a new type of closing brace display that will be added to the extension. This style differs from current implementations and offers an alternative way to visualize closing braces.

### Description of the New Display Type:

The current implementation of the function that generates labels for closing braces might look something like this:

```typescript
function generateBracketLabels(editor: vscode.TextEditor) {
    const text = editor.document.getText();
    const lines = text.split('\n');
    let bracketStack: { type: string, line: number, character: number }[] = [];
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        for (let j = 0; j < line.length; j++) {
            const char = line[j];
            
            if (char === '{') {
                bracketStack.push({ type: '{', line: i, character: j });
            } else if (char === '}') {
                if (bracketStack.length > 0) {
                    const openingBracket = bracketStack.pop();
                    // Add decoration for the closing brace
                    const decoration = createDecoration(openingBracket, { line: i, character: j });
                    applyDecoration(editor, decoration);
                }
            }
        }
    }
}
```

After implementing the new display type, the function would look something like this:

```typescript
function generateBracketLabels(editor: vscode.TextEditor, style: BracingStyle = 'default') {
    const text = editor.document.getText();
    const lines = text.split('\n');
    let bracketStack: { type: string, line: number, character: number, content?: string }[] = [];
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        for (let j = 0; j < line.length; j++) {
            const char = line[j];
            
            if (char === '{') {
                // Try to determine the block type (function, class, condition, etc.)
                const blockType = detectBlockType(line, j, text);
                bracketStack.push({ type: '{', line: i, character: j, content: blockType });
            } else if (char === '}') {
                if (bracketStack.length > 0) {
                    const openingBracket = bracketStack.pop();
                    
                    // Depending on the selected display style
                    let decoration;
                    if (style === 'inprocess') {
                        // New display style as shown in inprocess.png
                        decoration = createInProcessStyleDecoration(openingBracket, { line: i, character: j });
                    } else {
                        decoration = createDecoration(openingBracket, { line: i, character: j }, style);
                    }
                    
                    applyDecoration(editor, decoration);
                }
            }
        }
    }
}

function detectBlockType(line: string, position: number, fullText: string): string {
    // Analyze the code before the opening brace to determine the block type
    const precedingText = line.substring(0, position).trim();
    
    if (precedingText.includes('function') || precedingText.includes('=>')) {
        return 'function';
    } else if (precedingText.includes('class')) {
        return 'class';
    } else if (precedingText.includes('if') || precedingText.includes('else') || precedingText.includes('elif')) {
        return 'condition';
    } else if (precedingText.includes('for') || precedingText.includes('while') || precedingText.includes('do')) {
        return 'loop';
    } else if (precedingText.includes('namespace') || precedingText.includes('module')) {
        return 'namespace';
    } else {
        return 'block';
    }
}

function createInProcessStyleDecoration(
    openingBracket: { type: string, line: number, character: number, content?: string }, 
    closingBracket: { line: number, character: number }
): vscode.DecorationOptions {
    // Create decoration in the style shown in inprocess.png
    // This style may include visual elements that clearly show the connection between
    // the opening and closing braces, possibly with additional information about the block type
    
    const range = new vscode.Range(
        closingBracket.line,
        closingBracket.character,
        closingBracket.line,
        closingBracket.character + 1
    );
    
    return {
        range: range,
        renderOptions: {
            after: {
                contentText: ` /* ${openingBracket.content || 'end'} */`,
                color: new vscode.ThemeColor('editorCodeLens.foreground'),
                backgroundColor: new vscode.ThemeColor('editorCodeLens.background'),
                fontStyle: 'italic',
                margin: '0 0 0 1em'
            }
        }
    };
}
```

This new display type will differ from current styles by providing more informative and visually highlighted closing brace labels, possibly with additional information about the type of block being closed.