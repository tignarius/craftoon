import React from 'react';
import Svg, { Line, Rect } from 'react-native-svg';

interface Props { size?: number; color?: string }

// A tiny storyboard: two rows of a drawing frame beside ruled note lines.
export function StoryboardGlyph({ size = 24, color = '#475569' }: Props) {
  return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" accessibilityElementsHidden>
    {[3, 13].map(y => <React.Fragment key={y}>
      <Rect x={2} y={y} width={11} height={8} rx={1.5} stroke={color} strokeWidth={1.8} />
      <Line x1={16} x2={22} y1={y + 2} y2={y + 2} stroke={color} strokeWidth={1.6} strokeLinecap="round" />
      <Line x1={16} x2={22} y1={y + 6} y2={y + 6} stroke={color} strokeWidth={1.6} strokeLinecap="round" />
    </React.Fragment>)}
  </Svg>;
}
