import React, { useState } from 'react';
import { X, Calculator } from 'lucide-react';

interface DICalculatorProps {
  open: boolean;
  onClose: () => void;
}

export const DICalculator: React.FC<DICalculatorProps> = ({ open, onClose }) => {
  const [display, setDisplay] = useState('0');
  const [acc, setAcc] = useState<number | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [resetNext, setResetNext] = useState(false);

  if (!open) return null;

  const inputDigit = (d: string) => {
    if (resetNext || display === '0') {
      setDisplay(d === '.' ? '0.' : d);
      setResetNext(false);
    } else {
      if (d === '.' && display.includes('.')) return;
      setDisplay(display + d);
    }
  };

  const compute = (a: number, b: number, operator: string): number => {
    switch (operator) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b === 0 ? NaN : a / b;
      default: return b;
    }
  };

  const handleOp = (nextOp: string) => {
    const val = parseFloat(display);
    if (acc === null) {
      setAcc(val);
    } else if (op && !resetNext) {
      const res = compute(acc, val, op);
      setAcc(res);
      setDisplay(Number.isFinite(res) ? String(Math.round(res * 1e8) / 1e8) : 'Error');
    }
    setOp(nextOp);
    setResetNext(true);
  };

  const handleEq = () => {
    if (acc === null || !op) return;
    const val = parseFloat(display);
    const res = compute(acc, val, op);
    setDisplay(Number.isFinite(res) ? String(Math.round(res * 1e8) / 1e8) : 'Error');
    setAcc(null);
    setOp(null);
    setResetNext(true);
  };

  const handleSqrt = () => {
    const val = parseFloat(display);
    const res = val < 0 ? NaN : Math.sqrt(val);
    setDisplay(Number.isFinite(res) ? String(Math.round(res * 1e6) / 1e6) : 'Error');
    setResetNext(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setAcc(null);
    setOp(null);
    setResetNext(false);
  };

  const handleSign = () => {
    if (display === '0' || display === 'Error') return;
    setDisplay(display.startsWith('-') ? display.slice(1) : '-' + display);
  };

  return (
    <div className="calc-floating" role="dialog" aria-label="GMAT Focus Data Insights Calculator">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 12px',
          background: 'var(--navy-2)',
          color: '#FFFFFF',
          fontSize: 12.5,
          fontWeight: 700
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Calculator size={14} /> DI Calculator
        </span>
        <button type="button" onClick={onClose} style={{ color: '#CBD5E1' }} aria-label="Close calculator">
          <X size={16} />
        </button>
      </div>
      <div className="calc-display">{display}</div>
      <div className="calc-grid">
        <button type="button" className="calc-key op" onClick={handleClear}>C</button>
        <button type="button" className="calc-key op" onClick={handleSign}>±</button>
        <button type="button" className="calc-key op" onClick={handleSqrt}>√</button>
        <button type="button" className="calc-key op" onClick={() => handleOp('÷')}>÷</button>

        {['7', '8', '9'].map((d) => (
          <button key={d} type="button" className="calc-key" onClick={() => inputDigit(d)}>{d}</button>
        ))}
        <button type="button" className="calc-key op" onClick={() => handleOp('×')}>×</button>

        {['4', '5', '6'].map((d) => (
          <button key={d} type="button" className="calc-key" onClick={() => inputDigit(d)}>{d}</button>
        ))}
        <button type="button" className="calc-key op" onClick={() => handleOp('-')}>-</button>

        {['1', '2', '3'].map((d) => (
          <button key={d} type="button" className="calc-key" onClick={() => inputDigit(d)}>{d}</button>
        ))}
        <button type="button" className="calc-key op" onClick={() => handleOp('+')}>+</button>

        <button type="button" className="calc-key" style={{ gridColumn: 'span 2' }} onClick={() => inputDigit('0')}>0</button>
        <button type="button" className="calc-key" onClick={() => inputDigit('.')}>.</button>
        <button type="button" className="calc-key eq" onClick={handleEq}>=</button>
      </div>
    </div>
  );
};
