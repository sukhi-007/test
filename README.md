# VSCode Security Autofix Extension

Detects insecure SQL concatenation and provides inline warnings and quick-fix recommendations.

### Run it locally
```bash
git clone <your-repo>
cd vscode-security-autofix-extension
npm install
npm run compile
code .
```
Press `F5` → opens a new VS Code window with the extension active.

Use `Ctrl+Shift+P` → "Scan File for Vulnerabilities".
```