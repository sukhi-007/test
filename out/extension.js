"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
const analyzer_1 = require("./analyzer");
function activate(context) {
    // Log immediately when the extension activates
    console.log('🔥 Security Autofix Extension active!');
    // Show a popup in the Extension Development Host (EDH)
    vscode.window.showInformationMessage('🔥 Security Autofix Extension is running!');
    // Register your scan command as before
    let disposable = vscode.commands.registerCommand('securityAutofix.scanFile', () => {
        const editor = vscode.window.activeTextEditor;
        // If no file is open, show an error
        if (!editor) {
            vscode.window.showErrorMessage('No active editor');
            return;
        }
        const text = editor.document.getText();
        const problems = (0, analyzer_1.analyzeSQLConcat)(text);
        const diagnostics = [];
        const diagnosticCollection = vscode.languages.createDiagnosticCollection('securityAutofix');
        problems.forEach(p => {
            const diagnostic = new vscode.Diagnostic(new vscode.Range(p.line, p.start, p.line, p.end), p.message, vscode.DiagnosticSeverity.Warning);
            diagnostics.push(diagnostic);
        });
        diagnosticCollection.set(editor.document.uri, diagnostics);
        vscode.window.showInformationMessage(`Found ${problems.length} potential SQLi issues.`);
    });
    context.subscriptions.push(disposable);
}
// Optional: log on deactivation
function deactivate() {
    console.log('Security Autofix Extension deactivated');
}
//# sourceMappingURL=extension.js.map