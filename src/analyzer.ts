export function analyzeSQLConcat(code: string) {
  const lines = code.split('\n');
  const problems: { line: number; start: number; end: number; message: string }[] = [];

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