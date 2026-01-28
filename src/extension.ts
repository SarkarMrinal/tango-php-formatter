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

                const finalFormatted = formatted.replace(
                    /Route::(get|post|put|delete|patch|options)\(\s*(['"])([^'"]+)\2\s*,\s*\[\s*([a-zA-Z0-9_\\\:]+)\s*,\s*(['"])([^'"]+)\5\s*,?\s*\]\s*\);/g,
                    (match: string, method: string, q1: string, uri: string, controller: string, q2: string, action: string) => {
                        return `Route::${method}(${q1}${uri}${q1}, [${controller}, ${q2}${action}${q2}]);`;
                    }
                );

                const lastLineId = document.lineCount - 1;
                const lastLine = document.lineAt(lastLineId);
                const range = new vscode.Range(0, 0, lastLineId, lastLine.text.length);

                return [vscode.TextEdit.replace(range, finalFormatted)];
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
