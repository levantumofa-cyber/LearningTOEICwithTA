import React, { useState } from 'react';
import { getPart1Photo } from '../data/part1Photos';
import { Part1SceneSvg } from '../data/part1Scenes';

/** Tranh Part 1: dùng ảnh chụp nếu có, còn lại (hoặc khi ảnh không tải được) dùng hình vẽ SVG. */
export const Part1Scene: React.FC<{ sceneId: string }> = ({ sceneId }) => {
  const [failedId, setFailedId] = useState<string | null>(null);
  const photo = getPart1Photo(sceneId);

  if (!photo || failedId === sceneId) return <Part1SceneSvg sceneId={sceneId} />;
  return (
    <img
      key={sceneId}
      className="scene-photo"
      src={photo.url}
      alt={photo.alt}
      width={1248}
      height={832}
      onError={() => setFailedId(sceneId)}
    />
  );
};
