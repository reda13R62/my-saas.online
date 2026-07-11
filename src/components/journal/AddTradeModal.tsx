'use client';

import { useState, useRef, useCallback } from 'react';
import { X, Plus, Upload, ChevronRight, ChevronLeft, Check, Trash2, TrendingUp, Clock, DollarSign, Target, FileText, Image as ImageIcon } from 'lucide-react';
import { addTrade, getFlagForSymbol, type TradeEntry } from '@/lib/trade-store';

interface Props { onClose: () => void; onAdded: () => void; }

// ── Styles ──────────────────────────────────────────────
const INPUT: React.CSSProperties = {
  width: '100%', background: '#0a0c14', border: '1px solid #1f2937',
  borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#fff',
  outline: 'none', fontFamily: 'Inter,sans-serif', boxSizing: 'border-box',
  transition: 'border-color 0.2s',
};
const LABEL: React.CSSProperties = {
  fontSize: 11, fontWeight: 600, color: '#6b7280',
  textTransform: 'uppercase', letterSpacing: '0.07em',
  marginBottom: 6, display: 'block',
};
const FIELD: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 4 };
const GRID2: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 };
const GRID3: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 };

const STEPS = [
  { id: 1, label: 'Trade Info', icon: TrendingUp },
  { id: 2, label: 'Prices', icon: DollarSign },
  { id: 3, label: 'Risk & Result', icon: Target },
  { id: 4, label: 'Context', icon: Clock },
  { id: 5, label: 'Screenshots', icon: ImageIcon },
  { id: 6, label: 'Notes', icon: FileText },
];

interface UploadedImage {
  id: string;
  url: string;
  name: string;
  dataUrl: string;
}

export default function AddTradeModal({ onClose, onAdded }: Props) {
  const [step, setStep] = useState(1);
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    symbol: '', direction: 'Long', market: 'Forex',
    strategy: '', account: '', trend: 'Bullish',
    entryPrice: '', exitPrice: '', entryTime: '', exitTime: '',
    stopLoss: '', takeProfit: '',
    lotSize: '', riskPercent: '', rrRatio: '', pnl: '',
    commission: '', spread: '', timeframe: '15m',
    session: 'London', newsImpact: 'Low',
    reason: '', notes: '', tags: '', mood: '😀',
  });

  const [images, setImages] = useState<UploadedImage[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (k: string, v: string) => {
    setForm(p => ({ ...p, [k]: v }));
    if (errors[k]) setErrors(p => { const n = { ...p }; delete n[k]; return n; });
  };

  // Auto-calculate R:R when prices change
  const calcRR = (entry: string, sl: string, tp: string) => {
    const e = parseFloat(entry), s = parseFloat(sl), t = parseFloat(tp);
    if (!e || !s || !t) return '';
    const risk = Math.abs(e - s);
    const reward = Math.abs(t - e);
    if (risk === 0) return '';
    return (reward / risk).toFixed(2);
  };

  const handlePriceChange = (k: string, v: string) => {
    const updated = { ...form, [k]: v };
    const rr = calcRR(
      k === 'entryPrice' ? v : form.entryPrice,
      k === 'stopLoss' ? v : form.stopLoss,
      k === 'takeProfit' ? v : form.takeProfit,
    );
    if (rr) updated.rrRatio = rr;
    setForm(updated);
    if (errors[k]) setErrors(p => { const n = { ...p }; delete n[k]; return n; });
  };

  // Image upload
  const addImages = useCallback((files: FileList) => {
    Array.from(files).forEach(file => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        setImages(prev => [...prev, {
          id: `${Date.now()}-${Math.random()}`,
          url: URL.createObjectURL(file),
          name: file.name.replace(/\.[^.]+$/, ''),
          dataUrl,
        }]);
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) { addImages(e.target.files); e.target.value = ''; }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault(); setDragOver(false);
    if (e.dataTransfer.files?.length) addImages(e.dataTransfer.files);
  };

  const removeImage = (id: string) => setImages(prev => prev.filter(i => i.id !== id));

  // Validation
  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 1) {
      if (!form.symbol.trim()) e.symbol = 'Symbol is required';
    }
    if (s === 2) {
      if (!form.entryPrice) e.entryPrice = 'Entry price is required';
    }
    if (s === 3) {
      if (!form.pnl) e.pnl = 'P/L is required';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const nextStep = () => { if (validate(step)) setStep(s => Math.min(s + 1, STEPS.length)); };
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = () => {
    if (!validate(step)) return;
    const pnlNum = parseFloat(form.pnl);
    const id = '#' + Math.floor(1000 + Math.random() * 9000);
    const trade: TradeEntry = {
      id,
      symbol: form.symbol.toUpperCase(),
      flag: getFlagForSymbol(form.symbol),
      direction: form.direction as 'Long' | 'Short',
      entryPrice: form.entryPrice,
      exitPrice: form.exitPrice,
      entryTime: form.entryTime,
      exitTime: form.exitTime,
      stopLoss: form.stopLoss,
      takeProfit: form.takeProfit,
      pnl: pnlNum,
      pnlLabel: (pnlNum >= 0 ? '+' : '') + '$' + Math.abs(pnlNum).toFixed(2),
      risk: form.riskPercent ? form.riskPercent + '%' : '',
      mood: form.mood,
      lotSize: form.lotSize,
      riskPercent: form.riskPercent,
      rrRatio: form.rrRatio,
      market: form.market,
      timeframe: form.timeframe,
      session: form.session,
      strategy: form.strategy,
      account: form.account,
      trend: form.trend,
      newsImpact: form.newsImpact,
      spread: form.spread,
      commission: form.commission,
      reason: form.reason,
      notes: form.notes,
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      screenshots: images.map(i => i.dataUrl),
    };
    addTrade(trade);
    onAdded();
    onClose();
  };

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;
  const pnlNum = parseFloat(form.pnl) || 0;
  const isProfit = pnlNum >= 0;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      background: 'rgba(0,0,0,0.85)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20, backdropFilter: 'blur(6px)',
    }}>
      <div style={{
        background: '#080a10',
        border: '1px solid #1a1f2e',
        borderRadius: 20,
        width: '100%', maxWidth: 780,
        maxHeight: '92vh',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 32px 80px rgba(0,0,0,0.7)',
      }}>

        {/* ── Top Header ── */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 28px 0 28px', flexShrink: 0,
        }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', margin: 0 }}>Add New Trade</h2>
            <p style={{ fontSize: 12, color: '#6b7280', margin: '3px 0 0' }}>
              Step {step} of {STEPS.length} — {STEPS[step - 1].label}
            </p>
          </div>
          <button onClick={onClose} style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'rgba(255,255,255,0.04)', border: '1px solid #1f2937',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: '#6b7280',
          }}>
            <X size={16} />
          </button>
        </div>

        {/* ── Progress Bar ── */}
        <div style={{ padding: '16px 28px 0 28px', flexShrink: 0 }}>
          <div style={{ height: 2, background: '#1a1f2e', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{
              height: '100%', width: `${progress}%`,
              background: 'linear-gradient(90deg, #f97316, #ea580c)',
              borderRadius: 2, transition: 'width 0.3s ease',
            }} />
          </div>
          {/* Step dots */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
            {STEPS.map(s => {
              const done = step > s.id;
              const active = step === s.id;
              const Icon = s.icon;
              return (
                <div key={s.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: done ? '#f97316' : active ? 'rgba(249,115,22,0.15)' : '#0f1218',
                    border: done ? 'none' : active ? '1px solid #f97316' : '1px solid #1f2937',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s',
                  }}>
                    {done
                      ? <Check size={13} color="#fff" />
                      : <Icon size={13} color={active ? '#f97316' : '#4b5563'} />
                    }
                  </div>
                  <span style={{
                    fontSize: 9, fontWeight: 600, color: active ? '#f97316' : done ? '#9ca3af' : '#4b5563',
                    textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap',
                  }}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Content ── */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>

          {/* STEP 1 — Trade Info */}
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={GRID2}>
                <div style={FIELD}>
                  <label style={LABEL}>Symbol *</label>
                  <input
                    style={{ ...INPUT, borderColor: errors.symbol ? '#ef4444' : '#1f2937' }}
                    placeholder="e.g. EURUSD"
                    value={form.symbol}
                    onChange={e => set('symbol', e.target.value)}
                    autoFocus
                  />
                  {errors.symbol && <span style={{ fontSize: 11, color: '#ef4444' }}>{errors.symbol}</span>}
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Direction</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {['Long', 'Short'].map(d => (
                      <button key={d} onClick={() => set('direction', d)} style={{
                        flex: 1, padding: '10px', borderRadius: 10, fontSize: 13, fontWeight: 600,
                        cursor: 'pointer', transition: 'all 0.2s', border: 'none',
                        background: form.direction === d
                          ? d === 'Long' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)'
                          : '#0a0c14',
                        color: form.direction === d
                          ? d === 'Long' ? '#22c55e' : '#ef4444'
                          : '#6b7280',
                        outline: form.direction === d
                          ? `1px solid ${d === 'Long' ? '#22c55e' : '#ef4444'}`
                          : '1px solid #1f2937',
                      }}>
                        {d === 'Long' ? '↑ Long' : '↓ Short'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div style={GRID2}>
                <div style={FIELD}>
                  <label style={LABEL}>Market</label>
                  <select style={INPUT} value={form.market} onChange={e => set('market', e.target.value)}>
                    <option>Forex</option>
                    <option>Crypto</option>
                    <option>Commodities</option>
                    <option>Indices</option>
                  </select>
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Account</label>
                  <input style={INPUT} placeholder="e.g. Prop Firm A" value={form.account} onChange={e => set('account', e.target.value)} />
                </div>
              </div>
              <div style={FIELD}>
                <label style={LABEL}>Strategy / Setup</label>
                <input style={INPUT} placeholder="e.g. Breakout + Retest, ICT Order Block..." value={form.strategy} onChange={e => set('strategy', e.target.value)} />
              </div>

              {/* Live preview card */}
              {form.symbol && (
                <div style={{
                  background: 'rgba(249,115,22,0.04)', border: '1px solid rgba(249,115,22,0.12)',
                  borderRadius: 12, padding: '14px 18px',
                  display: 'flex', alignItems: 'center', gap: 14,
                }}>
                  <span style={{ fontSize: 24 }}>{getFlagForSymbol(form.symbol)}</span>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>{form.symbol.toUpperCase()}</div>
                    <div style={{ fontSize: 12, color: form.direction === 'Long' ? '#22c55e' : '#ef4444', fontWeight: 600 }}>
                      {form.direction === 'Long' ? '↑ Long' : '↓ Short'} · {form.market}
                    </div>
                  </div>
                  {form.strategy && (
                    <div style={{ marginLeft: 'auto', fontSize: 11, color: '#6b7280', background: '#0f1218', padding: '4px 10px', borderRadius: 6, border: '1px solid #1f2937' }}>
                      {form.strategy}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* STEP 2 — Prices */}
          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={GRID2}>
                <div style={FIELD}>
                  <label style={LABEL}>Entry Price *</label>
                  <input
                    style={{ ...INPUT, borderColor: errors.entryPrice ? '#ef4444' : '#1f2937' }}
                    placeholder="1.08745"
                    value={form.entryPrice}
                    onChange={e => handlePriceChange('entryPrice', e.target.value)}
                  />
                  {errors.entryPrice && <span style={{ fontSize: 11, color: '#ef4444' }}>{errors.entryPrice}</span>}
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Exit Price</label>
                  <input style={INPUT} placeholder="1.09215" value={form.exitPrice} onChange={e => set('exitPrice', e.target.value)} />
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Entry Time</label>
                  <input style={INPUT} placeholder="May 24, 09:15" value={form.entryTime} onChange={e => set('entryTime', e.target.value)} />
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Exit Time</label>
                  <input style={INPUT} placeholder="May 24, 13:42" value={form.exitTime} onChange={e => set('exitTime', e.target.value)} />
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Stop Loss</label>
                  <input style={{ ...INPUT, color: '#ef4444' }} placeholder="1.08300" value={form.stopLoss} onChange={e => handlePriceChange('stopLoss', e.target.value)} />
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Take Profit</label>
                  <input style={{ ...INPUT, color: '#22c55e' }} placeholder="1.09500" value={form.takeProfit} onChange={e => handlePriceChange('takeProfit', e.target.value)} />
                </div>
              </div>

              {/* Auto R:R display */}
              {form.rrRatio && (
                <div style={{
                  background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.15)',
                  borderRadius: 10, padding: '12px 18px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <span style={{ fontSize: 12, color: '#9ca3af' }}>Auto-calculated R:R ratio</span>
                  <span style={{ fontSize: 18, fontWeight: 800, color: '#22c55e' }}>{form.rrRatio}R</span>
                </div>
              )}
            </div>
          )}

          {/* STEP 3 — Risk & Result */}
          {step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={GRID3}>
                <div style={FIELD}>
                  <label style={LABEL}>P/L ($) *</label>
                  <input
                    style={{ ...INPUT, borderColor: errors.pnl ? '#ef4444' : '#1f2937', color: pnlNum >= 0 ? '#22c55e' : '#ef4444', fontWeight: 700 }}
                    placeholder="670 or -540"
                    value={form.pnl}
                    onChange={e => set('pnl', e.target.value)}
                  />
                  {errors.pnl && <span style={{ fontSize: 11, color: '#ef4444' }}>{errors.pnl}</span>}
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Lot Size</label>
                  <input style={INPUT} placeholder="1.20" value={form.lotSize} onChange={e => set('lotSize', e.target.value)} />
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Risk %</label>
                  <input style={INPUT} placeholder="1.20" value={form.riskPercent} onChange={e => set('riskPercent', e.target.value)} />
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>R:R Ratio</label>
                  <input style={INPUT} placeholder="Auto or manual" value={form.rrRatio} onChange={e => set('rrRatio', e.target.value)} />
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Spread</label>
                  <input style={INPUT} placeholder="0.8 pips" value={form.spread} onChange={e => set('spread', e.target.value)} />
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Commission ($)</label>
                  <input style={INPUT} placeholder="-7.20" value={form.commission} onChange={e => set('commission', e.target.value)} />
                </div>
              </div>

              {/* P/L result card */}
              {form.pnl && (
                <div style={{
                  background: isProfit ? 'rgba(34,197,94,0.06)' : 'rgba(239,68,68,0.06)',
                  border: `1px solid ${isProfit ? 'rgba(34,197,94,0.2)' : 'rgba(239,68,68,0.2)'}`,
                  borderRadius: 12, padding: '16px 20px',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <div>
                    <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.07em' }}>Trade Result</div>
                    <div style={{ fontSize: 28, fontWeight: 800, color: isProfit ? '#22c55e' : '#ef4444', letterSpacing: '-1px' }}>
                      {isProfit ? '+' : ''}${Math.abs(pnlNum).toFixed(2)}
                    </div>
                  </div>
                  <div style={{ fontSize: 48 }}>{isProfit ? '📈' : '📉'}</div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4 — Context */}
          {step === 4 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={GRID3}>
                <div style={FIELD}>
                  <label style={LABEL}>Timeframe</label>
                  <select style={INPUT} value={form.timeframe} onChange={e => set('timeframe', e.target.value)}>
                    {['1m', '5m', '15m', '30m', '1h', '4h', '1D'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Session</label>
                  <select style={INPUT} value={form.session} onChange={e => set('session', e.target.value)}>
                    {['London', 'New York', 'Asian', 'Overlap'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Trend</label>
                  <select style={INPUT} value={form.trend} onChange={e => set('trend', e.target.value)}>
                    {['Bullish', 'Bearish', 'Ranging'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>News Impact</label>
                  <select style={INPUT} value={form.newsImpact} onChange={e => set('newsImpact', e.target.value)}>
                    {['Low', 'Medium', 'High'].map(n => <option key={n}>{n}</option>)}
                  </select>
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Mood</label>
                  <select style={INPUT} value={form.mood} onChange={e => set('mood', e.target.value)}>
                    {['😀 Confident', '😄 Excited', '😍 Focused', '😌 Calm', '😐 Neutral', '☹️ Stressed', '😤 Frustrated'].map(m => (
                      <option key={m} value={m.split(' ')[0]}>{m}</option>
                    ))}
                  </select>
                </div>
                <div style={FIELD}>
                  <label style={LABEL}>Tags</label>
                  <input style={INPUT} placeholder="Breakout, Retest, ICT" value={form.tags} onChange={e => set('tags', e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {/* STEP 5 — Screenshots */}
          {step === 5 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Drop zone */}
              <div
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileRef.current?.click()}
                style={{
                  border: `2px dashed ${dragOver ? '#f97316' : 'rgba(249,115,22,0.25)'}`,
                  borderRadius: 14, padding: '36px 20px',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  gap: 12, cursor: 'pointer', transition: 'all 0.2s',
                  background: dragOver ? 'rgba(249,115,22,0.06)' : 'rgba(249,115,22,0.02)',
                }}
              >
                <div style={{
                  width: 56, height: 56, borderRadius: 16,
                  background: 'linear-gradient(135deg, rgba(249,115,22,0.15), rgba(249,115,22,0.05))',
                  border: '1px solid rgba(249,115,22,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Upload size={24} color="#f97316" />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: '#e5e7eb', marginBottom: 4 }}>
                    Drop screenshots here
                  </div>
                  <div style={{ fontSize: 12, color: '#6b7280' }}>
                    or click to browse · PNG, JPG, WebP supported
                  </div>
                </div>
                <button style={{
                  padding: '8px 20px', borderRadius: 8, fontSize: 12, fontWeight: 600,
                  background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)',
                  color: '#f97316', cursor: 'pointer',
                }}>
                  Browse Files
                </button>
              </div>

              {/* Image previews */}
              {images.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                  {images.map(img => (
                    <div key={img.id} style={{ position: 'relative', borderRadius: 10, overflow: 'hidden', aspectRatio: '16/9', background: '#0a0c14', border: '1px solid #1f2937' }}>
                      <img src={img.url} alt={img.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{
                        position: 'absolute', inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)',
                      }} />
                      <div style={{ position: 'absolute', bottom: 6, left: 8, fontSize: 10, color: '#9ca3af', fontWeight: 500 }}>
                        {img.name}
                      </div>
                      <button
                        onClick={() => removeImage(img.id)}
                        style={{
                          position: 'absolute', top: 6, right: 6,
                          width: 22, height: 22, borderRadius: 6,
                          background: 'rgba(239,68,68,0.8)', border: 'none',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={10} color="#fff" />
                      </button>
                    </div>
                  ))}
                  <div
                    onClick={() => fileRef.current?.click()}
                    style={{
                      aspectRatio: '16/9', borderRadius: 10,
                      border: '1.5px dashed rgba(249,115,22,0.2)',
                      background: 'rgba(249,115,22,0.02)',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                      gap: 6, cursor: 'pointer',
                    }}
                  >
                    <Plus size={20} color="#f97316" style={{ opacity: 0.6 }} />
                    <span style={{ fontSize: 10, color: '#6b7280' }}>Add more</span>
                  </div>
                </div>
              )}

              {images.length === 0 && (
                <div style={{ textAlign: 'center', fontSize: 12, color: '#4b5563' }}>
                  Screenshots are optional — you can add them later from the trade detail view.
                </div>
              )}

              <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={handleFileInput} />
            </div>
          )}

          {/* STEP 6 — Notes */}
          {step === 6 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={FIELD}>
                <label style={LABEL}>Trade Reason</label>
                <textarea
                  style={{ ...INPUT, minHeight: 90, resize: 'vertical' }}
                  placeholder="Why did you take this trade? What was your thesis?"
                  value={form.reason}
                  onChange={e => set('reason', e.target.value)}
                />
              </div>
              <div style={FIELD}>
                <label style={LABEL}>Notes & Observations</label>
                <textarea
                  style={{ ...INPUT, minHeight: 90, resize: 'vertical' }}
                  placeholder="What happened during the trade? What did you learn?"
                  value={form.notes}
                  onChange={e => set('notes', e.target.value)}
                />
              </div>

              {/* Final summary before saving */}
              <div style={{
                background: '#0a0c14', border: '1px solid #1a1f2e',
                borderRadius: 14, padding: '18px 20px',
              }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 14 }}>
                  Trade Summary
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                  {[
                    { label: 'Symbol', value: form.symbol || '—' },
                    { label: 'Direction', value: form.direction },
                    { label: 'P/L', value: form.pnl ? (pnlNum >= 0 ? '+' : '') + '$' + Math.abs(pnlNum).toFixed(2) : '—' },
                    { label: 'R:R', value: form.rrRatio ? form.rrRatio + 'R' : '—' },
                    { label: 'Session', value: form.session },
                    { label: 'Screenshots', value: images.length + ' uploaded' },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div style={{ fontSize: 10, color: '#4b5563', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 3 }}>{label}</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#e5e7eb' }}>{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* ── Footer Navigation ── */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 28px', borderTop: '1px solid #1a1f2e', flexShrink: 0,
          background: '#080a10',
        }}>
          <button
            onClick={step === 1 ? onClose : prevStep}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '10px 18px', borderRadius: 10, fontSize: 13, fontWeight: 600,
              background: 'transparent', border: '1px solid #1f2937',
              color: '#9ca3af', cursor: 'pointer',
            }}
          >
            <ChevronLeft size={15} />
            {step === 1 ? 'Cancel' : 'Back'}
          </button>

          <div style={{ display: 'flex', gap: 6 }}>
            {STEPS.map(s => (
              <div key={s.id} style={{
                width: step === s.id ? 20 : 6, height: 6, borderRadius: 3,
                background: step === s.id ? '#f97316' : step > s.id ? '#4b5563' : '#1f2937',
                transition: 'all 0.2s',
              }} />
            ))}
          </div>

          {step < STEPS.length ? (
            <button onClick={nextStep} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '10px 20px', borderRadius: 10, fontSize: 13, fontWeight: 600,
              background: '#f97316', border: 'none', color: '#000', cursor: 'pointer',
            }}>
              Next <ChevronRight size={15} />
            </button>
          ) : (
            <button onClick={handleSubmit} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '10px 22px', borderRadius: 10, fontSize: 13, fontWeight: 700,
              background: 'linear-gradient(135deg, #f97316, #ea580c)',
              border: 'none', color: '#fff', cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(249,115,22,0.35)',
            }}>
              <Check size={15} /> Save Trade
            </button>
          )}
        </div>

      </div>
    </div>
  );
}