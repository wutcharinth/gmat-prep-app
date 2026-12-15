import React, { useRef, useState } from 'react';
import {
  FileText,
  Image as ImageIcon,
  Send,
  Sparkles,
  Trash2,
  X
} from 'lucide-react';
import type { LanguageMode, TutorMessage } from '../types/gmat';
import { VoiceButton } from '../components/VoiceButton';

interface TutorViewProps {
  languageMode: LanguageMode;
  history: TutorMessage[];
  onAddMessage: (msg: TutorMessage) => void;
  onClearHistory: () => void;
}

const QUICK_PROMPTS = [
  {
    labelTh: '⚡ สรุปสูตรลัด Number Properties',
    labelEn: '⚡ Number Properties 705+ Shortcuts',
    text: 'ช่วยสรุปสูตรลัดและกับดักที่คนไทยมักพลาดในบท Number Properties & Remainders สำหรับเป้า 675-705+ แบบเข้าใจง่าย'
  },
  {
    labelTh: '🧠 วิธีทำ CR Assumption ด้วย Negation Test',
    labelEn: '🧠 CR Negation Test Walkthrough',
    text: 'อธิบายวิธีใช้ Negation Test สำหรับโจทย์ Critical Reasoning Necessary Assumption พร้อมตัวอย่างสั้น ๆ'
  },
  {
    labelTh: '📊 เทคนิคทำ Data Sufficiency ไม่ติดกับดัก C',
    labelEn: '📊 Avoid the Data Sufficiency C-Trap',
    text: 'สอนเทคนิคเช็ก Data Sufficiency แบบ AD/BCE และวิธีเลี่ยงกับดักข้อ C กับโจทย์ Yes/No'
  }
];

export const TutorView: React.FC<TutorViewProps> = ({
  languageMode,
  history,
  onAddMessage,
  onClearHistory
}) => {
  const [input, setInput] = useState('');
  const [imageFile, setImageFile] = useState<{ name: string; dataUrl: string } | null>(null);
  const [pdfFile, setPdfFile] = useState<{ name: string; excerpt: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const imgInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  const isThai = languageMode === 'TH_ASSIST';
  const langKey: 'th' | 'en' = languageMode === 'TH_ASSIST' ? 'th' : 'en';

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImageFile({ name: file.name, dataUrl: String(reader.result || '') });
    };
    reader.readAsDataURL(file);
  };

  const handlePdfPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      // Extract readable ASCII/UTF-8 text snippets safely for lightweight PDF/TXT analysis
      const raw = String(reader.result || '');
      const printable = raw.replace(/[^\x20-\x7E\u0E00-\u0E7F\n]/g, ' ').replace(/\s+/g, ' ').trim();
      setPdfFile({
        name: file.name,
        excerpt: printable.slice(0, 1800) || `Uploaded PDF document: ${file.name}`
      });
    };
    reader.readAsText(file);
  };

  const sendQuestion = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text && !imageFile && !pdfFile) return;

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: text || (imageFile ? `ช่วยอธิบายโจทย์จากรูปภาพ: ${imageFile.name}` : `ช่วยสรุปและอธิบายไฟล์ PDF: ${pdfFile?.name}`),
      imageName: imageFile?.name,
      pdfName: pdfFile?.name,
      timestamp: Date.now()
    };
    onAddMessage(userMsg);
    setInput('');
    const sentImage = imageFile;
    const sentPdf = pdfFile;
    setImageFile(null);
    setPdfFile(null);
    setLoading(true);

    try {
      const resp = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.text,
          languageMode,
          hasImage: Boolean(sentImage),
          imageName: sentImage?.name,
          pdfName: sentPdf?.name,
          pdfExcerpt: sentPdf?.excerpt
        })
      });
      const data = (await resp.json()) as { reply?: string; audioSummary?: string };
      onAddMessage({
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.reply ?? 'ขออภัยครับ ระบบไม่สามารถตอบได้ในขณะนี้ ลองส่งคำถามใหม่อีกครั้งนะครับ',
        audioText: data.audioSummary ?? data.reply,
        timestamp: Date.now()
      });
    } catch {
      onAddMessage({
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: isThai
          ? 'วิเคราะห์โจทย์เบื้องต้น:\n1. แยกสิ่งที่โจทย์กำหนด (Given) และสิ่งที่โจทย์ถาม (Target) ให้ชัด\n2. เช็กเงื่อนไขพิเศษเช่น จำนวนเต็ม / ค่าบวก-ลบ / หน่วยเวลา\n3. ลองแทนค่าตัวเลขง่าย ๆ หรือใช้การตัดช้อยส์ก่อนตั้งสมการยาวครับ'
          : 'Structured GMAT Approach:\n1. Separate Given constraints from the exact Target question.\n2. Check integer/sign/unit traps.\n3. Try backsolving or smart numbers before heavy algebra.',
        timestamp: Date.now()
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="page-title">{isThai ? 'ติวเตอร์แชท AI 24 ชม. & ผู้ช่วยอ่านไฟล์ PDF' : '24/7 AI Chat Tutor & PDF / Photo Solver'}</h1>
          <p className="page-sub">
            {isThai
              ? 'ส่งรูปโจทย์ (เหมือนแชท LINE) หรืออัปโหลดไฟล์ PDF ชีทเรียน เพื่อรับเฉลยทีละขั้นพร้อมเสียงพากย์ ElevenLabs'
              : 'LINE-style mobile tutor: upload problem photos or GMAT PDFs for bilingual step-by-step breakdowns and voice explanations.'}
          </p>
        </div>

        <button type="button" className="btn btn-secondary btn-sm" onClick={onClearHistory}>
          <Trash2 size={14} /> {isThai ? 'ล้างแชท' : 'Clear Chat'}
        </button>
      </div>

      {/* Quick Prompt Chips */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp.labelEn}
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => sendQuestion(qp.text)}
          >
            {isThai ? qp.labelTh : qp.labelEn}
          </button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="chat-feed">
          {history.map((msg) => (
            <div key={msg.id} className={`chat-bubble ${msg.role}`}>
              {(msg.imageName || msg.pdfName) && (
                <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                  {msg.imageName && <span className="badge badge-amber">📷 {msg.imageName}</span>}
                  {msg.pdfName && <span className="badge badge-blue">📄 {msg.pdfName}</span>}
                </div>
              )}
              <div>{msg.text}</div>
              {msg.role === 'assistant' && (
                <div style={{ marginTop: 10 }}>
                  <VoiceButton
                    text={msg.audioText ?? msg.text}
                    lang={langKey}
                    label={isThai ? 'ฟังเสียงติวเตอร์' : 'Listen Reply'}
                  />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="chat-bubble assistant" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={15} color="var(--teal)" />
              <span>{isThai ? 'ติวเตอร์กำลังวิเคราะห์โจทย์และเตรียมทางลัดให้...' : 'Analyzing problem & preparing 705+ shortcut...'}</span>
            </div>
          )}
        </div>

        {/* Attachment Preview */}
        {(imageFile || pdfFile) && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {imageFile && (
              <span className="badge badge-amber" style={{ padding: '5px 10px' }}>
                📷 {imageFile.name}
                <button type="button" onClick={() => setImageFile(null)} style={{ marginLeft: 6 }}><X size={13} /></button>
              </span>
            )}
            {pdfFile && (
              <span className="badge badge-blue" style={{ padding: '5px 10px' }}>
                📄 {pdfFile.name}
                <button type="button" onClick={() => setPdfFile(null)} style={{ marginLeft: 6 }}><X size={13} /></button>
              </span>
            )}
          </div>
        )}

        {/* Composer */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <input ref={imgInputRef} type="file" accept="image/*" hidden onChange={handleImagePick} />
          <input ref={pdfInputRef} type="file" accept=".pdf,.txt,.md" hidden onChange={handlePdfPick} />

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => imgInputRef.current?.click()}
            title="Upload / snap photo of a GMAT question"
          >
            <ImageIcon size={16} /> {isThai ? 'รูปโจทย์' : 'Photo'}
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => pdfInputRef.current?.click()}
            title="Upload GMAT PDF or Official Guide excerpt"
          >
            <FileText size={16} /> PDF
          </button>

          <input
            type="text"
            className="input"
            style={{ flex: 1, minWidth: 200 }}
            placeholder={isThai ? 'พิมพ์โจทย์ หรือถามจุดที่ไม่เข้าใจได้เลย (ไทย/อังกฤษ)...' : 'Paste a GMAT question or ask a follow-up (EN/TH)...'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendQuestion();
              }
            }}
          />

          <button
            type="button"
            className="btn btn-primary"
            disabled={loading || (!input.trim() && !imageFile && !pdfFile)}
            onClick={() => sendQuestion()}
          >
            <Send size={15} /> {isThai ? 'ส่ง' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  );
};
