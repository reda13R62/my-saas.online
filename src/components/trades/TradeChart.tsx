'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { Download, Maximize2, Plus, X, Upload, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { getSelectedTrade } from '@/lib/trade-store';

interface UploadedImage {
  id: string;
  url: string;
  name: string;
}

export default function TradeScreenshot() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Load screenshots from selected trade
  useEffect(() => {
    const loadFromTrade = () => {
      const trade = getSelectedTrade();
      if (trade.screenshots && trade.screenshots.length > 0) {
        setImages(trade.screenshots.map((dataUrl, i) => ({
          id: `trade-${i}`,
          url: dataUrl,
          name: `Screenshot ${i + 1}`,
        })));
        setActiveIdx(0);
      } else {
        setImages([]);
        setActiveIdx(0);
      }
    };
    loadFromTrade();
    window.addEventListener('trade-selected', loadFromTrade);
    return () => window.removeEventListener('trade-selected', loadFromTrade);
  }, []);

  const activeImage = images[activeIdx] ?? null;

  const addImages = useCallback((files: FileList) => {
    const newImages: UploadedImage[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) continue;
      newImages.push({
        id: `${Date.now()}-${i}`,
        url: URL.createObjectURL(file),
        name: file.name.replace(/\.[^.]+$/, ''),
      });
    }
    if (newImages.length === 0) return;
    setImages(prev => {
      const updated = [...prev, ...newImages];
      if (prev.length === 0) setActiveIdx(0);
      return updated;
    });
  }, []);

  const removeImage = useCallback((idx: number) => {
    setImages(prev => {
      const next = prev.filter((_, i) => i !== idx);
      if (activeIdx >= next.length) setActiveIdx(Math.max(0, next.length - 1));
      else if (idx < activeIdx) setActiveIdx(activeIdx - 1);
      return next;
    });
  }, [activeIdx]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) { addImages(e.target.files); e.target.value = ''; }
  }, [addImages]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files?.length) addImages(e.dataTransfer.files);
  }, [addImages]);

  const handleDownload = useCallback(() => {
    if (!activeImage) return;
    const a = document.createElement('a');
    a.href = activeImage.url;
    a.download = activeImage.name;
    a.click();
  }, [activeImage]);

  const goPrev = () => { if (activeIdx > 0) setActiveIdx(activeIdx - 1); };
  const goNext = () => { if (activeIdx < images.length - 1) setActiveIdx(activeIdx + 1); };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', background: '#0D1117' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 18px', borderBottom: '1px solid #1f2937', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ImageIcon size={14} color="#f97316" />
          </div>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#ffffff' }}>Trade Screenshot</span>
          {images.length > 0 && (
            <span style={{ fontSize: 11, color: '#9ca3af', fontWeight: 500, background: '#1a1d2e', padding: '1px 8px', borderRadius: 4 }}>
              {activeIdx + 1} / {images.length}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button onClick={handleDownload} disabled={!activeImage} style={{ width: 32, height: 32, borderRadius: 8, background: activeImage ? 'rgba(255,255,255,0.04)' : 'transparent', border: activeImage ? '1px solid #2a2d3a' : '1px solid transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: activeImage ? 'pointer' : 'default', opacity: activeImage ? 1 : 0.2 }}>
            <Download size={14} color="#9ca3af" />
          </button>
          <button onClick={() => { if (activeImage) setLightboxOpen(true); }} disabled={!activeImage} style={{ width: 32, height: 32, borderRadius: 8, background: activeImage ? 'rgba(249,115,22,0.1)' : 'transparent', border: activeImage ? '1px solid rgba(249,115,22,0.25)' : '1px solid transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: activeImage ? 'pointer' : 'default', opacity: activeImage ? 1 : 0.2 }}>
            <Maximize2 size={14} color="#f97316" />
          </button>
        </div>
      </div>

      {/* Main image */}
      <div
        style={{ flex: 1, minHeight: 0, margin: '12px 18px 6px 18px', borderRadius: 10, overflow: 'hidden', position: 'relative', border: activeImage ? '1px solid #1f2937' : '1.5px dashed rgba(249,115,22,0.2)', background: activeImage ? '#0a0b0f' : 'rgba(249,115,22,0.02)', cursor: activeImage ? 'pointer' : 'default' }}
        onDragOver={e => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; }}
        onDrop={handleDrop}
        onClick={() => { if (activeImage) setLightboxOpen(true); }}
      >
        {activeImage ? (
          <>
            <img src={activeImage.url} alt={activeImage.name} style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', padding: 4, boxSizing: 'border-box' }} />
            {images.length > 1 && (
              <>
                {activeIdx > 0 && (
                  <button onClick={e => { e.stopPropagation(); goPrev(); }} style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', width: 30, height: 30, borderRadius: 8, background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#d1d5db' }}>
                    <ChevronLeft size={16} />
                  </button>
                )}
                {activeIdx < images.length - 1 && (
                  <button onClick={e => { e.stopPropagation(); goNext(); }} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', width: 30, height: 30, borderRadius: 8, background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#d1d5db' }}>
                    <ChevronRight size={16} />
                  </button>
                )}
              </>
            )}
            <div style={{ position: 'absolute', bottom: 8, left: 8, padding: '2px 10px', borderRadius: 6, background: 'rgba(0,0,0,0.65)', fontSize: 11, color: '#9ca3af' }}>
              {activeImage.name}
            </div>
          </>
        ) : (
          <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.03))', border: '1px solid rgba(249,115,22,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Upload size={28} color="#f97316" style={{ opacity: 0.7 }} />
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#9ca3af', marginBottom: 4 }}>No screenshot yet</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>Drop your trade screenshot here or click to browse</div>
            </div>
            <button onClick={e => { e.stopPropagation(); fileRef.current?.click(); }} style={{ padding: '8px 22px', borderRadius: 8, background: 'linear-gradient(135deg, #f97316, #ea580c)', border: 'none', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              Upload Screenshot
            </button>
          </div>
        )}
      </div>

      {/* Thumbnails */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 18px 12px 18px', flexShrink: 0, overflowX: 'auto' }}>
        {images.map((img, idx) => (
          <div key={img.id} onClick={() => setActiveIdx(idx)} style={{ position: 'relative', width: 72, height: 52, borderRadius: 8, overflow: 'hidden', flexShrink: 0, border: idx === activeIdx ? '2px solid #f97316' : '1px solid #1e2130', cursor: 'pointer', opacity: idx === activeIdx ? 1 : 0.6, transform: idx === activeIdx ? 'scale(1.05)' : 'scale(1)', transition: 'all 0.2s' }}>
            <img src={img.url} alt={img.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <button onClick={e => { e.stopPropagation(); removeImage(idx); }} style={{ position: 'absolute', top: 2, right: 2, width: 16, height: 16, borderRadius: '50%', background: 'rgba(0,0,0,0.75)', border: 'none', color: '#d1d5db', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <X size={8} />
            </button>
          </div>
        ))}
        <div onClick={() => fileRef.current?.click()} style={{ width: 72, height: 52, borderRadius: 8, flexShrink: 0, border: '1.5px dashed rgba(249,115,22,0.2)', background: 'rgba(249,115,22,0.02)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3, cursor: 'pointer' }}>
          <Plus size={16} color="#f97316" style={{ opacity: 0.6 }} />
          <span style={{ fontSize: 9, color: '#6b7280', fontWeight: 500 }}>Add</span>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && activeImage && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }} onClick={() => setLightboxOpen(false)}>
          <button onClick={() => setLightboxOpen(false)} style={{ position: 'absolute', top: 20, right: 24, width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#d1d5db' }}>
            <X size={20} />
          </button>
          {activeIdx > 0 && (
            <button onClick={e => { e.stopPropagation(); setActiveIdx(activeIdx - 1); }} style={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#d1d5db' }}>
              <ChevronLeft size={22} />
            </button>
          )}
          <img src={activeImage.url} alt={activeImage.name} onClick={e => e.stopPropagation()} style={{ maxWidth: '85vw', maxHeight: '82vh', objectFit: 'contain', borderRadius: 12, boxShadow: '0 8px 80px rgba(0,0,0,0.7)' }} />
          {activeIdx < images.length - 1 && (
            <button onClick={e => { e.stopPropagation(); setActiveIdx(activeIdx + 1); }} style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#d1d5db' }}>
              <ChevronRight size={22} />
            </button>
          )}
        </div>
      )}

      <input ref={fileRef} type="file" accept="image/*" multiple style={{ display: 'none' }} onChange={handleFileInput} />
    </div>
  );
}