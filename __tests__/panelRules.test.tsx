import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { Line } from 'react-native-svg';
import { PanelRules } from '../src/components/PanelRules';

const render = (props: Partial<React.ComponentProps<typeof PanelRules>> = {}) => {
  let renderer!: ReactTestRenderer.ReactTestRenderer;
  act(() => {
    renderer = ReactTestRenderer.create(<PanelRules id="p" points="0,0 100,0 100,100 0,100" width={100} height={100} {...props} />);
  });
  return renderer;
};

describe('PanelRules', () => {
  it('draws one line per ruling', () => {
    expect(render({ height: 200 }).root.findAllByType(Line)).toHaveLength(3);
  });

  it('spaces the lines wider in a zoomed (focused) panel', () => {
    expect(render({ height: 400, scale: 2 }).root.findAllByType(Line)).toHaveLength(3);
  });

  it('draws nothing in a panel shorter than one line', () => {
    expect(render({ height: 50 }).root.findAllByType(Line)).toHaveLength(0);
  });
});
