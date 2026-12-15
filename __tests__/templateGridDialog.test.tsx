import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { TemplateGridDialog, selectionAt } from '../src/components/TemplateGridDialog';

describe('selectionAt', () => {
  it('counts the columns and rows covered by a touch', () => {
    expect(selectionAt(1, 1)).toEqual({ columns: 1, rows: 1 });
    expect(selectionAt(60, 5)).toEqual({ columns: 2, rows: 1 });
    expect(selectionAt(223, 223)).toEqual({ columns: 4, rows: 4 });
  });

  it('ignores touches outside the grid', () => {
    expect(selectionAt(-1, 10)).toBeNull();
    expect(selectionAt(10, -1)).toBeNull();
    expect(selectionAt(224, 10)).toBeNull();
    expect(selectionAt(10, 224)).toBeNull();
  });
});

describe('TemplateGridDialog', () => {
  const grid = (renderer: ReactTestRenderer.ReactTestRenderer) => renderer.root.findByProps({ accessibilityLabel: 'Layout grid' });

  it('uses the chosen size through the accessibility actions', () => {
    const onSelect = jest.fn();
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    act(() => { renderer = ReactTestRenderer.create(<TemplateGridDialog visible onSelect={onSelect} onCancel={jest.fn()} />); });
    const run = (actionName: string) => act(() => grid(renderer).props.onAccessibilityAction({ nativeEvent: { actionName } }));
    run('activate');
    expect(onSelect).not.toHaveBeenCalled();
    run('increment'); run('increment'); run('increment');
    run('activate');
    expect(onSelect).toHaveBeenCalledWith(3, 3);
  });

  it('keeps the size between one and four squares', () => {
    const onSelect = jest.fn();
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    act(() => { renderer = ReactTestRenderer.create(<TemplateGridDialog visible onSelect={onSelect} onCancel={jest.fn()} />); });
    const run = (actionName: string) => act(() => grid(renderer).props.onAccessibilityAction({ nativeEvent: { actionName } }));
    for (let i = 0; i < 8; i++) { run('increment'); }
    run('activate');
    expect(onSelect).toHaveBeenLastCalledWith(4, 4);
    for (let i = 0; i < 8; i++) { run('decrement'); }
    run('activate');
    expect(onSelect).toHaveBeenLastCalledWith(1, 1);
  });

  it('cancels without choosing a layout', () => {
    const onSelect = jest.fn();
    const onCancel = jest.fn();
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    act(() => { renderer = ReactTestRenderer.create(<TemplateGridDialog visible onSelect={onSelect} onCancel={onCancel} />); });
    act(() => renderer.root.findByProps({ accessibilityLabel: 'Cancel choosing a layout' }).props.onPress());
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onSelect).not.toHaveBeenCalled();
  });
});

describe('TemplateGridDialog storyboard button', () => {
  it('is shown only when a handler is given and calls it', () => {
    const onSelectStoryboard = jest.fn();
    let renderer!: ReactTestRenderer.ReactTestRenderer;
    act(() => { renderer = ReactTestRenderer.create(<TemplateGridDialog visible onSelect={jest.fn()} onCancel={jest.fn()} />); });
    expect(renderer.root.findAllByProps({ accessibilityLabel: 'Storyboard layout' })).toHaveLength(0);
    act(() => { renderer.update(<TemplateGridDialog visible onSelect={jest.fn()} onCancel={jest.fn()} onSelectStoryboard={onSelectStoryboard} />); });
    act(() => renderer.root.findByProps({ accessibilityLabel: 'Storyboard layout' }).props.onPress());
    expect(onSelectStoryboard).toHaveBeenCalledTimes(1);
  });
});
