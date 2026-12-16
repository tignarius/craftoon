import React from 'react';
import { Modal, SafeAreaView, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { AppText as Text } from './AppText';

interface Props {
  visible: boolean;
  showMark: boolean;
  onChangeShowMark: (value: boolean) => void;
  onShare: () => void;
  onCancel: () => void;
  pageCount?: number;
  scope?: ShareScope;
  onChangeScope?: (scope: ShareScope) => void;
}

export type ShareScope = 'page' | 'strip';

// Pro only: choose what to share (this page, or every page as one long strip) and whether the
// image carries the "Made with Craftoon" label.
export function ShareImageDialog({ visible, showMark, onChangeShowMark, onShare, onCancel, pageCount = 1, scope = 'page', onChangeScope }: Props) {
  return <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}
    supportedOrientations={['portrait', 'landscape']}>
    <SafeAreaView style={styles.overlay}>
      <View style={styles.card} accessibilityViewIsModal>
        <Text style={styles.title}>Share image</Text>
        <Text style={styles.description}>{scope === 'strip'
          ? 'Share every page as one long picture, ready for webtoon sites.' : 'Share this page as a picture.'}</Text>
        {pageCount > 1 && onChangeScope && <View style={styles.scopes}>
          {([['page', 'This page'], ['strip', 'Whole comic\n(long strip)']] as const).map(([value, label]) =>
            <TouchableOpacity key={value} accessibilityRole="radio" accessibilityState={{ selected: scope === value }}
              accessibilityLabel={label.replace('\n', ' ')} onPress={() => onChangeScope(value)}
              style={[styles.scope, scope === value && styles.scopeSelected]}>
              <Text style={[styles.scopeText, scope === value && styles.scopeTextSelected]}>{label}</Text>
            </TouchableOpacity>)}
        </View>}
        <View style={styles.row}>
          <Text style={styles.label}>Add “Made with Craftoon”</Text>
          <Switch accessibilityLabel="Add Made with Craftoon label" value={showMark}
            onValueChange={onChangeShowMark} trackColor={{ true: '#0D9488' }} />
        </View>
        <View style={styles.actions}>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Cancel sharing"
            onPress={onCancel} style={styles.button}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Share image"
            onPress={onShare} style={[styles.button, styles.shareButton]}>
            <Text style={styles.shareText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  </Modal>;
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.35)', alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { width: '100%', maxWidth: 420, padding: 24, borderRadius: 20, backgroundColor: '#FFFFFF' },
  title: { fontSize: 22, fontWeight: '700', color: '#0F172A' },
  // Two lines tall so the dialog does not jump when the text changes with the chosen scope.
  description: { fontSize: 15, lineHeight: 20, minHeight: 40, marginTop: 8, color: '#64748B' },
  scopes: { flexDirection: 'row', gap: 8, marginTop: 16 },
  scope: { flex: 1, minHeight: 56, paddingHorizontal: 8, alignItems: 'center', justifyContent: 'center', borderRadius: 10, borderWidth: 1, borderColor: '#CBD5E1' },
  scopeSelected: { backgroundColor: '#CCFBF1', borderColor: '#0D9488' },
  // Same weight in every state so selecting an option never reflows the text.
  scopeText: { fontSize: 15, fontWeight: '600', color: '#475569', textAlign: 'center' },
  scopeTextSelected: { color: '#0F766E' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20, gap: 12 },
  label: { fontSize: 17, color: '#0F172A', flexShrink: 1 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 24 },
  button: { minWidth: 88, minHeight: 48, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  shareButton: { backgroundColor: '#0D9488' },
  shareText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  cancelText: { color: '#475569', fontSize: 16 },
});
