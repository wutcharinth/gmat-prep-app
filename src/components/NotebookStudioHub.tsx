import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Film,
  Gauge,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Loader2,
  Network,
  RefreshCw,
  RotateCcw,
  Share2,
  Shuffle,
  Sparkles,
  Square,
  Upload,
  X,
  XCircle,
  Zap
} from 'lucide-react';
import type { LanguageMode } from '../types/gmat';
import { MathText } from './MathText';
import {
  getPlaybackSpeed,
  PLAYBACK_SPEEDS,
  setPlaybackSpeed,
  subscribeVoicePrefs,
  type PlaybackSpeed
} from '../utils/voice';

export type StudioArtifactType = 'video' | 'quiz' | 'flashcards' | 'infographic' | 'mindmap' | 'slides';

interface StudioItemMeta {
  type: StudioArtifactType;
  key: string;
  title: string;
  filename: string;
  contentType: string;
  sizeBytes: number;
  chunkCount: number;
  uploadedAt: number;
}

type QuizKind = 'multiple_choice' | 'multiple_select' | 'fill_in_the_blank' | 'short_answer';

interface NormalizedQuizQuestion {
  kind: QuizKind;
  question: string;
  hint?: string;
  options: { text: string; isCorrect: boolean; rationale?: string }[];
  bestAnswer?: string;
  acceptableAnswers?: string[];
  modelAnswer?: string;
  rationale?: string;
}

interface NormalizedFlashcard {
  front: string;
  back: string;
}

interface MindMapNode {
  name: string;
  children?: MindMapNode[];
}

interface NotebookStudioHubProps {
  languageMode: LanguageMode;
  initialSection?: StudioArtifactType | null;
}

interface StructuredVisualExplanation {
  goal?: string;
  visualDiagram?: string;
  steps?: { title: string; equation?: string; detail: string }[];
  shortcut?: string;
  trap?: string;
}

const PACK_ORDER: readonly string[] = ['master-overview', 'quant-pack', 'verbal-pack', 'di-pack'];

const PACK_LABELS: Record<string, { th: string; en: string }> = {
  'master-overview': { th: 'GMAT Focus 705+ ภาพรวมทั้งหมด', en: 'GMAT Focus 705+ Master Pack' },
  'quant-pack': { th: 'Quantitative Reasoning (5 บท)', en: 'Quantitative Reasoning Pack' },
  'verbal-pack': { th: 'Verbal Reasoning (CR + RC)', en: 'Verbal Reasoning Pack' },
  'di-pack': { th: 'Data Insights (DS + MSR + TA/GI/TPA)', en: 'Data Insights Pack' }
};

function labelForPack(key: string, fallbackTitle: string, isThai: boolean): string {
  const hit = PACK_LABELS[key];
  if (hit) return isThai ? hit.th : hit.en;
  return fallbackTitle || key;
}

function normalizeQuizPayload(raw: unknown): NormalizedQuizQuestion[] {
  const obj = raw as Record<string, unknown> | unknown[];
  const list: unknown[] = Array.isArray(obj)
    ? obj
    : Array.isArray((obj as Record<string, unknown>)?.questions)
      ? ((obj as Record<string, unknown>).questions as unknown[])
      : Array.isArray((obj as Record<string, unknown>)?.quiz)
        ? ((obj as Record<string, unknown>).quiz as unknown[])
        : [];

  return list
    .map((entry): NormalizedQuizQuestion | null => {
      const q = entry as Record<string, unknown>;
      const questionText = String(q.question || q.prompt || q.stem || '').trim();
      if (!questionText) return null;
      const rawType = String(q.type || '').toLowerCase();
      const hint = q.hint ? String(q.hint) : undefined;

      // Format A: NotebookLM native multiple_choice / multiple_select
      if (Array.isArray(q.answerOptions)) {
        const options = q.answerOptions
          .map((o) => {
            const opt = o as Record<string, unknown>;
            return {
              text: String(opt.text || opt.option || '').trim(),
              isCorrect: Boolean(opt.isCorrect ?? opt.correct),
              rationale: opt.rationale ? String(opt.rationale) : opt.explanation ? String(opt.explanation) : undefined
            };
          })
          .filter((o) => o.text.length > 0);
        if (options.length >= 2) {
          const correctTotal = options.filter((o) => o.isCorrect).length;
          const kind: QuizKind =
            rawType === 'multiple_select' || correctTotal > 1 ? 'multiple_select' : 'multiple_choice';
          return { kind, question: questionText, hint, options };
        }
      }

      // Format B: NotebookLM fill_in_the_blank
      if (rawType === 'fill_in_the_blank' || typeof q.bestAnswer === 'string') {
        const bestAnswer = String(q.bestAnswer || '').trim();
        const acceptableAnswers = Array.isArray(q.acceptableAnswers)
          ? q.acceptableAnswers.map((a) => String(a).trim()).filter(Boolean)
          : bestAnswer
            ? [bestAnswer]
            : [];
        if (bestAnswer || acceptableAnswers.length > 0) {
          return {
            kind: 'fill_in_the_blank',
            question: questionText,
            hint,
            options: [],
            bestAnswer: bestAnswer || acceptableAnswers[0],
            acceptableAnswers,
            rationale: q.rationale ? String(q.rationale) : undefined
          };
        }
      }

      // Format C: NotebookLM short_answer
      if (rawType === 'short_answer' || (q.grading && typeof q.grading === 'object')) {
        const grading = (q.grading || {}) as Record<string, unknown>;
        const modelAnswer = String(grading.modelAnswer || q.modelAnswer || q.answer || '').trim();
        const rationale = grading.rationale
          ? String(grading.rationale)
          : q.rationale
            ? String(q.rationale)
            : undefined;
        if (modelAnswer || rationale) {
          return {
            kind: 'short_answer',
            question: questionText,
            hint,
            options: [],
            modelAnswer,
            rationale
          };
        }
      }

      // Format D: Generic { options: string[], answer / correctIndex, explanation }
      if (Array.isArray(q.options)) {
        const correctVal = q.correctIndex ?? q.answerIndex ?? q.answer;
        const explanation = q.explanation ? String(q.explanation) : undefined;
        const options = q.options.map((optRaw, idx) => {
          const text = typeof optRaw === 'string' ? optRaw : String((optRaw as Record<string, unknown>)?.text || '');
          const isCorrect =
            typeof correctVal === 'number'
              ? idx === correctVal
              : typeof correctVal === 'string'
                ? text === correctVal || String.fromCharCode(65 + idx) === correctVal.trim().toUpperCase()
                : Boolean((optRaw as Record<string, unknown>)?.isCorrect);
          return { text, isCorrect, rationale: isCorrect ? explanation : undefined };
        });
        if (options.length >= 2) {
          return { kind: 'multiple_choice', question: questionText, hint, options };
        }
      }
      return null;
    })
    .filter((x): x is NormalizedQuizQuestion => x !== null);
}

function normalizeFlashcardsPayload(raw: unknown): NormalizedFlashcard[] {
  const obj = raw as Record<string, unknown> | unknown[];
  const list: unknown[] = Array.isArray(obj)
    ? obj
    : Array.isArray((obj as Record<string, unknown>)?.cards)
      ? ((obj as Record<string, unknown>).cards as unknown[])
      : Array.isArray((obj as Record<string, unknown>)?.flashcards)
        ? ((obj as Record<string, unknown>).flashcards as unknown[])
        : [];

  return list
    .map((entry) => {
      const c = entry as Record<string, unknown>;
      const front = String(c.front || c.question || c.term || c.prompt || '').trim();
      const back = String(c.back || c.answer || c.definition || c.explanation || '').trim();
      if (!front || !back) return null;
      return { front, back };
    })
    .filter((x): x is NormalizedFlashcard => x !== null);
}

function normalizeMindMap(raw: unknown): MindMapNode | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const root = (obj.mind_map || obj.mindMap || obj.root || obj) as Record<string, unknown>;
  const convert = (node: unknown): MindMapNode | null => {
    if (!node || typeof node !== 'object') return null;
    const n = node as Record<string, unknown>;
    const name = String(n.name || n.title || n.label || n.text || '').trim();
    if (!name) return null;
    const rawChildren = Array.isArray(n.children) ? n.children : Array.isArray(n.nodes) ? n.nodes : [];
    const children = rawChildren.map(convert).filter((c): c is MindMapNode => c !== null);
    return { name, children: children.length > 0 ? children : undefined };
  };
  return convert(root);
}

const MindMapBranch: React.FC<{ node: MindMapNode; depth?: number; expandAll: boolean }> = ({
  node,
  depth = 0,
  expandAll
}) => {
  const [open, setOpen] = useState(depth < 2);
  useEffect(() => {
    setOpen(expandAll || depth === 0);
  }, [expandAll, depth]);

  const hasChildren = Boolean(node.children && node.children.length > 0);
  const colors = ['#0D9488', '#2563EB', '#EA580C', '#7C3AED'];
  const accent = colors[depth % colors.length];

  return (
    <div style={{ marginLeft: depth === 0 ? 0 : 18, marginTop: depth === 0 ? 0 : 6 }}>
      <div
        onClick={() => hasChildren && setOpen((v) => !v)}
        role={hasChildren ? 'button' : undefined}
        tabIndex={hasChildren ? 0 : undefined}
        onKeyDown={(e) => {
          if (hasChildren && (e.key === 'Enter' || e.key === ' ')) setOpen((v) => !v);
        }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 7,
          padding: depth === 0 ? '9px 14px' : '6px 11px',
          borderRadius: 11,
          background: depth === 0 ? 'var(--navy)' : 'var(--surface)',
          color: depth === 0 ? '#FFFFFF' : 'var(--ink)',
          border: `1.5px solid ${depth === 0 ? 'var(--teal)' : `${accent}55`}`,
          cursor: hasChildren ? 'pointer' : 'default',
          fontSize: depth === 0 ? 14 : 13,
          fontWeight: depth <= 1 ? 700 : 500
        }}
      >
        {hasChildren && (
          open ? <ChevronDown size={14} color={depth === 0 ? '#5EEAD4' : accent} /> : <ChevronRight size={14} color={depth === 0 ? '#5EEAD4' : accent} />
        )}
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: accent, flexShrink: 0 }} />
        <MathText text={node.name} />
      </div>

      {hasChildren && open && (
        <div style={{ borderLeft: `2px dashed ${accent}40`, paddingLeft: 4, marginLeft: 10 }}>
          {node.children!.map((child, idx) => (
            <MindMapBranch key={`${child.name}-${idx}`} node={child} depth={depth + 1} expandAll={expandAll} />
          ))}
        </div>
      )}
    </div>
  );
};

export const NotebookStudioHub: React.FC<NotebookStudioHubProps> = ({
  languageMode,
  initialSection = null
}) => {
  const isThai = languageMode === 'TH_ASSIST';
  const [section, setSection] = useState<StudioArtifactType>(initialSection || 'video');
  const [items, setItems] = useState<StudioItemMeta[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [speed, setSpeed] = useState<PlaybackSpeed>(() => getPlaybackSpeed());
  const [copiedShare, setCopiedShare] = useState(false);

  // Active selected item per section
  const [activeKey, setActiveKey] = useState<string>('master-overview');

  // Interactive Quiz state (supports multiple_choice, multiple_select, fill_in_the_blank, short_answer)
  const [quizData, setQuizData] = useState<NormalizedQuizQuestion[]>([]);
  const [quizLoading, setQuizLoading] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [multiDraft, setMultiDraft] = useState<Record<number, number[]>>({});
  const [multiSubmitted, setMultiSubmitted] = useState<Record<number, boolean>>({});
  const [blankDraft, setBlankDraft] = useState<Record<number, string>>({});
  const [blankSubmitted, setBlankSubmitted] = useState<Record<number, boolean>>({});
  const [shortGrade, setShortGrade] = useState<Record<number, 'shown' | 'correct' | 'review'>>({});
  const [quizShowHint, setQuizShowHint] = useState<Record<number, boolean>>({});
  const [quizRevealed, setQuizRevealed] = useState<Record<number, boolean>>({});
  const [visualExplains, setVisualExplains] = useState<Record<number, StructuredVisualExplanation>>({});
  const [visualLoading, setVisualLoading] = useState<Record<number, boolean>>({});

  // Interactive Flashcards state
  const [cards, setCards] = useState<NormalizedFlashcard[]>([]);
  const [cardsLoading, setCardsLoading] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState<Record<number, boolean>>({});

  // Mind Map state
  const [mindMap, setMindMap] = useState<MindMapNode | null>(null);
  const [mindMapLoading, setMindMapLoading] = useState(false);
  const [expandAllNodes, setExpandAllNodes] = useState(true);

  // Infographic lightbox
  const [zoomImageUrl, setZoomImageUrl] = useState<string | null>(null);

  // Manual upload state
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    return subscribeVoicePrefs(() => {
      const next = getPlaybackSpeed();
      setSpeed(next);
      if (videoRef.current) videoRef.current.playbackRate = next;
    });
  }, []);

  const refreshList = () => {
    setLoadingList(true);
    fetch('/api/studio-media?list=1', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d: { items?: StudioItemMeta[] }) => {
        setItems(d.items || []);
      })
      .catch(() => {})
      .finally(() => setLoadingList(false));
  };

  useEffect(() => {
    refreshList();
  }, []);

  const itemsByType = useMemo(() => {
    const grouped: Record<StudioArtifactType, StudioItemMeta[]> = {
      video: [],
      quiz: [],
      flashcards: [],
      infographic: [],
      mindmap: [],
      slides: []
    };
    items.forEach((it) => {
      if (grouped[it.type]) grouped[it.type].push(it);
    });
    const orderRank = (k: string) => {
      const idx = PACK_ORDER.indexOf(k);
      return idx === -1 ? 99 : idx;
    };
    (Object.keys(grouped) as StudioArtifactType[]).forEach((t) => {
      grouped[t].sort((a, b) => orderRank(a.key) - orderRank(b.key) || a.key.localeCompare(b.key));
    });
    return grouped;
  }, [items]);

  const currentTypeItems = itemsByType[section] || [];
  const activeItem =
    currentTypeItems.find((x) => x.key === activeKey) || currentTypeItems[0] || null;

  // Ensure video player immediately loads new stream whenever user switches pack
  useEffect(() => {
    if (section === 'video' && videoRef.current) {
      videoRef.current.load();
      videoRef.current.playbackRate = speed;
    }
  }, [section, activeItem?.key, activeItem?.uploadedAt, speed]);

  const resetQuizState = () => {
    setQuizAnswers({});
    setMultiDraft({});
    setMultiSubmitted({});
    setBlankDraft({});
    setBlankSubmitted({});
    setShortGrade({});
    setQuizShowHint({});
    setQuizRevealed({});
  };

  const requestVisualSolution = async (qIdx: number, q: NormalizedQuizQuestion) => {
    if (visualLoading[qIdx] || visualExplains[qIdx]) return;
    setVisualLoading((prev) => ({ ...prev, [qIdx]: true }));
    try {
      const correctSummary =
        q.kind === 'fill_in_the_blank'
          ? q.bestAnswer || ''
          : q.kind === 'short_answer'
            ? q.modelAnswer || ''
            : q.options
                .map((o, i) => `${String.fromCharCode(65 + i)}. ${o.text}${o.isCorrect ? ' [CORRECT]' : ''}`)
                .join('\n');
      const rationaleNote =
        q.rationale ||
        q.options
          .filter((o) => o.isCorrect && o.rationale)
          .map((o) => o.rationale)
          .join(' ');
      const payload = `Question:\n${q.question}\n\nChoices / Answer:\n${correctSummary}\n\nReference Rationale:\n${rationaleNote}`;

      const resp = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: payload,
          languageMode,
          structuredExplain: true
        })
      });
      if (resp.ok) {
        const data = (await resp.json()) as { structured?: StructuredVisualExplanation };
        if (data.structured) {
          setVisualExplains((prev) => ({ ...prev, [qIdx]: data.structured! }));
        }
      }
    } catch {
      // ignore network failure
    } finally {
      setVisualLoading((prev) => ({ ...prev, [qIdx]: false }));
    }
  };

  // Fetch JSON payload when switching Quiz / Flashcards / MindMap item
  useEffect(() => {
    if (!activeItem) {
      setQuizData([]);
      setCards([]);
      setMindMap(null);
      return;
    }

    const url = `/api/studio-media?type=${encodeURIComponent(activeItem.type)}&key=${encodeURIComponent(activeItem.key)}&v=${activeItem.uploadedAt || 1}`;
    let alive = true;

    if (activeItem.type === 'quiz') {
      setQuizLoading(true);
      resetQuizState();
      setVisualExplains({});
      setVisualLoading({});
      fetch(url)
        .then((r) => r.json())
        .then((data) => {
          if (alive) setQuizData(normalizeQuizPayload(data));
        })
        .catch(() => {
          if (alive) setQuizData([]);
        })
        .finally(() => {
          if (alive) setQuizLoading(false);
        });
    } else if (activeItem.type === 'flashcards') {
      setCardsLoading(true);
      setCardIndex(0);
      setFlipped(false);
      setMasteredCards({});
      fetch(url)
        .then((r) => r.json())
        .then((data) => {
          if (alive) setCards(normalizeFlashcardsPayload(data));
        })
        .catch(() => {
          if (alive) setCards([]);
        })
        .finally(() => {
          if (alive) setCardsLoading(false);
        });
    } else if (activeItem.type === 'mindmap') {
      setMindMapLoading(true);
      fetch(url)
        .then((r) => r.json())
        .then((data) => {
          if (alive) setMindMap(normalizeMindMap(data));
        })
        .catch(() => {
          if (alive) setMindMap(null);
        })
        .finally(() => {
          if (alive) setMindMapLoading(false);
        });
    }

    return () => {
      alive = false;
    };
  }, [activeItem?.type, activeItem?.key, activeItem?.uploadedAt]);

  const handleManualUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      const targetKey = activeKey || 'master-overview';
      const chunkSize = 8 * 1024 * 1024;
      if (file.size <= 15 * 1024 * 1024) {
        const form = new FormData();
        form.append('file', file);
        await fetch(
          `/api/studio-media?type=${encodeURIComponent(section)}&key=${encodeURIComponent(targetKey)}&title=${encodeURIComponent(file.name)}`,
          { method: 'POST', body: form }
        );
      } else {
        const totalChunks = Math.ceil(file.size / chunkSize);
        for (let i = 0; i < totalChunks; i++) {
          const slice = file.slice(i * chunkSize, Math.min(file.size, (i + 1) * chunkSize));
          await fetch(
            `/api/studio-media?type=${encodeURIComponent(section)}&key=${encodeURIComponent(targetKey)}&title=${encodeURIComponent(file.name)}&filename=${encodeURIComponent(file.name)}&chunkIndex=${i}&totalChunks=${totalChunks}&totalSize=${file.size}&chunkSize=${chunkSize}`,
            {
              method: 'POST',
              headers: { 'Content-Type': file.type || 'application/octet-stream' },
              body: slice
            }
          );
        }
      }
      refreshList();
    } finally {
      setUploading(false);
    }
  };

  const handleShareSection = async () => {
    const shareUrl = `${window.location.origin}/?studio=${encodeURIComponent(section)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2200);
    } catch {
      // ignore
    }
  };

  const tabs: { id: StudioArtifactType; labelTh: string; labelEn: string; icon: React.ReactNode; count: number }[] = [
    { id: 'video', labelTh: 'วิดีโอสรุป', labelEn: 'Video Overview', icon: <Film size={14} />, count: itemsByType.video.length },
    { id: 'flashcards', labelTh: 'แฟลชการ์ด', labelEn: 'Flashcards', icon: <Layers size={14} />, count: itemsByType.flashcards.length },
    { id: 'quiz', labelTh: 'ควิซ NotebookLM', labelEn: 'Quiz', icon: <HelpCircle size={14} />, count: itemsByType.quiz.length },
    { id: 'infographic', labelTh: 'อินโฟกราฟิก', labelEn: 'Infographics', icon: <ImageIcon size={14} />, count: itemsByType.infographic.length },
    { id: 'mindmap', labelTh: 'Mind Map', labelEn: 'Mind Map', icon: <Network size={14} />, count: itemsByType.mindmap.length }
  ];

  const isBlankCorrect = (q: NormalizedQuizQuestion, rawInput: string): boolean => {
    const norm = rawInput.trim().toLowerCase().replace(/[%\s]+/g, '');
    if (!norm) return false;
    const allowed = (q.acceptableAnswers && q.acceptableAnswers.length > 0 ? q.acceptableAnswers : [q.bestAnswer || '']).map(
      (a) => a.trim().toLowerCase().replace(/[%\s]+/g, '')
    );
    return allowed.includes(norm);
  };

  const quizCorrectCount = useMemo(() => {
    return quizData.reduce((acc, q, idx) => {
      if (q.kind === 'multiple_choice') {
        const picked = quizAnswers[idx];
        return picked !== undefined && q.options[picked]?.isCorrect ? acc + 1 : acc;
      }
      if (q.kind === 'multiple_select') {
        if (!multiSubmitted[idx]) return acc;
        const selected = new Set(multiDraft[idx] || []);
        const exact = q.options.every((o, oIdx) => o.isCorrect === selected.has(oIdx));
        return exact ? acc + 1 : acc;
      }
      if (q.kind === 'fill_in_the_blank') {
        if (!blankSubmitted[idx]) return acc;
        return isBlankCorrect(q, blankDraft[idx] || '') ? acc + 1 : acc;
      }
      if (q.kind === 'short_answer') {
        return shortGrade[idx] === 'correct' ? acc + 1 : acc;
      }
      return acc;
    }, 0);
  }, [quizData, quizAnswers, multiDraft, multiSubmitted, blankDraft, blankSubmitted, shortGrade]);

  const acceptForSection =
    section === 'video'
      ? 'video/mp4,.mp4,.webm'
      : section === 'infographic'
        ? 'image/png,image/jpeg,.png,.jpg'
        : '.json,application/json';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <input ref={fileInputRef} type="file" accept={acceptForSection} hidden onChange={handleManualUpload} />

      {/* Studio Header Banner */}
      <div
        className="card-elevated"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.08) 0%, var(--surface) 60%)',
          border: '1.5px solid var(--teal)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <span className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Sparkles size={12} />
              {isThai ? 'Google NotebookLM Studio • ซิงค์ตรงเข้าแอป' : 'Google NotebookLM Studio • Live In-App Sync'}
            </span>
            <h2 style={{ fontSize: 18.5, fontWeight: 800, marginTop: 2 }}>
              {isThai
                ? 'วิดีโอสรุป, แฟลชการ์ด, ควิซ, อินโฟกราฟิก และ Mind Map'
                : 'Video Overviews, Flashcards, Quizzes, Infographics & Mind Maps'}
            </h2>
            <p style={{ fontSize: 13, color: 'var(--ink-soft)', marginTop: 3 }}>
              {isThai
                ? 'ทุกชิ้นงานที่สร้างจาก NotebookLM จะอัปโหลดขึ้น Cloud และเปิดเรียนได้ทันทีทั้งมือถือและคอมพ์'
                : 'Every artifact generated from NotebookLM syncs automatically to Cloudflare Cloud for mobile & desktop study.'}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={refreshList} disabled={loadingList}>
              <RefreshCw size={13} className={loadingList ? 'spin-icon' : ''} />
              <span>{isThai ? 'รีเฟรช' : 'Refresh'}</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleShareSection}>
              {copiedShare ? <Check size={13} color="var(--success)" /> : <Share2 size={13} />}
              <span>{copiedShare ? (isThai ? 'คัดลอกแล้ว!' : 'Copied!') : (isThai ? 'แชร์หน้านี้' : 'Share')}</span>
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
            >
              {uploading ? <Loader2 size={13} className="spin-icon" /> : <Upload size={13} />}
              <span>{isThai ? 'อัปโหลดเอง' : 'Upload'}</span>
            </button>
          </div>
        </div>

        {/* 5 Studio Artifact Sub-Tabs */}
        <div className="seg-tabs" role="tablist" style={{ width: '100%' }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={section === t.id}
              className={`seg-tab ${section === t.id ? 'active' : ''}`}
              onClick={() => setSection(t.id)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              {t.icon}
              <span>{isThai ? t.labelTh : t.labelEn}</span>
              <span
                className="mono"
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: '1px 6px',
                  borderRadius: 99,
                  background: section === t.id ? 'var(--teal-soft)' : 'var(--surface-2)',
                  color: 'var(--teal-dark)'
                }}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Pack Switcher Bar (when multiple packs exist for this artifact type) */}
      {currentTypeItems.length > 0 && (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          {currentTypeItems.map((it) => {
            const isSel = activeItem?.key === it.key;
            return (
              <button
                key={it.key}
                type="button"
                className={`btn btn-sm ${isSel ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setActiveKey(it.key)}
              >
                <CheckCircle2 size={13} />
                <span>{labelForPack(it.key, it.title, isThai)}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Empty State (before Mac script finishes uploading this type) */}
      {!loadingList && currentTypeItems.length === 0 && (
        <div className="card" style={{ padding: 24, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <Sparkles size={26} color="var(--teal)" />
          <strong style={{ fontSize: 15.5 }}>
            {isThai
              ? `ยังไม่มีข้อมูล ${tabs.find((t) => t.id === section)?.labelTh} จาก NotebookLM ใน Cloud`
              : `No NotebookLM ${tabs.find((t) => t.id === section)?.labelEn} synced yet`}
          </strong>
          <p style={{ fontSize: 13, color: 'var(--muted)', maxWidth: 520, lineHeight: 1.55 }}>
            {isThai
              ? 'รันคำสั่งเดียวบน Terminal ของ Mac (`./scripts/sync-notebooklm-studio.sh th`) ระบบจะสร้าง Video Overview, แฟลชการ์ด, ควิซ, อินโฟกราฟิก และ Mind Map จาก NotebookLM แล้วอัปโหลดเข้ามาหน้านี้โดยอัตโนมัติ หรือกดปุ่ม "อัปโหลดเอง" ด้านบนได้เลย'
              : 'Run `./scripts/sync-notebooklm-studio.sh th` in your Mac Terminal to auto-generate and sync Video Overviews, Flashcards, Quizzes, Infographics & Mind Maps straight into this screen.'}
          </p>
        </div>
      )}

      {/* 1. VIDEO OVERVIEWS PLAYER */}
      {section === 'video' && activeItem && (
        <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div>
              <span className="badge badge-success">
                <Film size={11} /> NotebookLM Video Overview
              </span>
              <h3 style={{ fontSize: 17, fontWeight: 800, marginTop: 4 }}>
                {labelForPack(activeItem.key, activeItem.title, isThai)}
              </h3>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <div className="voice-chip-group" style={{ background: 'var(--surface-2)', padding: '4px 8px', borderRadius: 999, border: '1px solid var(--border)' }}>
                <Gauge size={13} color="var(--teal)" />
                {PLAYBACK_SPEEDS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`voice-mini-pill mono ${speed === s ? 'active' : ''}`}
                    onClick={() => setPlaybackSpeed(s)}
                  >
                    {s}×
                  </button>
                ))}
              </div>
              <a
                href={`/api/studio-media?type=video&key=${encodeURIComponent(activeItem.key)}&v=${activeItem.uploadedAt || 1}`}
                download={activeItem.filename || `${activeItem.key}.mp4`}
                className="btn btn-secondary btn-sm"
              >
                <Download size={13} /> <span>MP4</span>
              </a>
            </div>
          </div>

          <video
            ref={videoRef}
            key={`${activeItem.key}-${activeItem.uploadedAt}`}
            controls
            playsInline
            preload="metadata"
            src={`/api/studio-media?type=video&key=${encodeURIComponent(activeItem.key)}&v=${activeItem.uploadedAt || 1}`}
            onLoadedMetadata={(e) => {
              e.currentTarget.playbackRate = speed;
            }}
            style={{
              width: '100%',
              maxHeight: 520,
              borderRadius: 14,
              background: '#09182D',
              border: '1px solid var(--border)'
            }}
          />
        </div>
      )}

      {/* 2. INTERACTIVE FLASHCARDS DECK */}
      {section === 'flashcards' && activeItem && (
        <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {cardsLoading ? (
            <div style={{ padding: 28, textAlign: 'center', color: 'var(--muted)' }}>
              <Loader2 size={20} className="spin-icon" />
            </div>
          ) : cards.length === 0 ? (
            <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>No cards parsed from this deck.</p>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span className="badge badge-teal mono">
                    {cardIndex + 1} / {cards.length}
                  </span>
                  <span className="badge badge-success">
                    <CheckCircle2 size={11} /> {isThai ? 'จำได้แล้ว' : 'Mastered'}: {Object.values(masteredCards).filter(Boolean).length}/{cards.length}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setCards((prev) => [...prev].sort(() => Math.random() - 0.5));
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                >
                  <Shuffle size={13} /> <span>{isThai ? 'สุ่มลำดับการ์ด' : 'Shuffle'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="pressable"
                style={{
                  minHeight: 220,
                  width: '100%',
                  padding: '26px 22px',
                  borderRadius: 18,
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                  background: flipped
                    ? 'linear-gradient(145deg, #09182D 0%, #0F2948 100%)'
                    : 'var(--surface-2)',
                  color: flipped ? '#FFFFFF' : 'var(--ink)',
                  border: `2px solid ${flipped ? 'var(--teal)' : 'var(--border-strong)'}`,
                  boxShadow: 'var(--shadow-md)'
                }}
              >
                <span className={`badge ${flipped ? 'badge-teal' : 'badge-blue'}`}>
                  {flipped ? (isThai ? 'คำตอบ / เฉลย (แตะเพื่อพลิกกลับ)' : 'ANSWER (Tap to flip)') : (isThai ? 'คำถาม / แนวคิด (แตะเพื่อดูเฉลย)' : 'QUESTION (Tap to reveal)')}
                </span>
                <div style={{ fontSize: 17, fontWeight: flipped ? 600 : 700, lineHeight: 1.7, maxWidth: 680 }}>
                  <MathText text={flipped ? cards[cardIndex].back : cards[cardIndex].front} />
                </div>
              </button>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={cardIndex === 0}
                  onClick={() => {
                    setCardIndex((i) => Math.max(0, i - 1));
                    setFlipped(false);
                  }}
                >
                  <ChevronLeft size={15} /> {isThai ? 'ก่อนหน้า' : 'Prev'}
                </button>

                <button
                  type="button"
                  className={`btn btn-sm ${masteredCards[cardIndex] ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() =>
                    setMasteredCards((prev) => ({ ...prev, [cardIndex]: !prev[cardIndex] }))
                  }
                >
                  <CheckCircle2 size={14} />
                  <span>{masteredCards[cardIndex] ? (isThai ? 'จำแม่นแล้ว!' : 'Mastered!') : (isThai ? 'ทำเครื่องหมายว่าจำได้' : 'Mark Mastered')}</span>
                </button>

                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={cardIndex >= cards.length - 1}
                  onClick={() => {
                    setCardIndex((i) => Math.min(cards.length - 1, i + 1));
                    setFlipped(false);
                  }}
                >
                  {isThai ? 'ถัดไป' : 'Next'} <ChevronRight size={15} />
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* 3. INTERACTIVE NOTEBOOKLM QUIZ */}
      {section === 'quiz' && activeItem && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {quizLoading ? (
            <div className="card" style={{ padding: 28, textAlign: 'center', color: 'var(--muted)' }}>
              <Loader2 size={20} className="spin-icon" />
            </div>
          ) : (
            <>
              <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: 15.5 }}>
                    {labelForPack(activeItem.key, activeItem.title, isThai)}
                  </strong>
                  <span className="badge badge-teal mono">
                    {isThai ? 'คะแนน' : 'Score'}: {quizCorrectCount} / {quizData.length}
                  </span>
                </div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={resetQuizState}>
                  <RotateCcw size={13} /> {isThai ? 'ทำใหม่' : 'Reset'}
                </button>
              </div>

              {quizData.map((q, qIdx) => {
                const kindLabel =
                  q.kind === 'multiple_select'
                    ? isThai
                      ? 'เลือกได้หลายข้อ'
                      : 'Select all that apply'
                    : q.kind === 'fill_in_the_blank'
                      ? isThai
                        ? 'เติมคำตอบ'
                        : 'Fill in the blank'
                      : q.kind === 'short_answer'
                        ? isThai
                          ? 'คำตอบสั้น'
                          : 'Short answer'
                        : null;

                return (
                  <div key={qIdx} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'flex-start' }}>
                      <div style={{ fontSize: 14.8, fontWeight: 700, lineHeight: 1.6 }}>
                        <span className="mono" style={{ color: 'var(--teal)', marginRight: 6 }}>Q{qIdx + 1}.</span>
                        {kindLabel && (
                          <span className="badge badge-blue" style={{ marginRight: 7, fontSize: 10.5, verticalAlign: 'middle' }}>
                            {kindLabel}
                          </span>
                        )}
                        <MathText text={q.question} />
                      </div>
                      {q.hint && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          style={{ flexShrink: 0, fontSize: 11.5 }}
                          onClick={() => setQuizShowHint((p) => ({ ...p, [qIdx]: !p[qIdx] }))}
                        >
                          {isThai ? 'คำใบ้' : 'Hint'}
                        </button>
                      )}
                    </div>

                    {q.hint && quizShowHint[qIdx] && (
                      <div style={{ padding: '8px 11px', borderRadius: 10, background: 'var(--amber-soft)', color: 'var(--amber-ink)', fontSize: 12.6, lineHeight: 1.55 }}>
                        <MathText text={q.hint} />
                      </div>
                    )}

                    {/* Multiple Choice */}
                    {q.kind === 'multiple_choice' && (() => {
                      const picked = quizAnswers[qIdx];
                      const answered = picked !== undefined;
                      return (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                          {q.options.map((opt, oIdx) => {
                            const isPicked = picked === oIdx;
                            const showRight = answered && opt.isCorrect;
                            const showWrong = answered && isPicked && !opt.isCorrect;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                                style={{
                                  width: '100%',
                                  textAlign: 'left',
                                  padding: '10px 12px',
                                  borderRadius: 12,
                                  border: `1.5px solid ${showRight ? 'var(--success)' : showWrong ? 'var(--danger)' : isPicked ? 'var(--teal)' : 'var(--border)'}`,
                                  background: showRight ? 'var(--success-soft)' : showWrong ? 'var(--danger-soft)' : 'var(--surface-2)',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: 4
                                }}
                              >
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13.8, fontWeight: 600, lineHeight: 1.55 }}>
                                  {showRight ? (
                                    <CheckCircle2 size={15} color="var(--success)" style={{ flexShrink: 0, marginTop: 3 }} />
                                  ) : showWrong ? (
                                    <XCircle size={15} color="var(--danger)" style={{ flexShrink: 0, marginTop: 3 }} />
                                  ) : (
                                    <span className="mono" style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                                      {String.fromCharCode(65 + oIdx)}.
                                    </span>
                                  )}
                                  <MathText text={opt.text} />
                                </div>
                                {answered && (isPicked || opt.isCorrect) && opt.rationale && (
                                  <div style={{ fontSize: 12.4, color: 'var(--ink-2)', lineHeight: 1.55, paddingLeft: 23 }}>
                                    <MathText text={opt.rationale} />
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      );
                    })()}

                    {/* Multiple Select */}
                    {q.kind === 'multiple_select' && (() => {
                      const pickedList = multiDraft[qIdx] || [];
                      const submitted = Boolean(multiSubmitted[qIdx]);
                      const toggleIdx = (oIdx: number) => {
                        if (submitted) return;
                        setMultiDraft((prev) => {
                          const cur = prev[qIdx] || [];
                          const next = cur.includes(oIdx) ? cur.filter((x) => x !== oIdx) : [...cur, oIdx];
                          return { ...prev, [qIdx]: next };
                        });
                      };
                      return (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                          {q.options.map((opt, oIdx) => {
                            const isPicked = pickedList.includes(oIdx);
                            const showRight = submitted && opt.isCorrect;
                            const showWrong = submitted && isPicked && !opt.isCorrect;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => toggleIdx(oIdx)}
                                style={{
                                  width: '100%',
                                  textAlign: 'left',
                                  padding: '10px 12px',
                                  borderRadius: 12,
                                  border: `1.5px solid ${showRight ? 'var(--success)' : showWrong ? 'var(--danger)' : isPicked ? 'var(--teal)' : 'var(--border)'}`,
                                  background: showRight ? 'var(--success-soft)' : showWrong ? 'var(--danger-soft)' : isPicked ? 'rgba(13,148,136,0.06)' : 'var(--surface-2)',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: 4
                                }}
                              >
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13.8, fontWeight: 600, lineHeight: 1.55 }}>
                                  {showRight ? (
                                    <CheckCircle2 size={15} color="var(--success)" style={{ flexShrink: 0, marginTop: 3 }} />
                                  ) : showWrong ? (
                                    <XCircle size={15} color="var(--danger)" style={{ flexShrink: 0, marginTop: 3 }} />
                                  ) : isPicked ? (
                                    <CheckSquare size={15} color="var(--teal)" style={{ flexShrink: 0, marginTop: 3 }} />
                                  ) : (
                                    <Square size={15} color="var(--muted)" style={{ flexShrink: 0, marginTop: 3 }} />
                                  )}
                                  <MathText text={opt.text} />
                                </div>
                                {submitted && (isPicked || opt.isCorrect) && opt.rationale && (
                                  <div style={{ fontSize: 12.4, color: 'var(--ink-2)', lineHeight: 1.55, paddingLeft: 23 }}>
                                    <MathText text={opt.rationale} />
                                  </div>
                                )}
                              </button>
                            );
                          })}
                          {!submitted && (
                            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 2 }}>
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                disabled={pickedList.length === 0}
                                onClick={() => setMultiSubmitted((prev) => ({ ...prev, [qIdx]: true }))}
                              >
                                {isThai ? 'ตรวจคำตอบ' : 'Check Answer'}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* Fill in the Blank */}
                    {q.kind === 'fill_in_the_blank' && (() => {
                      const val = blankDraft[qIdx] || '';
                      const submitted = Boolean(blankSubmitted[qIdx]);
                      const correct = submitted && isBlankCorrect(q, val);
                      return (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                            <input
                              type="text"
                              className="input"
                              value={val}
                              disabled={submitted}
                              placeholder={isThai ? 'พิมพ์คำตอบของคุณที่นี่...' : 'Type your answer...'}
                              onChange={(e) => setBlankDraft((prev) => ({ ...prev, [qIdx]: e.target.value }))}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && val.trim() && !submitted) {
                                  setBlankSubmitted((prev) => ({ ...prev, [qIdx]: true }));
                                }
                              }}
                              style={{ flex: 1, minWidth: 180 }}
                            />
                            {!submitted && (
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                disabled={!val.trim()}
                                onClick={() => setBlankSubmitted((prev) => ({ ...prev, [qIdx]: true }))}
                              >
                                {isThai ? 'ตรวจคำตอบ' : 'Check'}
                              </button>
                            )}
                          </div>
                          {submitted && (
                            <div
                              style={{
                                padding: '10px 12px',
                                borderRadius: 12,
                                border: `1.5px solid ${correct ? 'var(--success)' : 'var(--danger)'}`,
                                background: correct ? 'var(--success-soft)' : 'var(--danger-soft)',
                                fontSize: 13,
                                lineHeight: 1.55,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 4
                              }}
                            >
                              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                                {correct ? <CheckCircle2 size={15} color="var(--success)" /> : <XCircle size={15} color="var(--danger)" />}
                                <span>
                                  {isThai ? 'คำตอบที่ถูกต้อง:' : 'Correct answer:'}{' '}
                                  <MathText text={q.bestAnswer || ''} />
                                </span>
                              </strong>
                              {q.rationale && <MathText text={q.rationale} />}
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* Short Answer (Self-Check) */}
                    {q.kind === 'short_answer' && (() => {
                      const state = shortGrade[qIdx];
                      return (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {!state ? (
                            <div>
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => setShortGrade((prev) => ({ ...prev, [qIdx]: 'shown' }))}
                              >
                                <Eye size={14} />
                                <span>{isThai ? 'ดูเฉลยและวิธีคิด' : 'Reveal Model Answer'}</span>
                              </button>
                            </div>
                          ) : (
                            <div
                              style={{
                                padding: '12px 14px',
                                borderRadius: 12,
                                background: 'var(--surface-2)',
                                border: `1.5px solid ${state === 'correct' ? 'var(--success)' : state === 'review' ? 'var(--amber)' : 'var(--teal)'}`,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 8,
                                fontSize: 13.2,
                                lineHeight: 1.6
                              }}
                            >
                              {q.modelAnswer && (
                                <div>
                                  <strong style={{ color: 'var(--teal-dark)', display: 'block', marginBottom: 2 }}>
                                    {isThai ? 'แนวคำตอบที่ถูกต้อง' : 'Model Answer'}
                                  </strong>
                                  <MathText text={q.modelAnswer} />
                                </div>
                              )}
                              {q.rationale && (
                                <div style={{ color: 'var(--ink-2)', fontSize: 12.6 }}>
                                  <MathText text={q.rationale} />
                                </div>
                              )}
                              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 2 }}>
                                <button
                                  type="button"
                                  className={`btn btn-sm ${state === 'correct' ? 'btn-primary' : 'btn-secondary'}`}
                                  onClick={() => setShortGrade((prev) => ({ ...prev, [qIdx]: 'correct' }))}
                                >
                                  <CheckCircle2 size={13} /> {isThai ? 'คิดได้ตรงเฉลย' : 'Got it right'}
                                </button>
                                <button
                                  type="button"
                                  className={`btn btn-sm ${state === 'review' ? 'btn-primary' : 'btn-ghost'}`}
                                  onClick={() => setShortGrade((prev) => ({ ...prev, [qIdx]: 'review' }))}
                                >
                                  {isThai ? 'เก็บไว้ทบทวนเพิ่ม' : 'Need review'}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* Visual Solution & Step-by-Step Breakdown Panel */}
                    {(() => {
                      const isDone =
                        (q.kind === 'multiple_choice' && quizAnswers[qIdx] !== undefined) ||
                        (q.kind === 'multiple_select' && Boolean(multiSubmitted[qIdx])) ||
                        (q.kind === 'fill_in_the_blank' && Boolean(blankSubmitted[qIdx])) ||
                        (q.kind === 'short_answer' && Boolean(shortGrade[qIdx])) ||
                        Boolean(quizRevealed[qIdx]);

                      const correctOptions = q.options
                        .map((o, idx) => ({ ...o, letter: String.fromCharCode(65 + idx), idx }))
                        .filter((o) => o.isCorrect);
                      const pickedWrong =
                        q.kind === 'multiple_choice' &&
                        quizAnswers[qIdx] !== undefined &&
                        !q.options[quizAnswers[qIdx]]?.isCorrect
                          ? q.options[quizAnswers[qIdx]]
                          : null;
                      const aiExp = visualExplains[qIdx];
                      const aiBusy = Boolean(visualLoading[qIdx]);

                      if (!isDone) {
                        return (
                          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 2 }}>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              style={{ fontSize: 12 }}
                              onClick={() => setQuizRevealed((prev) => ({ ...prev, [qIdx]: true }))}
                            >
                              <Eye size={13} />
                              <span>{isThai ? 'ดูเฉลยและวิธีคิด' : 'Show Solution'}</span>
                            </button>
                          </div>
                        );
                      }

                      return (
                        <div
                          style={{
                            marginTop: 4,
                            padding: '14px 15px',
                            borderRadius: 14,
                            background: 'linear-gradient(180deg, rgba(13, 148, 136, 0.06) 0%, var(--surface) 100%)',
                            border: '1.5px solid rgba(13, 148, 136, 0.38)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 10
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                            <span className="badge badge-teal" style={{ fontSize: 11.5 }}>
                              <CheckCircle2 size={12} />
                              {isThai ? 'เฉลยและวิธีคิดแบบเห็นภาพ' : 'Clear Visual Solution'}
                            </span>
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              disabled={aiBusy}
                              onClick={() => requestVisualSolution(qIdx, q)}
                            >
                              {aiBusy ? <Loader2 size={13} className="spin-icon" /> : <Sparkles size={13} />}
                              <span>
                                {aiBusy
                                  ? isThai
                                    ? 'กำลังสร้างแผนภาพวิธีคิด...'
                                    : 'Building visual steps...'
                                  : aiExp
                                    ? isThai
                                      ? 'แสดงแผนภาพวิธีคิดภาษาไทยแล้ว'
                                      : 'Visual Breakdown Ready'
                                    : isThai
                                      ? 'อธิบายวิธีคิดทีละขั้นแบบเห็นภาพ (ภาษาไทย)'
                                      : 'Visual Step-by-Step Breakdown'}
                              </span>
                            </button>
                          </div>

                          {/* Highlighted Correct Answer Summary */}
                          {correctOptions.length > 0 && (
                            <div
                              style={{
                                padding: '9px 12px',
                                borderRadius: 10,
                                background: 'var(--success-soft)',
                                border: '1px solid var(--success)',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 4,
                                fontSize: 13.2
                              }}
                            >
                              <strong style={{ color: 'var(--teal-dark)', fontSize: 12.2 }}>
                                {isThai ? 'คำตอบที่ถูกต้อง' : 'Correct Answer'}
                              </strong>
                              {correctOptions.map((co) => (
                                <div key={co.idx} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                                  <div style={{ fontWeight: 700 }}>
                                    <span className="mono" style={{ marginRight: 6 }}>{co.letter}.</span>
                                    <MathText text={co.text} />
                                  </div>
                                  {co.rationale && (
                                    <div style={{ fontSize: 12.6, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                                      <MathText text={co.rationale} />
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Contrast with picked wrong choice */}
                          {pickedWrong?.rationale && (
                            <div
                              style={{
                                padding: '9px 12px',
                                borderRadius: 10,
                                background: 'var(--danger-soft)',
                                border: '1px solid rgba(220, 38, 38, 0.35)',
                                fontSize: 12.6,
                                lineHeight: 1.55
                              }}
                            >
                              <strong style={{ color: 'var(--danger)', display: 'block', marginBottom: 2, fontSize: 12 }}>
                                {isThai ? 'ทำไมข้อที่คุณเลือกถึงยังไม่ใช่' : 'Why your selected choice is a trap'}
                              </strong>
                              <MathText text={pickedWrong.rationale} />
                            </div>
                          )}

                          {/* AI Visual Step-by-Step Schematic & Timeline */}
                          {aiExp && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 2 }}>
                              {aiExp.goal && (
                                <div style={{ fontSize: 13.4, fontWeight: 700, color: 'var(--ink)' }}>
                                  <MathText text={aiExp.goal} />
                                </div>
                              )}

                              {aiExp.visualDiagram && (
                                <div
                                  className="mono"
                                  style={{
                                    padding: '10px 13px',
                                    borderRadius: 10,
                                    background: 'var(--navy)',
                                    color: '#2DD4BF',
                                    fontSize: 12.6,
                                    lineHeight: 1.6,
                                    whiteSpace: 'pre-wrap',
                                    overflowX: 'auto'
                                  }}
                                >
                                  {aiExp.visualDiagram}
                                </div>
                              )}

                              {Array.isArray(aiExp.steps) && aiExp.steps.length > 0 && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                                  {aiExp.steps.map((st, sIdx) => (
                                    <div
                                      key={sIdx}
                                      style={{
                                        display: 'flex',
                                        gap: 10,
                                        alignItems: 'flex-start',
                                        padding: '10px 12px',
                                        borderRadius: 11,
                                        background: 'var(--surface)',
                                        border: '1px solid var(--border)'
                                      }}
                                    >
                                      <span
                                        className="mono"
                                        style={{
                                          width: 24,
                                          height: 24,
                                          borderRadius: 99,
                                          background: 'var(--teal)',
                                          color: '#FFFFFF',
                                          fontWeight: 800,
                                          fontSize: 12,
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          flexShrink: 0,
                                          marginTop: 1
                                        }}
                                      >
                                        {sIdx + 1}
                                      </span>
                                      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
                                        <strong style={{ fontSize: 13.4, color: 'var(--ink)' }}>
                                          <MathText text={st.title} />
                                        </strong>
                                        {st.equation && (
                                          <div
                                            style={{
                                              padding: '5px 10px',
                                              borderRadius: 8,
                                              background: 'var(--surface-2)',
                                              border: '1px solid var(--border-strong)',
                                              fontSize: 13.5,
                                              fontWeight: 700,
                                              color: 'var(--navy)'
                                            }}
                                          >
                                            <MathText text={st.equation} />
                                          </div>
                                        )}
                                        <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                                          <MathText text={st.detail} />
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <div className="grid-2" style={{ gap: 8 }}>
                                {aiExp.shortcut && (
                                  <div
                                    style={{
                                      padding: '9px 12px',
                                      borderRadius: 10,
                                      background: 'var(--teal-soft)',
                                      border: '1px solid var(--teal)',
                                      fontSize: 12.6,
                                      lineHeight: 1.55
                                    }}
                                  >
                                    <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--teal-dark)', marginBottom: 2 }}>
                                      <Zap size={12} /> {isThai ? 'ทางลัด 705+' : '705+ Shortcut'}
                                    </strong>
                                    <div><MathText text={aiExp.shortcut} /></div>
                                  </div>
                                )}
                                {aiExp.trap && (
                                  <div
                                    style={{
                                      padding: '9px 12px',
                                      borderRadius: 10,
                                      background: 'var(--amber-soft)',
                                      border: '1px solid var(--amber)',
                                      fontSize: 12.6,
                                      lineHeight: 1.55
                                    }}
                                  >
                                    <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--amber-ink)', marginBottom: 2 }}>
                                      <Lightbulb size={12} /> {isThai ? 'กับดักที่ต้องระวัง' : 'Trap Warning'}
                                    </strong>
                                    <div><MathText text={aiExp.trap} /></div>
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                );
              })}
            </>
          )}
        </div>
      )}

      {/* 4. INFOGRAPHICS GALLERY */}
      {section === 'infographic' && currentTypeItems.length > 0 && (
        <div className="grid-2" style={{ gap: 14 }}>
          {currentTypeItems.map((it) => {
            const imgUrl = `/api/studio-media?type=infographic&key=${encodeURIComponent(it.key)}&v=${it.uploadedAt || 1}`;
            return (
              <div key={it.key} className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong style={{ fontSize: 14.5 }}>{labelForPack(it.key, it.title, isThai)}</strong>
                  <a href={imgUrl} download={it.filename || `${it.key}.png`} className="btn btn-secondary btn-sm">
                    <Download size={13} /> PNG
                  </a>
                </div>
                <img
                  src={imgUrl}
                  alt={it.title}
                  onClick={() => setZoomImageUrl(imgUrl)}
                  style={{
                    width: '100%',
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                    cursor: 'zoom-in',
                    objectFit: 'cover'
                  }}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* 5. INTERACTIVE MIND MAP */}
      {section === 'mindmap' && activeItem && (
        <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <strong style={{ fontSize: 15.5, display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <Network size={16} color="var(--teal)" />
              {labelForPack(activeItem.key, activeItem.title, isThai)}
            </strong>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setExpandAllNodes((v) => !v)}>
              {expandAllNodes ? (isThai ? 'ย่อทั้งหมด' : 'Collapse All') : (isThai ? 'ขยายทั้งหมด' : 'Expand All')}
            </button>
          </div>
          {mindMapLoading ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--muted)' }}>
              <Loader2 size={20} className="spin-icon" />
            </div>
          ) : mindMap ? (
            <div style={{ overflowX: 'auto', padding: '6px 2px' }}>
              <MindMapBranch node={mindMap} expandAll={expandAllNodes} />
            </div>
          ) : (
            <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>Could not parse mind map structure.</p>
          )}
        </div>
      )}

      {/* Lightbox Modal for Infographics */}
      {zoomImageUrl && (
        <div
          onClick={() => setZoomImageUrl(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(9, 24, 45, 0.88)',
            zIndex: 80,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16
          }}
        >
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setZoomImageUrl(null)}
            style={{ position: 'fixed', top: 18, right: 18 }}
          >
            <X size={16} /> Close
          </button>
          <img
            src={zoomImageUrl}
            alt="NotebookLM Infographic"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '95vw', maxHeight: '90vh', borderRadius: 14, boxShadow: 'var(--shadow-lg)' }}
          />
        </div>
      )}
    </div>
  );
};
