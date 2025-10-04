"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeSQLConcat = analyzeSQLConcat;
function analyzeSQLConcat(code) {
    const lines = code.split('\n');
    const problems = [];
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.includes('SELECT') && line.includes('+')) {
            const start = line.indexOf('+');
            const end = start + 1;
            problems.push({
                line: i,
                start,
                end,
                message: 'Possible SQL Injection: avoid string concatenation in queries. Use parameterized queries instead.'
            });
        }
    }
    return problems;
}
//# sourceMappingURL=analyzer.js.map