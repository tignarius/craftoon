import React, { useRef, useState } from 'react';
import { Modal, PanResponder, SafeAreaView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { AppText as Text } from './AppText';
import { GRID_LIMIT } from '../utils/panelGrid';
import { StoryboardGlyph } from './StoryboardGlyph';

interface Props {
  visible: boolean;
  onSelect: (columns: number, rows: number) => void;
  onSelectStoryboard?: () => void;
  onCancel: () => void;
}

const CELL = 56;
type Selection = { columns: number; rows: number } | null;

// Maps a touch position inside the grid to the number of columns and rows it covers.
export function selectionAt(x: number, y: number): Selection {
  const extent = GRID_LIMIT * CELL;
  if (x < 0 || y < 0 || x >= extent || y >= extent) { return null; }
  return { columns: Math.floor(x / CELL) + 1, rows: Math.floor(y / CELL) + 1 };
}

// A larger, centered version of the toolbar template grid. A tap applies the layout; a drag
// previews the size and applies it on release, so both fingers and Apple Pencil work.
export function TemplateGridDialog({ visible, onSelect, onSelectStoryboard, onCancel }: Props) {
  const [selection, setSelection] = useState<Selection>(null);
  const selectionRef = useRef<Selection>(null);
  const startRef = useRef({ x: 0, y: 0 });
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  const update = (dx: number, dy: number) => {
    const next = selectionAt(startRef.current.x + dx, startRef.current.y + dy);
    if (next?.columns !== selectionRef.current?.columns || next?.rows !== selectionRef.current?.rows) {
      selectionRef.current = next;
      setSelection(next);
    }
    return next;
  };

  const reset = () => { selectionRef.current = null; setSelection(null); };

  const responder = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: event => {
      startRef.current = { x: event.nativeEvent.locationX, y: event.nativeEvent.locationY };
      update(0, 0);
    },
    onPanResponderMove: (_, gesture) => { update(gesture.dx, gesture.dy); },
    onPanResponderRelease: (_, gesture) => {
      const value = update(gesture.dx, gesture.dy);
      reset();
      if (value) { onSelectRef.current(value.columns, value.rows); }
    },
    onPanResponderTerminate: reset,
    onPanResponderTerminationRequest: () => false,
  })).current;

  const choose = (count: number) => { reset(); onSelectRef.current(count, count); };

  return <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}
    supportedOrientations={['portrait', 'landscape']}>
    <SafeAreaView style={styles.overlay}>
      <View style={styles.card} accessibilityViewIsModal>
        <Text style={styles.title}>Choose a layout</Text>
        <Text style={styles.description}>Tap a square. Drag to change the size.</Text>
        <View collapsable={false} style={styles.grid} {...responder.panHandlers}
          accessible accessibilityRole="adjustable" accessibilityLabel="Layout grid"
          accessibilityHint="Swipe up or down to choose a size, then double-tap to use it."
          accessibilityValue={{ text: selection ? `${selection.columns} by ${selection.rows}` : 'No layout selected' }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }, { name: 'activate' }]}
          onAccessibilityAction={event => {
            const action = event.nativeEvent.actionName;
            const current = selectionRef.current?.columns ?? 0;
            if (action === 'activate') { if (current > 0) { choose(current); } return; }
            const count = Math.max(1, Math.min(GRID_LIMIT, current + (action === 'increment' ? 1 : -1)));
            selectionRef.current = { columns: count, rows: count };
            setSelection(selectionRef.current);
          }}>
          {Array.from({ length: GRID_LIMIT * GRID_LIMIT }, (_, index) => {
            const column = index % GRID_LIMIT;
            const row = Math.floor(index / GRID_LIMIT);
            const active = selection && column < selection.columns && row < selection.rows;
            return <View key={index} pointerEvents="none" style={[styles.cell, active && styles.cellActive]} />;
          })}
        </View>
        <Text style={styles.size}>{selection ? `${selection.columns} × ${selection.rows}` : ' '}</Text>
        {onSelectStoryboard && <TouchableOpacity accessibilityRole="button" accessibilityLabel="Storyboard layout"
          accessibilityHint="Drawing frames with ruled note panels" onPress={() => { reset(); onSelectStoryboard(); }}
          activeOpacity={0.7} style={styles.storyboardButton}>
          <StoryboardGlyph size={26} color="#475569" />
          <Text style={styles.storyboardText}>Storyboard</Text>
        </TouchableOpacity>}
        <View style={styles.actions}>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Cancel choosing a layout"
            onPress={onCancel} style={styles.button}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  </Modal>;
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.35)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { padding: 24, borderRadius: 20, backgroundColor: '#FFFFFF', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '700', color: '#0F172A' },
  description: { fontSize: 15, marginTop: 6, marginBottom: 16, color: '#64748B' },
  grid: { width: GRID_LIMIT * CELL, height: GRID_LIMIT * CELL, flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: CELL - 8, height: CELL - 8, margin: 4, borderWidth: 2, borderColor: '#CBD5E1', borderRadius: 8, backgroundColor: '#F8FAFC' },
  cellActive: { backgroundColor: '#CCFBF1', borderColor: '#0D9488' },
  storyboardButton: { width: GRID_LIMIT * CELL, marginTop: 8, minHeight: 48, flexDirection: 'row', gap: 10, alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: '#CBD5E1', borderRadius: 10, backgroundColor: '#F8FAFC' },
  storyboardText: { fontSize: 17, fontWeight: '700', color: '#475569' },
  size: { marginTop: 12, minHeight: 28, fontSize: 20, fontWeight: '700', color: '#0F766E' },
  actions: { alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'flex-end', marginTop: 8 },
  button: { minWidth: 88, minHeight: 48, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  cancelText: { color: '#475569', fontSize: 16 },
});
