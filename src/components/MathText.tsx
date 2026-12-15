import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

const LATEX_CMD_RE =
  /\\(?:text|frac|sqrt|times|cdot|lfloor|rfloor|lceil|rceil|rightarrow|leftarrow|Rightarrow|Leftrightarrow|le|leq|ge|geq|neq|approx|pm|dots|ldots|cdots|sum|prod|binom|alpha|beta|gamma|pi|theta|infty|left|right)\b/;

function renderKatexHtml(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr.trim(), {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
      trust: false
    });
  } catch {
    return expr;
  }
}

function isLikelyMathInner(inner: string): boolean {
  const trimmed = inner.trim();
  if (!trimmed) return false;
  // Never treat prose spanning between two currency prices (e.g. "$18/kg with beans costing $10/kg") as math
  if (/^\d[\d,.]*(?:\/[a-zA-Z]+)?\s+[a-zA-Z]{2,}\s+[a-zA-Z]{2,}/.test(trimmed)) {
    return false;
  }
  if (LATEX_CMD_RE.test(trimmed)) return true;
  if (/[=<>^_{}\\]/.test(trimmed)) return true;
  // Pure number / fraction / short expression like $15$, $0$, $-2$, $1/2$, $a$, $n!$, $a + b + c$
  if (trimmed.length <= 42 && !/[a-zA-Z]{4,}\s+[a-zA-Z]{3,}\s+[a-zA-Z]{3,}/.test(trimmed)) {
    return true;
  }
  return false;
}

function renderLineTokens(line: string, lineKey: number): React.ReactNode {
  // Handle unwrapped LaTeX formulas that NotebookLM sometimes emits without $...$ delimiters
  if (!line.includes('$') && LATEX_CMD_RE.test(line)) {
    // Split formula from trailing plain-English explanation if separated by ". " + capitalized prose without LaTeX
    const sentenceSplit = line.match(/^([\s\S]+?)\.\s+([A-Z][\s\S]+)$/);
    if (sentenceSplit && !LATEX_CMD_RE.test(sentenceSplit[2])) {
      return (
        <React.Fragment key={lineKey}>
          <span
            className="katex-inline-wrap"
            dangerouslySetInnerHTML={{ __html: renderKatexHtml(sentenceSplit[1], false) }}
          />
          <span>. {sentenceSplit[2]}</span>
        </React.Fragment>
      );
    }
    return (
      <span
        key={lineKey}
        className="katex-inline-wrap"
        dangerouslySetInnerHTML={{ __html: renderKatexHtml(line, false) }}
      />
    );
  }

  // Tokenize $$...$$ display math and $...$ inline math
  const regex = /(\$\$[\s\S]+?\$\$|\$(?!\s)[^$\n]+?(?<!\s)\$)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = regex.exec(line)) !== null) {
    const token = match[0];
    const start = match.index;

    if (token.startsWith('$$') && token.endsWith('$$')) {
      if (start > lastIndex) {
        parts.push(<React.Fragment key={`${lineKey}-t-${tokenIdx++}`}>{line.slice(lastIndex, start)}</React.Fragment>);
      }
      const inner = token.slice(2, -2);
      parts.push(
        <span
          key={`${lineKey}-d-${tokenIdx++}`}
          className="katex-display-wrap"
          dangerouslySetInnerHTML={{ __html: renderKatexHtml(inner, true) }}
        />
      );
      lastIndex = regex.lastIndex;
      continue;
    }

    const inner = token.slice(1, -1);
    if (!isLikelyMathInner(inner)) {
      continue;
    }

    if (start > lastIndex) {
      parts.push(<React.Fragment key={`${lineKey}-t-${tokenIdx++}`}>{line.slice(lastIndex, start)}</React.Fragment>);
    }
    parts.push(
      <span
        key={`${lineKey}-m-${tokenIdx++}`}
        className="katex-inline-wrap"
        dangerouslySetInnerHTML={{ __html: renderKatexHtml(inner, false) }}
      />
    );
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(<React.Fragment key={`${lineKey}-end`}>{line.slice(lastIndex)}</React.Fragment>);
  }

  return <React.Fragment key={lineKey}>{parts.length > 0 ? parts : line}</React.Fragment>;
}

export const MathText: React.FC<MathTextProps> = ({ text, className, style }) => {
  const lines = text.split('\n');
  return (
    <span className={className} style={style}>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {renderLineTokens(line, i)}
          {i < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </span>
  );
};
