'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { MANUAL_ITEMS, RATE_ITEMS } from '@/lib/tcalc-data';

interface RowState {
  qty: string;
  rate: number;
  nil: boolean;
}

function safeEvalArithmetic(expr: string): number {
  const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/').trim();
  if (!/^[0-9+\-*/().\s]+$/.test(sanitized)) {
    throw new Error('Invalid expression');
  }
  const tokens = sanitized.match(/(\d+(?:\.\d+)?|\.\d+|[+\-*/()])/g);
  if (!tokens) throw new Error('Empty expression');

  let pos = 0;
  function parseExpr(): number {
    let left = parseTerm();
    while (pos < tokens!.length && (tokens![pos] === '+' || tokens![pos] === '-')) {
      const op = tokens![pos++];
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }
  function parseTerm(): number {
    let left = parseFactor();
    while (pos < tokens!.length && (tokens![pos] === '*' || tokens![pos] === '/')) {
      const op = tokens![pos++];
      const right = parseFactor();
      if (op === '/' && right === 0) throw new Error('Division by zero');
      left = op === '*' ? left * right : left / right;
    }
    return left;
  }
  function parseFactor(): number {
    const tok = tokens![pos];
    if (tok === '+') {
      pos++;
      return parseFactor();
    }
    if (tok === '-') {
      pos++;
      return -parseFactor();
    }
    if (tok === '(') {
      pos++;
      const val = parseExpr();
      if (tokens![pos] !== ')') throw new Error('Unmatched parenthesis');
      pos++;
      return val;
    }
    const num = Number(tok);
    if (Number.isNaN(num)) throw new Error('Unexpected token');
    pos++;
    return num;
  }

  const res = parseExpr();
  if (pos !== tokens.length || !Number.isFinite(res)) {
    throw new Error('Malformed expression');
  }
  return res;
}

export function CostEstimatorClient() {
  const printAreaRef = useRef<HTMLDivElement>(null);
  const [clientName, setClientName] = useState('');
  const [dateValue, setDateValue] = useState('');
  const [exporting, setExporting] = useState(false);

  const [rateRows, setRateRows] = useState<Record<string, RowState>>(() => {
    const init: Record<string, RowState> = {};
    RATE_ITEMS.forEach((item) => {
      init[item.id] = { qty: '', rate: item.defaultRate, nil: false };
    });
    return init;
  });

  const [manualAmounts, setManualAmounts] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    MANUAL_ITEMS.forEach((item) => {
      init[item.id] = '';
    });
    return init;
  });

  // Floating Calculator State
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcExpr, setCalcExpr] = useState('');
  const [calcSolved, setCalcSolved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setDateValue(today);
  }, []);

  const totalAmount = useMemo(() => {
    let sum = 0;
    for (const item of RATE_ITEMS) {
      const row = rateRows[item.id];
      if (!row || row.nil) continue;
      const qty = parseFloat(row.qty) || 0;
      sum += qty * (row.rate || 0);
    }
    for (const item of MANUAL_ITEMS) {
      sum += parseFloat(manualAmounts[item.id]) || 0;
    }
    return sum;
  }, [rateRows, manualAmounts]);

  const updateRow = (id: string, patch: Partial<RowState>) => {
    setRateRows((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...patch },
    }));
  };

  const handleExportPdf = async () => {
    const el = printAreaRef.current;
    if (!el) return;
    setExporting(true);
    try {
      const html2pdfModule = await import('html2pdf.js');
      const html2pdf = html2pdfModule.default;
      await html2pdf()
        .set({
          margin: 10,
          filename: clientName ? `Terra72_Estimate_${clientName.replace(/\s+/g, '_')}.pdf` : 'Terra72_Estimate.pdf',
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { scale: 2, scrollY: 0 },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        })
        .from(el)
        .save();
    } finally {
      setExporting(false);
    }
  };

  const solveCalculator = () => {
    if (!calcExpr) return;
    try {
      const res = safeEvalArithmetic(calcExpr);
      setCalcExpr(String(res));
      setCalcSolved(true);
    } catch {
      setCalcExpr('Error');
      setCalcSolved(false);
    }
  };

  const copyCalcResult = async () => {
    if (!calcExpr || calcExpr === 'Error') return;
    try {
      await navigator.clipboard.writeText(calcExpr);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const civilItems = RATE_ITEMS.filter((i) => i.section === 'CIVIL & STRUCTURE');
  const interiorItems = RATE_ITEMS.filter((i) => i.section === 'INTERIOR');

  return (
    <div className="tcalc-wrapper">
      <style>{`
        .tcalc-wrapper {
          font-family: var(--font-inter), 'Inter', sans-serif;
          background: #f3f4f6;
          min-height: 100vh;
          padding: 30px 16px;
          color: #111;
        }
        .tcalc-container {
          max-width: 860px;
          margin: auto;
          background: white;
          padding: 40px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.06);
          position: relative;
          border-radius: 12px;
          overflow-x: auto;
        }
        .tcalc-watermark {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(-25deg);
          opacity: 0.07;
          width: 380px;
          height: auto;
          pointer-events: none;
        }
        .tcalc-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 30px;
        }
        .tcalc-title h1 { margin: 0; font-size: 24px; letter-spacing: -0.5px; color: #111; }
        .tcalc-title p { margin: 4px 0 0; font-size: 14px; color: #666; }
        .tcalc-client-box { display: flex; flex-direction: column; gap: 8px; align-items: flex-end; }
        .tcalc-field-row { display: flex; align-items: center; gap: 12px; }
        .tcalc-field-row label { width: 60px; font-size: 14px; font-weight: 500; }
        .tcalc-field-row input {
          padding: 6px 12px; border: 1px solid #e0e0e0; border-radius: 8px;
          width: 220px; outline: none; color: #111; background: #fff;
        }
        .tcalc-table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 640px; }
        .tcalc-table th {
          padding: 12px 10px; text-align: left; background: #fcfcfc;
          border-bottom: 2px solid #f0f0f0; color: #444; text-transform: uppercase;
          font-size: 11px; letter-spacing: 0.5px;
        }
        .tcalc-table td { padding: 12px 10px; border-bottom: 1px solid #f5f5f5; vertical-align: middle; }
        .tcalc-section-header td {
          background: #f9f9f9; font-weight: 600; color: #000; font-size: 12px;
          letter-spacing: 0.5px; padding: 8px 10px;
        }
        .tcalc-num-input {
          width: 90px; padding: 6px 8px; border: 1px solid #e0e0e0; border-radius: 6px;
          outline: none; color: #111; background: #fff;
        }
        .rate-stepper {
          display: inline-flex; align-items: center; background: #f8f9fa;
          border-radius: 8px; padding: 2px; border: 1px solid #eee;
        }
        .stepper-btn {
          width: 26px; height: 26px; display: flex; align-items: center; justify-content: center;
          background: white; border: 1px solid #ddd; border-radius: 6px; cursor: pointer;
          font-weight: 600; font-size: 14px; color: #111;
        }
        .rate-input {
          width: 72px; text-align: center; border: none; background: transparent;
          font-weight: 600; font-size: 13px; color: #111; outline: none;
        }
        .switch { position: relative; display: inline-block; width: 34px; height: 18px; }
        .switch input { display: none; }
        .slider {
          position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
          background: #ccc; border-radius: 20px; transition: 0.2s;
        }
        .slider:before {
          position: absolute; content: ""; height: 12px; width: 12px; left: 3px; bottom: 3px;
          background: white; border-radius: 50%; transition: .3s;
        }
        .switch input:checked + .slider { background: black; }
        .switch input:checked + .slider:before { transform: translateX(14px); }
        .nil-row { opacity: 0.4; }
        .tcalc-total {
          font-weight: 700; font-size: 20px; margin-top: 25px;
          padding-top: 15px; border-top: 2px solid #eee;
        }
        .tcalc-actions { margin-top: 20px; display: flex; gap: 10px; flex-wrap: wrap; }
        .tcalc-btn {
          padding: 10px 20px; background: black; color: white; border: none;
          border-radius: 8px; cursor: pointer; font-weight: 500;
        }
        .tcalc-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        #lhi-floating-calc {
          position: fixed; bottom: 30px; right: 30px; width: 56px; height: 56px;
          background: black; color: white; border-radius: 50%; display: flex;
          align-items: center; justify-content: center; cursor: pointer;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2); z-index: 9999; border: none;
        }
        #lhi-calc-overlay {
          display: flex; position: fixed; inset: 0; background: rgba(0,0,0,0.4);
          backdrop-filter: blur(4px); z-index: 10000; align-items: center; justify-content: center;
        }
        #lhi-calc-container {
          background: white; width: 320px; padding: 24px; border-radius: 24px;
          box-shadow: 0 30px 60px rgba(0,0,0,0.25);
        }
        #lhi-calc-display {
          width: 100%; height: 60px; background: #f8f9fa; border: 1px solid #eee;
          border-radius: 12px; margin-bottom: 16px; text-align: right; padding: 0 16px;
          font-size: 24px; color: #000; box-sizing: border-box;
        }
        .lhi-calc-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
        .lhi-cbtn {
          height: 50px; border-radius: 12px; border: none; background: #f1f3f5;
          font-size: 18px; font-weight: 500; cursor: pointer; color: #111;
        }
        .lhi-cbtn-op { background: #000; color: #fff; }
        .lhi-cbtn-eq { background: #000; color: #fff; grid-row: span 3; height: auto; }
        @media print {
          .tcalc-actions, .stepper-btn, #lhi-floating-calc, #lhi-calc-overlay, .nil-row { display: none !important; }
          .tcalc-container { box-shadow: none; border: none; padding: 0; }
          .tcalc-wrapper { background: white; padding: 0; }
        }
      `}</style>

      <div ref={printAreaRef} className="tcalc-container" id="printArea">
        <Image
          className="tcalc-watermark"
          src="/images/moz-logo.webp"
          alt=""
          width={380}
          height={180}
        />

        <div className="tcalc-header">
          <div className="tcalc-title">
            <h1>Construction &amp; Interior Cost Estimator</h1>
            <p>Terra72 · Architecture · Interiors · PMC (Guindy, Chennai)</p>
          </div>
          <div className="tcalc-client-box">
            <div className="tcalc-field-row">
              <label htmlFor="clientName">Client</label>
              <input
                type="text"
                id="clientName"
                placeholder="Client Name"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
              />
            </div>
            <div className="tcalc-field-row">
              <label htmlFor="dateField">Date</label>
              <input
                type="date"
                id="dateField"
                value={dateValue}
                onChange={(e) => setDateValue(e.target.value)}
              />
            </div>
          </div>
        </div>

        <table className="tcalc-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Area / Qty</th>
              <th>Rate</th>
              <th>Nil</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr className="tcalc-section-header">
              <td colSpan={5}>CIVIL &amp; STRUCTURE</td>
            </tr>
            {civilItems.map((item) => {
              const row = rateRows[item.id];
              const amount = (parseFloat(row.qty) || 0) * (row.rate || 0);
              return (
                <tr key={item.id} className={row.nil ? 'nil-row' : ''}>
                  <td>{item.label}</td>
                  <td>
                    <input
                      type="number"
                      className="tcalc-num-input"
                      placeholder="0"
                      value={row.qty}
                      onChange={(e) => updateRow(item.id, { qty: e.target.value })}
                      aria-label={`${item.label} Area or Quantity`}
                    />
                  </td>
                  <td>
                    <div className="rate-stepper">
                      <button
                        type="button"
                        className="stepper-btn"
                        onClick={() => updateRow(item.id, { rate: Math.max(0, row.rate - item.step) })}
                        aria-label={`Decrease ${item.label} rate`}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        className="rate-input"
                        value={row.rate}
                        onChange={(e) => updateRow(item.id, { rate: parseInt(e.target.value, 10) || 0 })}
                        aria-label={`${item.label} Rate`}
                      />
                      <button
                        type="button"
                        className="stepper-btn"
                        onClick={() => updateRow(item.id, { rate: row.rate + item.step })}
                        aria-label={`Increase ${item.label} rate`}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={row.nil}
                        onChange={(e) => updateRow(item.id, { nil: e.target.checked })}
                        aria-label={`Mark ${item.label} as Nil`}
                      />
                      <span className="slider" />
                    </label>
                  </td>
                  <td style={{ fontWeight: 600 }}>
                    {row.nil ? '—' : amount.toLocaleString('en-IN')}
                  </td>
                </tr>
              );
            })}

            <tr className="tcalc-section-header">
              <td colSpan={5}>INTERIOR</td>
            </tr>
            {interiorItems.map((item) => {
              const row = rateRows[item.id];
              const amount = (parseFloat(row.qty) || 0) * (row.rate || 0);
              return (
                <tr key={item.id} className={row.nil ? 'nil-row' : ''}>
                  <td>{item.label}</td>
                  <td>
                    <input
                      type="number"
                      className="tcalc-num-input"
                      placeholder="0"
                      value={row.qty}
                      onChange={(e) => updateRow(item.id, { qty: e.target.value })}
                      aria-label={`${item.label} Area or Quantity`}
                    />
                  </td>
                  <td>
                    <div className="rate-stepper">
                      <button
                        type="button"
                        className="stepper-btn"
                        onClick={() => updateRow(item.id, { rate: Math.max(0, row.rate - item.step) })}
                        aria-label={`Decrease ${item.label} rate`}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        className="rate-input"
                        value={row.rate}
                        onChange={(e) => updateRow(item.id, { rate: parseInt(e.target.value, 10) || 0 })}
                        aria-label={`${item.label} Rate`}
                      />
                      <button
                        type="button"
                        className="stepper-btn"
                        onClick={() => updateRow(item.id, { rate: row.rate + item.step })}
                        aria-label={`Increase ${item.label} rate`}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>
                    <label className="switch">
                      <input
                        type="checkbox"
                        checked={row.nil}
                        onChange={(e) => updateRow(item.id, { nil: e.target.checked })}
                        aria-label={`Mark ${item.label} as Nil`}
                      />
                      <span className="slider" />
                    </label>
                  </td>
                  <td style={{ fontWeight: 600 }}>
                    {row.nil ? '—' : amount.toLocaleString('en-IN')}
                  </td>
                </tr>
              );
            })}

            <tr className="tcalc-section-header">
              <td colSpan={5}>SERVICES &amp; APPROVALS</td>
            </tr>
            {MANUAL_ITEMS.map((item) => (
              <tr key={item.id}>
                <td>{item.label}</td>
                <td>—</td>
                <td>Manual</td>
                <td />
                <td>
                  <input
                    type="number"
                    className="tcalc-num-input"
                    placeholder="0"
                    value={manualAmounts[item.id]}
                    onChange={(e) =>
                      setManualAmounts((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    aria-label={`${item.label} Amount`}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="tcalc-total">
          Total &#8377; <span id="total">{totalAmount.toLocaleString('en-IN')}</span>
        </div>

        <div className="tcalc-actions">
          <button type="button" className="tcalc-btn" onClick={() => window.print()}>
            Print
          </button>
          <button
            type="button"
            className="tcalc-btn"
            disabled={exporting}
            onClick={handleExportPdf}
          >
            {exporting ? 'Exporting PDF...' : 'Export PDF'}
          </button>
        </div>
      </div>

      {/* Floating Calculator Modal */}
      {calcOpen && (
        <div
          id="lhi-calc-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCalcOpen(false);
          }}
        >
          <div id="lhi-calc-container">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 20,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontWeight: 600, fontSize: 16 }}>Calculator</span>
                {calcSolved && calcExpr !== 'Error' && (
                  <button
                    type="button"
                    onClick={copyCalcResult}
                    style={{
                      cursor: 'pointer',
                      fontSize: 12,
                      background: '#f0f0f0',
                      padding: '4px 10px',
                      borderRadius: 6,
                      border: 'none',
                    }}
                  >
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                )}
              </div>
              <button
                type="button"
                onClick={() => setCalcOpen(false)}
                aria-label="Close Calculator"
                style={{
                  cursor: 'pointer',
                  fontSize: 24,
                  color: '#666',
                  background: 'transparent',
                  border: 'none',
                }}
              >
                &times;
              </button>
            </div>
            <input
              type="text"
              id="lhi-calc-display"
              readOnly
              placeholder="0"
              value={calcExpr}
              aria-label="Calculator display"
            />
            <div className="lhi-calc-grid">
              <button
                type="button"
                className="lhi-cbtn"
                onClick={() => {
                  setCalcExpr('');
                  setCalcSolved(false);
                }}
              >
                C
              </button>
              <button
                type="button"
                className="lhi-cbtn lhi-cbtn-op"
                onClick={() => setCalcExpr((p) => (p === 'Error' ? '/' : p + '/'))}
              >
                /
              </button>
              <button
                type="button"
                className="lhi-cbtn lhi-cbtn-op"
                onClick={() => setCalcExpr((p) => (p === 'Error' ? '*' : p + '*'))}
              >
                &times;
              </button>
              <button
                type="button"
                className="lhi-cbtn lhi-cbtn-op"
                onClick={() => setCalcExpr((p) => (p === 'Error' ? '-' : p + '-'))}
              >
                -
              </button>
              {['7', '8', '9'].map((d) => (
                <button
                  key={d}
                  type="button"
                  className="lhi-cbtn"
                  onClick={() => setCalcExpr((p) => (p === 'Error' ? d : p + d))}
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                className="lhi-cbtn lhi-cbtn-op"
                onClick={() => setCalcExpr((p) => (p === 'Error' ? '+' : p + '+'))}
              >
                +
              </button>
              {['4', '5', '6'].map((d) => (
                <button
                  key={d}
                  type="button"
                  className="lhi-cbtn"
                  onClick={() => setCalcExpr((p) => (p === 'Error' ? d : p + d))}
                >
                  {d}
                </button>
              ))}
              <button type="button" className="lhi-cbtn lhi-cbtn-eq" onClick={solveCalculator}>
                =
              </button>
              {['1', '2', '3'].map((d) => (
                <button
                  key={d}
                  type="button"
                  className="lhi-cbtn"
                  onClick={() => setCalcExpr((p) => (p === 'Error' ? d : p + d))}
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                className="lhi-cbtn"
                style={{ gridColumn: 'span 2' }}
                onClick={() => setCalcExpr((p) => (p === 'Error' ? '0' : p + '0'))}
              >
                0
              </button>
              <button
                type="button"
                className="lhi-cbtn"
                onClick={() => setCalcExpr((p) => (p === 'Error' ? '.' : p + '.'))}
              >
                .
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        id="lhi-floating-calc"
        onClick={() => {
          setCalcExpr('');
          setCalcSolved(false);
          setCalcOpen(true);
        }}
        aria-label="Open Floating Calculator"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
          <line x1="8" y1="6" x2="16" y2="6" />
          <line x1="16" y1="14" x2="16" y2="14.01" />
          <line x1="16" y1="18" x2="16" y2="18.01" />
          <line x1="12" y1="14" x2="12" y2="14.01" />
          <line x1="12" y1="18" x2="12" y2="18.01" />
          <line x1="8" y1="14" x2="8" y2="14.01" />
          <line x1="8" y1="18" x2="8" y2="18.01" />
        </svg>
      </button>
    </div>
  );
}
