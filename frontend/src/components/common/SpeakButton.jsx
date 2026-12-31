import { speak } from '../../services/audio';

/** Plays TTS for `text`. Supports optional `rate` (e.g. 0.75 slow mode). */
export default function SpeakButton({
  text,
  lang = 'zh-CN',
  rate,
  className = 'action-icon-btn',
  stopPropagation = false,
  onAfterSpeak,
  children,
  ...rest
}) {
  return (
    <button
      type="button"
      data-sfx="none"
      className={className}
      onClick={(e) => {
        if (stopPropagation) e.stopPropagation();
        speak(text, lang, rate ? { rate } : undefined);
        if (onAfterSpeak) onAfterSpeak();
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
