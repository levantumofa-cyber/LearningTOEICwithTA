import React, { useEffect, useState } from 'react';
import { FileText, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import type { AudioLine } from '../types/toeic';
import { toeicSpeech } from '../utils/speech';

interface AudioPlayerProps {
  lines: AudioLine[];
  defaultSpeed: 0.85 | 1 | 1.15;
  lockTranscript?: boolean;
  title?: string;
}

const SPEED_OPTIONS: (0.85 | 1 | 1.15)[] = [0.85, 1, 1.15];

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  lines,
  defaultSpeed,
  lockTranscript = false,
  title = 'Audio Listening (Giọng đọc bản ngữ)',
}) => {
  const [playState, setPlayState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [speed, setSpeed] = useState<0.85 | 1 | 1.15>(defaultSpeed);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const speechAvailable = toeicSpeech.isSupported();

  // Stop audio cleanly whenever lines identity changes or component unmounts
  useEffect(() => {
    setPlayState('idle');
    setActiveLineIdx(-1);
    setSpeechError(null);
    return () => {
      toeicSpeech.stop();
    };
  }, [lines]);

  useEffect(() => {
    setSpeed(defaultSpeed);
  }, [defaultSpeed]);

  const handleTogglePlay = () => {
    if (playState === 'playing') {
      toeicSpeech.pause();
      return;
    }
    if (playState === 'paused') {
      toeicSpeech.resume();
      return;
    }
    setSpeechError(null);
    toeicSpeech.playLines(lines, {
      rate: speed,
      onLineChange: setActiveLineIdx,
      onStateChange: setPlayState,
      onEnd: () => {
        setPlayState('idle');
        setActiveLineIdx(-1);
      },
      onError: (msg) => {
        setSpeechError(msg);
        setShowTranscript(true);
      },
    });
  };

  const handleRestart = () => {
    setSpeechError(null);
    toeicSpeech.playLines(lines, {
      rate: speed,
      onLineChange: setActiveLineIdx,
      onStateChange: setPlayState,
      onEnd: () => {
        setPlayState('idle');
        setActiveLineIdx(-1);
      },
      onError: (msg) => {
        setSpeechError(msg);
        setShowTranscript(true);
      },
    });
  };

  const handleSpeedChange = (newSpeed: 0.85 | 1 | 1.15) => {
    setSpeed(newSpeed);
    toeicSpeech.setRate(newSpeed);
  };

  const currentLine = activeLineIdx >= 0 ? lines[activeLineIdx] : null;
  const canViewTranscript = !lockTranscript || !speechAvailable || Boolean(speechError);

  return (
    <div className="audio-player" aria-label="Trình phát bài nghe TOEIC">
      <div className="audio-controls">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleTogglePlay}
            disabled={!speechAvailable || lines.length === 0}
          >
            {playState === 'playing' ? <Pause size={16} /> : <Play size={16} />}
            {playState === 'playing'
              ? 'Tạm dừng'
              : playState === 'paused'
                ? 'Tiếp tục'
                : 'Phát Audio'}
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleRestart}
            disabled={!speechAvailable || lines.length === 0}
            aria-label="Phát lại từ đầu"
          >
            <RotateCcw size={15} />
            Nghe lại
          </button>

          <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Volume2 size={15} />
            {currentLine
              ? `Đang nói: ${currentLine.speaker} (${currentLine.accent ?? 'US'}) — Lượt ${activeLineIdx + 1}/${lines.length}`
              : title}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
          <div className="speed-group" role="group" aria-label="Tốc độ phát">
            {SPEED_OPTIONS.map((rate) => (
              <button
                key={rate}
                type="button"
                className="speed-btn"
                aria-pressed={speed === rate}
                onClick={() => handleSpeedChange(rate)}
              >
                {rate}x
              </button>
            ))}
          </div>

          {canViewTranscript ? (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowTranscript((prev) => !prev)}
              aria-expanded={showTranscript}
            >
              <FileText size={15} />
              {showTranscript ? 'Ẩn Transcript' : 'Xem Transcript'}
            </button>
          ) : (
            <span className="badge badge-neutral">Chế độ thi nghiêm ngặt: Ẩn Transcript</span>
          )}
        </div>
      </div>

      {(!speechAvailable || speechError) && (
        <div className="tip-box" role="status">
          {speechError ??
            'Trình duyệt không hỗ trợ giọng đọc tự động (Web Speech). Bạn có thể xem Transcript bên dưới để luyện tập bình thường.'}
        </div>
      )}

      {canViewTranscript && showTranscript && (
        <div className="transcript-box" aria-label="Lời thoại bài nghe">
          {lines.map((line, idx) => (
            <div
              key={`${idx}-${line.speaker}`}
              className={`transcript-line ${idx === activeLineIdx ? 'active' : ''}`}
            >
              <span className="speaker-tag">
                {line.speaker}
                {line.accent ? ` (${line.accent})` : ''}:
              </span>
              <span>{line.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
