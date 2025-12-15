import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    console.log('Tango PHP Formatter is now active!');

    const disposable = vscode.languages.registerDocumentFormattingEditProvider('php', {
        async provideDocumentFormattingEdits(document: vscode.TextDocument): Promise<vscode.TextEdit[]> {
            const text = document.getText();
            
            const config = vscode.workspace.getConfiguration('tango-php-formatter');
            const printWidth = config.get<number>('printWidth', 100);
            const tabWidth = config.get<number>('tabWidth', 4);
            const useTabs = config.get<boolean>('useTabs', false);
            const singleQuote = config.get<boolean>('singleQuote', true);

            try {
                const prettier = require('prettier');
                const phpPlugin = require('@prettier/plugin-php');

                const formatted = prettier.format(text, {
                    parser: 'php',
                    plugins: [phpPlugin],
                    filepath: document.fileName,
                    printWidth,
                    tabWidth,
                    useTabs,
                    singleQuote,
                });

                const lastLineId = document.lineCount - 1;
                const lastLine = document.lineAt(lastLineId);
                const range = new vscode.Range(0, 0, lastLineId, lastLine.text.length);

                return [vscode.TextEdit.replace(range, formatted)];
            } catch (error: any) {
                console.error('Tango Formatting failed:', error);
                vscode.window.showErrorMessage('Tango PHP Formatter Error: ' + (error.message || error));
                return [];
            }
        }
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}
