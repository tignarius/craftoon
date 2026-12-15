import React from 'react';
import { ClipPath, Defs, G, Line, Polygon } from 'react-native-svg';
import { PAPER_LINE_COLOR, PAPER_LINE_SPACING, PAPER_LINE_WIDTH, paperLineYs } from '../utils/panelPaper';

interface Props {
  id: string;
  points: string; // The panel outline, so lines never leave a reshaped panel.
  width: number;
  height: number;
  scale?: number; // Zoom factor of the drawing space (focused panels are enlarged).
}

// Ruled lines for note-taking panels. Render inside the panel's paper <Svg>.
export function PanelRules({ id, points, width, height, scale = 1 }: Props) {
  const lines = paperLineYs(height, PAPER_LINE_SPACING * scale);
  if (!lines.length) { return null; }
  const clip = `rules-${id}`;
  return <>
    <Defs><ClipPath id={clip}><Polygon points={points} /></ClipPath></Defs>
    <G clipPath={`url(#${clip})`} testID={`panel-rules-${id}`}>
      {lines.map(y => <Line key={y} x1={0} x2={width} y1={y} y2={y}
        stroke={PAPER_LINE_COLOR} strokeWidth={PAPER_LINE_WIDTH * scale} />)}
    </G>
  </>;
}
