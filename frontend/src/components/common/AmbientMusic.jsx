import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../../hooks/useLanguage';
import { useUI } from '../../hooks/useUI';

const VIDEO_ID = 'n9iKoJ9ZE-Q';
const LOBBY_PATHS = new Set(['/', '/progress', '/settings']);
const ENABLED_KEY = 'vietninie_bgm_enabled';
const VOLUME_KEY = 'vietninie_bgm_volume';

function readInitialEnabled() {
  try {
    return localStorage.getItem(ENABLED_KEY) !== 'false';
  } catch {
    return true;
  }
}

function readInitialVolume() {
  try {
    const raw = localStorage.getItem(VOLUME_KEY);
    if (raw === null) return 15;
    const n = Number(raw);
    return Number.isFinite(n) ? Math.min(100, Math.max(0, Math.round(n))) : 15;
  } catch {
    return 15;
  }
}

/**
 * Gentle background music (YouTube IFrame API, video n9iKoJ9ZE-Q).
 * - ONLY appears and plays on lobby pages (/, /progress, /settings) with no lesson modal open.
 * - Automatically pauses & hides completely inside any lesson/study screen.
 * - Defaults to a soft 15% volume and ducks temporarily when TTS pronunciation plays.
 */
export default function AmbientMusic() {
  const { pathname } = useLocation();
  const { lessonsOpen, placementOpen, insightId } = useUI();
  const { pick } = useLanguage();

  const isLobby = LOBBY_PATHS.has(pathname) && !lessonsOpen && !placementOpen && insightId == null;

  const [enabled, setEnabled] = useState(readInitialEnabled);
  const [volume, setVolume] = useState(readInitialVolume);
  const [showSlider, setShowSlider] = useState(false);
  const [playing, setPlaying] = useState(false);

  const mountRef = useRef(null);
  const playerRef = useRef(null);
  const readyRef = useRef(false);
  const duckTimerRef = useRef(null);
  const stateRef = useRef({ isLobby, enabled, volume });

  stateRef.current = { isLobby, enabled, volume };

  useEffect(() => {
    try {
      localStorage.setItem(ENABLED_KEY, String(enabled));
    } catch {
      /* ignore */
    }
  }, [enabled]);

  useEffect(() => {
    try {
      localStorage.setItem(VOLUME_KEY, String(volume));
    } catch {
      /* ignore */
    }
    if (readyRef.current && playerRef.current) {
      try {
        playerRef.current.setVolume(volume);
      } catch {
        /* ignore */
      }
    }
  }, [volume]);

  // Load YouTube IFrame API once and create a hidden looping audio player.
  useEffect(() => {
    let disposed = false;

    const initPlayer = () => {
      if (disposed || !mountRef.current || playerRef.current || !window.YT?.Player) return;
      try {
        playerRef.current = new window.YT.Player(mountRef.current, {
          height: '1',
          width: '1',
          videoId: VIDEO_ID,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            playlist: VIDEO_ID,
            modestbranding: 1,
            playsinline: 1,
            rel: 0
          },
          events: {
            onReady: (e) => {
              if (disposed) return;
              readyRef.current = true;
              try {
                e.target.setVolume(stateRef.current.volume);
                if (stateRef.current.isLobby && stateRef.current.enabled) {
                  e.target.playVideo();
                } else {
                  e.target.pauseVideo();
                }
              } catch {
                /* ignore */
              }
            },
            onStateChange: (e) => {
              if (disposed) return;
              // 1 = PLAYING, 0 = ENDED
              if (e.data === 1) {
                setPlaying(true);
                if (!stateRef.current.isLobby || !stateRef.current.enabled) {
                  try {
                    e.target.pauseVideo();
                  } catch {
                    /* ignore */
                  }
                }
              } else if (e.data === 0) {
                try {
                  if (stateRef.current.isLobby && stateRef.current.enabled) {
                    e.target.seekTo(0);
                    e.target.playVideo();
                  }
                } catch {
                  /* ignore */
                }
              } else if (e.data === 2 || e.data === -1) {
                setPlaying(false);
              }
            },
            onError: () => {
              setPlaying(false);
            }
          }
        });
      } catch {
        /* ignore sandbox/network errors */
      }
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === 'function') prevReady();
        initPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.head.appendChild(tag);
      }
    }

    return () => {
      disposed = true;
      clearTimeout(duckTimerRef.current);
      try {
        playerRef.current?.destroy?.();
      } catch {
        /* ignore */
      }
      playerRef.current = null;
      readyRef.current = false;
    };
  }, []);

  // Pause immediately in lessons, resume gently in lobby pages.
  useEffect(() => {
    if (!readyRef.current || !playerRef.current) return;
    try {
      if (isLobby && enabled && volume > 0) {
        playerRef.current.setVolume(volume);
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
        setPlaying(false);
      }
    } catch {
      /* ignore */
    }
  }, [isLobby, enabled, volume]);

  // Unlock autoplay on first user gesture when on a lobby page.
  useEffect(() => {
    if (!isLobby || !enabled) return undefined;
    const unlock = () => {
      if (!readyRef.current || !playerRef.current) return;
      try {
        const st = playerRef.current.getPlayerState?.();
        if (st !== 1 && stateRef.current.isLobby && stateRef.current.enabled && stateRef.current.volume > 0) {
          playerRef.current.setVolume(stateRef.current.volume);
          playerRef.current.playVideo();
        }
      } catch {
        /* ignore */
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [isLobby, enabled]);

  // Duck background music softly whenever TTS pronunciation plays.
  useEffect(() => {
    const onTts = () => {
      if (!readyRef.current || !playerRef.current) return;
      try {
        playerRef.current.setVolume(Math.min(stateRef.current.volume, 4));
        clearTimeout(duckTimerRef.current);
        duckTimerRef.current = setTimeout(() => {
          try {
            if (stateRef.current.isLobby && stateRef.current.enabled) {
              playerRef.current?.setVolume(stateRef.current.volume);
            }
          } catch {
            /* ignore */
          }
        }, 2800);
      } catch {
        /* ignore */
      }
    };
    window.addEventListener('vietninie:tts-speak', onTts);
    return () => {
      window.removeEventListener('vietninie:tts-speak', onTts);
      clearTimeout(duckTimerRef.current);
    };
  }, []);

  const toggleEnabled = () => {
    setEnabled((prev) => {
      const next = !prev;
      if (readyRef.current && playerRef.current) {
        try {
          if (next && isLobby) {
            const v = volume === 0 ? 15 : volume;
            if (volume === 0) setVolume(15);
            playerRef.current.setVolume(v);
            playerRef.current.playVideo();
          } else {
            playerRef.current.pauseVideo();
            setPlaying(false);
          }
        } catch {
          /* ignore */
        }
      }
      return next;
    });
  };

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: -9999,
          top: -9999,
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: 'none',
          overflow: 'hidden'
        }}
      >
        <div ref={mountRef} />
      </div>

      {isLobby && (
        <div className="ambient-bgm-bar" role="region" aria-label={pick('Nhạc nền', '背景音乐')}>
          <button
            type="button"
            className="ambient-bgm-toggle"
            onClick={toggleEnabled}
            aria-pressed={enabled}
            title={enabled ? pick('Tắt nhạc nền', '暂停背景音乐') : pick('Bật nhạc nền', '播放背景音乐')}
          >
            <span aria-hidden="true">{enabled && volume > 0 ? (playing ? '🎵' : '🎶') : '🔇'}</span>
            <span className="ambient-bgm-label">{pick('Nhạc nền', '背景音乐')}</span>
          </button>

          <button
            type="button"
            className="ambient-bgm-vol-btn"
            onClick={() => setShowSlider((s) => !s)}
            aria-expanded={showSlider}
            title={pick('Chỉnh âm lượng nhạc nền', '调节音量')}
          >
            {enabled ? `${volume}%` : pick('Tắt', '已关')}
          </button>

          {showSlider && (
            <div className="ambient-bgm-slider-wrap">
              <input
                type="range"
                min={0}
                max={60}
                value={Math.min(volume, 60)}
                aria-label={pick('Âm lượng nhạc nền', '背景音乐音量')}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setVolume(val);
                  if (val > 0 && !enabled) setEnabled(true);
                }}
              />
            </div>
          )}
        </div>
      )}
    </>
  );
}
