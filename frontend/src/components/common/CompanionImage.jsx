import { useState } from 'react';
import { CompanionAvatarSvg } from './SceneIllustration';

/**
 * Renders a static companion PNG (from ./companions/*.png) with:
 *   * graceful onError fallback to inline CompanionAvatarSvg
 *   * grayscale + opacity 0.35 locked silhouette styling
 */
export default function CompanionImage({ id, src, alt = '', unlocked = false, size = 48, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <CompanionAvatarSvg id={id} unlocked={unlocked} size={size} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`companion-img ${unlocked ? 'is-unlocked' : 'is-locked'} ${className}`}
    />
  );
}
