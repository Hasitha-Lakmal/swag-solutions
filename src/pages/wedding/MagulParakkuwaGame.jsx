import React, { useRef, useState } from 'react';
import { RotateCcw, Sparkles, Trophy } from 'lucide-react';

const COLS = 4;
const ROWS = 5;

const PRESETS = {
  quick: {
    label: 'පහසු (Quick)',
    pieces: [
      { id: 'h1', x: 1, y: 0, w: 2, h: 1, kind: 'beam', glyph: '❦' },
      { id: 'v1', x: 0, y: 0, w: 1, h: 2, kind: 'pillar', glyph: '❖' },
      { id: 'v2', x: 3, y: 0, w: 1, h: 2, kind: 'pillar', glyph: '❖' },
      { id: 'main', x: 1, y: 1, w: 2, h: 2, kind: 'main' },
      { id: 's1', x: 0, y: 2, w: 1, h: 1, kind: 'tile', glyph: '✦' },
      { id: 's2', x: 3, y: 2, w: 1, h: 1, kind: 'tile', glyph: '✦' },
      { id: 'v3', x: 1, y: 3, w: 1, h: 2, kind: 'wood', glyph: '←', hintDir: 'left' },
      { id: 'v4', x: 2, y: 3, w: 1, h: 2, kind: 'wood', glyph: '→', hintDir: 'right' },
    ],
  },
  classic: {
    label: 'සැබෑ අභියෝගය (Classic)',
    pieces: [
      { id: 'main', x: 1, y: 0, w: 2, h: 2, kind: 'main' },
      { id: 'v1', x: 0, y: 0, w: 1, h: 2, kind: 'pillar', glyph: '❖' },
      { id: 'v2', x: 3, y: 0, w: 1, h: 2, kind: 'pillar', glyph: '❖' },
      { id: 'v3', x: 0, y: 2, w: 1, h: 2, kind: 'wood', glyph: '❈' },
      { id: 'v4', x: 3, y: 2, w: 1, h: 2, kind: 'wood', glyph: '❈' },
      { id: 'h1', x: 1, y: 2, w: 2, h: 1, kind: 'beam', glyph: '❦' },
      { id: 's1', x: 1, y: 3, w: 1, h: 1, kind: 'tile', glyph: '✦' },
      { id: 's2', x: 2, y: 3, w: 1, h: 1, kind: 'tile', glyph: '✦' },
      { id: 's3', x: 0, y: 4, w: 1, h: 1, kind: 'tile', glyph: '✦' },
      { id: 's4', x: 3, y: 4, w: 1, h: 1, kind: 'tile', glyph: '✦' },
    ],
  },
};

function canPlace(pieces, movingId, nx, ny, w, h) {
  if (nx < 0 || ny < 0 || nx + w > COLS || ny + h > ROWS) return false;
  for (let i = 0; i < pieces.length; i++) {
    const p = pieces[i];
    if (p.id === movingId) continue;
    const overlaps =
      nx < p.x + p.w && nx + w > p.x && ny < p.y + p.h && ny + h > p.y;
    if (overlaps) return false;
  }
  return true;
}

/**
 * Playable Traditional Sri Lankan "මඟුල් පරක්කුව" (Magul Parakkuwa)
 * Carved Wooden Sliding Block Puzzle Game.
 * Supports touch/mouse swipe-drag, smart tap-to-slide, and keyboard arrows.
 */
export default function MagulParakkuwaGame({
  brideLabel = 'සචිනි',
  groomLabel = 'තරිඳු',
  compact = false,
  darkSurface = false,
  initialMode = 'quick',
  onWin,
}) {
  const safeInitial = PRESETS[initialMode] ? initialMode : 'quick';
  const [mode, setMode] = useState(safeInitial);
  const [pieces, setPieces] = useState(() =>
    PRESETS[safeInitial].pieces.map((p) => ({ ...p })),
  );
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const dragStartRef = useRef(null);

  const resetBoard = (nextMode = mode) => {
    setMode(nextMode);
    setPieces(PRESETS[nextMode].pieces.map((p) => ({ ...p })));
    setMoves(0);
    setWon(false);
    setSelectedId(null);
  };

  const tryMove = (pieceId, dx, dy) => {
    if (won) return false;
    const piece = pieces.find((p) => p.id === pieceId);
    if (!piece) return false;

    const nx = piece.x + dx;
    const ny = piece.y + dy;

    if (!canPlace(pieces, pieceId, nx, ny, piece.w, piece.h)) return false;

    const next = pieces.map((p) => (p.id === pieceId ? { ...p, x: nx, y: ny } : p));
    setPieces(next);
    const nextMoves = moves + 1;
    setMoves(nextMoves);
    setSelectedId(pieceId);

    // Win condition: main 2x2 golden piece reaches the bottom wedding gate (x: 1, y: 3)
    if (piece.kind === 'main' && nx === 1 && ny === 3) {
      setWon(true);
      onWin?.(nextMoves);
    }
    return true;
  };

  // Smart tap: slides the tapped block toward its natural open direction
  const handleSmartTap = (piece) => {
    if (won) return;
    const dirs = [
      [0, 1],
      [1, 0],
      [-1, 0],
      [0, -1],
    ];
    const valid = dirs.filter(([dx, dy]) =>
      canPlace(pieces, piece.id, piece.x + dx, piece.y + dy, piece.w, piece.h),
    );
    if (valid.length === 0) return;

    if (piece.kind === 'main') {
      const down = valid.find(([, dy]) => dy === 1);
      if (down) {
        tryMove(piece.id, down[0], down[1]);
        return;
      }
    }
    tryMove(piece.id, valid[0][0], valid[0][1]);
  };

  const handlePointerDown = (e, piece) => {
    if (won) return;
    dragStartRef.current = {
      id: piece.id,
      x: e.clientX,
      y: e.clientY,
      moved: false,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e, piece) => {
    const start = dragStartRef.current;
    if (!start || start.id !== piece.id || start.moved || won) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    const threshold = 20;
    if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) return;

    start.moved = true;
    if (Math.abs(dx) > Math.abs(dy)) {
      tryMove(piece.id, dx > 0 ? 1 : -1, 0);
    } else {
      tryMove(piece.id, 0, dy > 0 ? 1 : -1);
    }
  };

  const handlePointerUp = (piece) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (start && start.id === piece.id && !start.moved) {
      handleSmartTap(piece);
    }
  };

  const tileStyleFor = (p) => {
    if (p.kind === 'main') {
      return {
        background: 'linear-gradient(145deg, #f7dd8c 0%, #c8962e 52%, #8c5f12 100%)',
        border: '1.5px solid #fef3c7',
        boxShadow:
          'inset 0 2px 3px rgba(255,255,255,0.6), inset 0 -3px 6px rgba(92,45,6,0.45), 0 8px 18px rgba(0,0,0,0.4)',
        color: '#3b1507',
      };
    }
    if (p.kind === 'beam') {
      return {
        background: 'linear-gradient(145deg, #7c2d12 0%, #5c1a1b 100%)',
        border: '1px solid rgba(243, 210, 122, 0.48)',
        boxShadow:
          'inset 0 1px 2px rgba(255,236,179,0.28), inset 0 -3px 5px rgba(0,0,0,0.4), 0 5px 12px rgba(0,0,0,0.28)',
        color: '#f3d27a',
      };
    }
    if (p.kind === 'pillar') {
      return {
        background: 'linear-gradient(160deg, #9a5b2c 0%, #6b3816 100%)',
        border: '1px solid rgba(243, 210, 122, 0.35)',
        boxShadow:
          'inset 0 1px 2px rgba(255,236,179,0.28), inset 0 -3px 5px rgba(0,0,0,0.38), 0 5px 12px rgba(0,0,0,0.25)',
        color: '#f7dfa0',
      };
    }
    return {
      background: 'linear-gradient(150deg, #b5773c 0%, #834b1e 100%)',
      border: '1px solid rgba(254, 243, 199, 0.38)',
      boxShadow:
        'inset 0 1px 2px rgba(255,245,214,0.34), inset 0 -2px 5px rgba(0,0,0,0.35), 0 4px 10px rgba(0,0,0,0.24)',
      color: '#fef3c7',
    };
  };

  return (
    <div
      className={`mx-auto w-full text-center ${
        compact ? 'max-w-[300px] sm:max-w-[330px]' : 'max-w-md'
      }`}
    >
      {/* Mode Switcher + Move Counter */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5">
        <div
          className={`inline-flex rounded-full border p-0.5 ${
            darkSurface
              ? 'border-[#c59b38]/45 bg-[#2a0c0d]/85'
              : 'border-[#c59b38]/40 bg-[#f6ebd4]'
          }`}
        >
          {Object.entries(PRESETS).map(([key, cfg]) => (
            <button
              key={key}
              type="button"
              onClick={() => resetBoard(key)}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold transition-all ${
                mode === key
                  ? darkSurface
                    ? 'bg-[#c59b38] text-[#2a0c0d] shadow-xs'
                    : 'bg-[#5c1a1b] text-[#fdf6e7] shadow-xs'
                  : darkSurface
                    ? 'text-[#f3d27a]/85 hover:text-[#fef3c7]'
                    : 'text-[#6b3816] hover:text-[#3b1507]'
              }`}
              style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
            >
              {cfg.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className={`rounded-full border px-2.5 py-1 text-[11px] font-bold tabular-nums ${
              darkSurface
                ? 'border-[#c59b38]/45 bg-[#2a0c0d]/80 text-[#f7dfa0]'
                : 'border-[#c59b38]/40 bg-[#fffaf0] text-[#5c1a1b]'
            }`}
            style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
          >
            පියවර: {moves}
          </span>
          <button
            type="button"
            onClick={() => resetBoard(mode)}
            title="නැවත අරඹන්න"
            className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
              darkSurface
                ? 'border-[#c59b38]/50 bg-[#2a0c0d]/80 text-[#f7dfa0] hover:bg-[#5c1a1b]'
                : 'border-[#c59b38]/50 bg-[#fffaf0] text-[#5c1a1b] hover:bg-[#f3e3be]'
            }`}
            style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
          >
            <RotateCcw size={11} />
            නැවත
          </button>
        </div>
      </div>

      {/* Hand-Carved Teakwood Puzzle Box */}
      <div
        className={`relative mx-auto rounded-[20px] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.62)] ${
          compact ? 'p-2.5 sm:p-3' : 'p-3.5'
        }`}
        style={{
          background: 'linear-gradient(155deg, #4b240e 0%, #2c1206 55%, #3d1c0a 100%)',
          border: '2px solid #c59b38',
        }}
      >
        {/* Brass Corner Studs */}
        {[
          'left-2 top-2',
          'right-2 top-2',
          'left-2 bottom-2',
          'right-2 bottom-2',
        ].map((pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#fef3c7] to-[#b4811d] shadow-xs ${pos}`}
          />
        ))}

        {/* Inner Sunken Board Track */}
        <div
          className="relative mx-auto w-full select-none overflow-hidden rounded-[12px]"
          style={{
            aspectRatio: '4 / 5',
            background: 'linear-gradient(180deg, #210e05 0%, #2d1408 100%)',
            boxShadow: 'inset 0 6px 16px rgba(0,0,0,0.65)',
            touchAction: 'none',
          }}
        >
          {/* Subtle Carved Grid Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(243,210,122,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(243,210,122,0.35) 1px, transparent 1px)',
              backgroundSize: '25% 20%',
            }}
          />

          {/* Sliding Wooden Blocks */}
          {pieces.map((p) => {
            const isMain = p.kind === 'main';
            const isSelected = selectedId === p.id;
            const showDoorPulse = !won && moves === 0 && mode === 'quick' && Boolean(p.hintDir);
            return (
              <div
                key={p.id}
                role="button"
                tabIndex={0}
                aria-label={isMain ? 'Main golden couple block' : 'Wooden puzzle block'}
                onPointerDown={(e) => handlePointerDown(e, p)}
                onPointerMove={(e) => handlePointerMove(e, p)}
                onPointerUp={() => handlePointerUp(p)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowUp') { e.preventDefault(); tryMove(p.id, 0, -1); }
                  if (e.key === 'ArrowDown') { e.preventDefault(); tryMove(p.id, 0, 1); }
                  if (e.key === 'ArrowLeft') { e.preventDefault(); tryMove(p.id, -1, 0); }
                  if (e.key === 'ArrowRight') { e.preventDefault(); tryMove(p.id, 1, 0); }
                }}
                style={{
                  position: 'absolute',
                  left: `${(p.x / COLS) * 100}%`,
                  top: `${(p.y / ROWS) * 100}%`,
                  width: `${(p.w / COLS) * 100}%`,
                  height: `${(p.h / ROWS) * 100}%`,
                  padding: compact ? 3 : 4,
                  transition:
                    'left 210ms cubic-bezier(0.2, 0.85, 0.25, 1), top 210ms cubic-bezier(0.2, 0.85, 0.25, 1)',
                  cursor: won ? 'default' : 'grab',
                }}
              >
                <div
                  className={`flex h-full w-full flex-col items-center justify-center rounded-[10px] px-1 text-center transition-transform active:scale-[0.97] ${
                    showDoorPulse ? 'animate-pulse' : ''
                  }`}
                  style={{
                    ...tileStyleFor(p),
                    outline: isSelected && !won ? '2px solid rgba(254,243,199,0.75)' : 'none',
                  }}
                >
                  {isMain ? (
                    <>
                      <Sparkles size={compact ? 13 : 15} className="mb-0.5 text-[#5c1a1b]" />
                      <span
                        className={`font-extrabold leading-tight ${
                          compact ? 'text-sm' : 'text-sm sm:text-base'
                        }`}
                        style={{ fontFamily: "'Abhaya Libre', 'Noto Serif Sinhala', serif" }}
                      >
                        {brideLabel}
                      </span>
                      <span className="text-[10px] font-bold text-[#7c2d12]">♥</span>
                      <span
                        className={`font-extrabold leading-tight ${
                          compact ? 'text-sm' : 'text-sm sm:text-base'
                        }`}
                        style={{ fontFamily: "'Abhaya Libre', 'Noto Serif Sinhala', serif" }}
                      >
                        {groomLabel}
                      </span>
                    </>
                  ) : (
                    <span className={compact ? 'text-base font-bold opacity-85' : 'text-lg opacity-80'}>
                      {p.glyph}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Ornamental Exit Gate ("මඟුල් දොරටුව") */}
        <div className="mt-2 flex items-center justify-center gap-2">
          <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#c59b38]/65" />
          <span
            className="rounded-full border border-[#c59b38]/65 bg-[#5c1a1b] px-3.5 py-0.5 text-[11px] font-bold tracking-wide text-[#f7dfa0]"
            style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
          >
            ▼ මඟුල් දොරටුව ▼
          </span>
          <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-[#c59b38]/65" />
        </div>
      </div>

      {/* Victory Celebration Banner OR Play Hint */}
      {won ? (
        <div
          className="mt-3 rounded-2xl border border-[#f3d27a] bg-gradient-to-r from-[#5c1a1b] via-[#7b2324] to-[#5c1a1b] px-4 py-3 text-[#fdf6e7] shadow-lg"
          style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
        >
          <p className="flex items-center justify-center gap-2 text-sm font-bold text-[#f7dfa0] sm:text-base">
            <Trophy size={16} />
            මඟුල් දොරටුව විවෘත විය! ✦
          </p>
          <p className="mt-0.5 text-[11px] leading-5 text-[#f6ebd4]/90">
            පියවර {moves}කින් ඉවසීමෙන් විසඳූ ඔබට සුබ පැතුම් — ආරාධනාව විවෘත වෙමින් පවතී...
          </p>
        </div>
      ) : (
        <p
          className={`mt-2.5 text-[11px] leading-5 ${
            darkSurface ? 'text-[#f3d27a]/90' : 'text-[#6b4423]'
          }`}
          style={{ fontFamily: "'Noto Serif Sinhala', serif" }}
        >
          {mode === 'quick'
            ? 'පහළ ලී දොර දෙක දෙපැත්තට ඇදලා (හෝ click කරලා) රන් කැබැල්ල මඟුල් දොරටුවට ගෙන එන්න.'
            : 'ලී කැබලි ඇදගෙන හෝ click කරලා රන් කැබැල්ල පහළ මඟුල් දොරටුව වෙත ගෙන එන්න.'}
        </p>
      )}
    </div>
  );
}
