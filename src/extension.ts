import * as vscode from 'vscode';
import { analyzeSQLConcat } from './analyzer';

export function activate(context: vscode.ExtensionContext) {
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
    const problems = analyzeSQLConcat(text);

    const diagnostics: vscode.Diagnostic[] = [];
    const diagnosticCollection = vscode.languages.createDiagnosticCollection('securityAutofix');

    problems.forEach(p => {
      const diagnostic = new vscode.Diagnostic(
        new vscode.Range(p.line, p.start, p.line, p.end),
        p.message,
        vscode.DiagnosticSeverity.Warning
      );
      diagnostics.push(diagnostic);
    });

    diagnosticCollection.set(editor.document.uri, diagnostics);
    vscode.window.showInformationMessage(`Found ${problems.length} potential SQLi issues.`);
  });

  context.subscriptions.push(disposable);
}

// Optional: log on deactivation
export function deactivate() {
  console.log('Security Autofix Extension deactivated');
}
