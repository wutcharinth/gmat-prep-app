import React, { useRef, useState } from 'react';
import {
  BarChart3,
  Brain,
  Camera,
  FileText,
  Image as ImageIcon,
  Send,
  Sparkles,
  Trash2,
  X,
  Zap
} from 'lucide-react';
import type { LanguageMode, TutorMessage } from '../types/gmat';
import { VoiceButton } from '../components/VoiceButton';

interface TutorViewProps {
  languageMode: LanguageMode;
  history: TutorMessage[];
  onAddMessage: (msg: TutorMessage) => void;
  onClearHistory: () => void;
}

const QUICK_PROMPTS: {
  icon: 'zap' | 'brain' | 'chart';
  labelTh: string;
  labelEn: string;
  text: string;
}[] = [
  {
    icon: 'zap',
    labelTh: 'สรุปสูตรลัด Number Properties',
    labelEn: 'Number Properties 705+ Shortcuts',
    text: 'ช่วยสรุปสูตรลัดและกับดักที่คนไทยมักพลาดในบท Number Properties & Remainders สำหรับเป้า 675-705+ แบบเข้าใจง่าย'
  },
  {
    icon: 'brain',
    labelTh: 'วิธีทำ CR Assumption (Negation Test)',
    labelEn: 'CR Negation Test Walkthrough',
    text: 'อธิบายวิธีใช้ Negation Test สำหรับโจทย์ Critical Reasoning Necessary Assumption พร้อมตัวอย่างสั้น ๆ'
  },
  {
    icon: 'chart',
    labelTh: 'เลี่ยงกับดัก C ใน Data Sufficiency',
    labelEn: 'Avoid the Data Sufficiency C-Trap',
    text: 'สอนเทคนิคเช็ก Data Sufficiency แบบ AD/BCE และวิธีเลี่ยงกับดักข้อ C กับโจทย์ Yes/No'
  }
];

function extractBase64Payload(dataUrl: string): { mime: string; base64: string } | null {
  const match = dataUrl.match(/^data:([^;]+);base64,(.+)$/);
  if (!match) return null;
  return { mime: match[1], base64: match[2] };
}

export const TutorView: React.FC<TutorViewProps> = ({
  languageMode,
  history,
  onAddMessage,
  onClearHistory
}) => {
  const [input, setInput] = useState('');
  const [imageFile, setImageFile] = useState<{ name: string; dataUrl: string } | null>(null);
  const [pdfFile, setPdfFile] = useState<{ name: string; base64: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeModelLabel, setActiveModelLabel] = useState<string>('Gemini 3.8 Flash + 3.5 Flash-Lite OCR');

  const imgInputRef = useRef<HTMLInputElement>(null);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  const englishWelcome = 'What would you like to work on? Send me a GMAT question, a screenshot or a PDF. I can explain the reasoning, compare shortcuts or help you spot a trap.';
  const isThai = languageMode === 'TH_ASSIST';
  const langKey: 'th' | 'en' = languageMode === 'TH_ASSIST' ? 'th' : 'en';

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 6 * 1024 * 1024) {
      window.alert('Please choose an image smaller than 6 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImageFile({ name: file.name, dataUrl: String(reader.result || '') });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handlePdfPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) {
      window.alert('Please choose a PDF smaller than 8 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = extractBase64Payload(String(reader.result || ''));
      if (parsed) {
        setPdfFile({ name: file.name, base64: parsed.base64 });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const sendQuestion = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text && !imageFile && !pdfFile) return;

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text:
        text ||
        (imageFile
          ? isThai
            ? `ช่วยอ่านโจทย์จากรูปภาพและอธิบายทีละขั้น: ${imageFile.name}`
            : `Please OCR and solve this problem photo: ${imageFile.name}`
          : isThai
            ? `ช่วยสรุปและอธิบายไฟล์ PDF: ${pdfFile?.name}`
            : `Please analyze and explain this PDF: ${pdfFile?.name}`),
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

    const parsedImg = sentImage ? extractBase64Payload(sentImage.dataUrl) : null;

    try {
      const resp = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.text,
          languageMode,
          history: history.slice(-6).map((m) => ({ role: m.role, text: m.text })),
          imageBase64: parsedImg?.base64,
          imageMimeType: parsedImg?.mime,
          imageName: sentImage?.name,
          pdfBase64: sentPdf?.base64,
          pdfName: sentPdf?.name
        })
      });
      const data = (await resp.json()) as { reply?: string; modelUsed?: string; audioSummary?: string };
      if (data.modelUsed) {
        setActiveModelLabel(data.modelUsed);
      }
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
          ? 'เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จชั่วคราว กรุณาลองส่งคำถามใหม่อีกครั้งครับ'
          : 'Temporary connection issue—please try sending your question again.',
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
          <h1 className="page-title">{isThai ? 'ติวเตอร์ AI' : 'AI Tutor'}</h1>
          <p className="page-sub">{isThai ? 'ถามคำถามหรือแนบรูปโจทย์และ PDF เพื่อดูวิธีทำทีละขั้น' : 'Ask a question or attach a photo or PDF for a step-by-step explanation.'}</p>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="badge badge-teal">
            <Sparkles size={12} /> {activeModelLabel}
          </span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClearHistory}>
            <Trash2 size={14} /> {isThai ? 'ล้างแชท' : 'Clear'}
          </button>
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="h-scroll-row">
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp.labelEn}
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => sendQuestion(qp.text)}
          >
            {qp.icon === 'zap' ? (
              <Zap size={13} color="var(--teal)" />
            ) : qp.icon === 'brain' ? (
              <Brain size={13} color="var(--blue)" />
            ) : (
              <BarChart3 size={13} color="var(--coral)" />
            )}
            <span>{isThai ? qp.labelTh : qp.labelEn}</span>
          </button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="chat-feed">
          {history.map((msg) => (
            <div key={msg.id} className={`chat-bubble ${msg.role}`}>
              {(msg.imageName || msg.pdfName) && (
                <div style={{ display: 'flex', gap: 6, marginBottom: 6, flexWrap: 'wrap' }}>
                  {msg.imageName && (
                    <span className="badge badge-amber">
                      <Camera size={12} /> {msg.imageName}
                    </span>
                  )}
                  {msg.pdfName && (
                    <span className="badge badge-blue">
                      <FileText size={12} /> {msg.pdfName}
                    </span>
                  )}
                </div>
              )}
              <div>{msg.id === 'welcome-msg' && !isThai ? englishWelcome : msg.text}</div>
              {msg.role === 'assistant' && (
                <div style={{ marginTop: 10 }}>
                  <VoiceButton
                    text={msg.id === 'welcome-msg' && !isThai ? englishWelcome : msg.text}
                    lang={langKey}
                    label={isThai ? 'ฟังเสียงติวเตอร์' : 'Play full reply'}
                  />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="chat-bubble assistant" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={15} color="var(--teal)" />
              <span>{isThai ? 'Gemini AI กำลังอ่านโจทย์และวิเคราะห์ทางลัดระดับ 705+...' : 'Gemini AI is analyzing & preparing your 705+ walkthrough...'}</span>
            </div>
          )}
        </div>

        {/* Attachment Preview */}
        {(imageFile || pdfFile) && (
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            {imageFile && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 10, background: 'var(--amber-soft)' }}>
                <img src={imageFile.dataUrl} alt="Preview" style={{ width: 34, height: 34, objectFit: 'cover', borderRadius: 6 }} />
                <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--amber-ink)' }}>{imageFile.name}</span>
                <button type="button" onClick={() => setImageFile(null)} aria-label="Remove image"><X size={14} /></button>
              </div>
            )}
            {pdfFile && (
              <span className="badge badge-blue" style={{ padding: '6px 10px' }}>
                <FileText size={13} /> {pdfFile.name}
                <button type="button" onClick={() => setPdfFile(null)} style={{ marginLeft: 6 }} aria-label="Remove PDF"><X size={13} /></button>
              </span>
            )}
          </div>
        )}

        {/* Composer */}
        <div className="tutor-composer">
          <input ref={imgInputRef} type="file" accept="image/*" capture="environment" hidden onChange={handleImagePick} />
          <input ref={pdfInputRef} type="file" accept=".pdf" hidden onChange={handlePdfPick} />

          <div className="tutor-attach-row">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => imgInputRef.current?.click()}
              title="Snap or upload a photo of any GMAT problem (Gemini 3.5 Flash-Lite OCR)"
            >
              <ImageIcon size={16} /> {isThai ? 'ถ่ายรูป/อัปโหลดโจทย์' : 'Photo OCR'}
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => pdfInputRef.current?.click()}
              title="Upload a GMAT PDF or Official Guide excerpt"
            >
              <FileText size={16} /> {isThai ? 'อัปโหลด PDF' : 'PDF'}
            </button>
          </div>

          <div className="tutor-input-row">
            <input
              type="text"
              className="input"
              style={{ flex: 1, minWidth: 0 }}
              placeholder={isThai ? 'พิมพ์โจทย์ หรือถามจุดที่ไม่เข้าใจได้เลย...' : 'Paste a GMAT question or ask a follow-up...'}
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
    </div>
  );
};
