import React, { useEffect, useRef, useState } from 'react';
import {
  FastForward,
  Headphones,
  Pause,
  Play,
  Rewind,
  SkipForward,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatDuration } from '../utils/scoring';

interface Mp3AudioPlayerProps {
  audioUrl: string | null;
  fileName?: string;
  defaultSpeed: 0.85 | 1 | 1.15;
  strictExamMode?: boolean;
  cueSeconds?: number;
  onAttachAudioFile?: (file: File) => void;
}

const SPEED_OPTIONS: (0.85 | 1 | 1.15)[] = [0.85, 1, 1.15];

export const Mp3AudioPlayer: React.FC<Mp3AudioPlayerProps> = ({
  audioUrl,
  fileName,
  defaultSpeed,
  strictExamMode = false,
  cueSeconds,
  onAttachAudioFile,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<0.85 | 1 | 1.15>(defaultSpeed);
  const [muted, setMuted] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  useEffect(() => {
    setSpeed(defaultSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = defaultSpeed;
    }
  }, [defaultSpeed]);

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(null);
  }, [audioUrl]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el || !audioUrl) return;
    setAudioError(null);
    if (el.paused) {
      try {
        el.playbackRate = speed;
        await el.play();
      } catch {
        setAudioError('Không thể phát file Audio này. Hãy kiểm tra định dạng (.mp3, .wav, .m4a).');
      }
    } else {
      el.pause();
    }
  };

  const handleSeek = (seconds: number) => {
    const el = audioRef.current;
    if (!el || strictExamMode) return;
    const clamped = Math.max(0, Math.min(duration || 0, seconds));
    el.currentTime = clamped;
    setCurrentTime(clamped);
  };

  const handleSpeedChange = (nextSpeed: 0.85 | 1 | 1.15) => {
    setSpeed(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const handleJumpToCue = async () => {
    const el = audioRef.current;
    if (!el || cueSeconds === undefined || strictExamMode) return;
    el.currentTime = cueSeconds;
    setCurrentTime(cueSeconds);
    if (el.paused) {
      try {
        el.playbackRate = speed;
        await el.play();
      } catch {
        // ignore autoplay block
      }
    }
  };

  return (
    <div
      className="audio-player"
      aria-label="Trình phát Audio MP3 ETS gốc"
      style={{ borderColor: 'var(--brand)' }}
    >
      <audio
        ref={audioRef}
        src={audioUrl ?? undefined}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onError={() =>
          setAudioError('File audio không đọc được trên trình duyệt này. Vui lòng nạp lại file MP3.')
        }
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file && onAttachAudioFile) {
            onAttachAudioFile(file);
          }
          e.target.value = '';
        }}
      />

      <div className="audio-controls">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={!audioUrl}
            onClick={togglePlay}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            {isPlaying ? 'Tạm dừng MP3' : 'Phát MP3 ETS'}
          </button>

          {!strictExamMode && audioUrl && (
            <>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleSeek(currentTime - 5)}
                title="Lùi 5 giây"
              >
                <Rewind size={14} />
                -5s
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => handleSeek(currentTime + 10)}
                title="Tiến 10 giây"
              >
                <FastForward size={14} />
                +10s
              </button>
            </>
          )}

          {!strictExamMode && audioUrl && cueSeconds !== undefined && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleJumpToCue}
            >
              <SkipForward size={14} />
              Tới đoạn câu này ({formatDuration(Math.floor(cueSeconds))})
            </button>
          )}

          <span
            style={{
              fontSize: '0.84rem',
              fontWeight: 700,
              color: 'var(--brand)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
            }}
          >
            <Headphones size={15} />
            {fileName ? `Audio gốc: ${fileName}` : 'Chưa gắn file MP3'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <div className="speed-group" role="group" aria-label="Tốc độ phát MP3">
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

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            aria-label={muted ? 'Bật tiếng' : 'Tắt tiếng'}
            onClick={() => {
              const next = !muted;
              setMuted(next);
              if (audioRef.current) audioRef.current.muted = next;
            }}
          >
            {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>

          {onAttachAudioFile && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={14} />
              {audioUrl ? 'Đổi MP3' : 'Nạp MP3'}
            </button>
          )}
        </div>
      </div>

      {audioUrl ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="mono-num" style={{ fontSize: '0.8rem', fontWeight: 700, minWidth: '3.2rem' }}>
            {formatDuration(Math.floor(currentTime))}
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(1, Math.floor(duration))}
            step={1}
            value={Math.floor(currentTime)}
            disabled={strictExamMode}
            aria-label="Thanh tiến trình Audio MP3"
            onChange={(e) => handleSeek(Number(e.target.value))}
            style={{ flex: 1, accentColor: 'var(--brand)', cursor: strictExamMode ? 'not-allowed' : 'pointer' }}
          />
          <span className="mono-num" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', minWidth: '3.2rem', textAlign: 'right' }}>
            {formatDuration(Math.floor(duration))}
          </span>
        </div>
      ) : (
        <div className="tip-box" role="status">
          Bộ đề này chưa có file Audio MP3 đi kèm. Bạn có thể bấm <strong>Nạp MP3</strong> ở góc phải để phát audio ETS gốc ngay trên thanh này.
        </div>
      )}

      {strictExamMode && audioUrl && (
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          Chế độ thi nghiêm ngặt đang khóa thanh tua MP3 để mô phỏng đúng phòng thi thật (tắt trong Cài đặt nếu muốn tua).
        </div>
      )}

      {audioError && (
        <div className="tip-box" role="alert">
          {audioError}
        </div>
      )}
    </div>
  );
};
