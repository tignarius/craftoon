import React from 'react';
import { Modal, SafeAreaView, StyleSheet, Switch, TouchableOpacity, View } from 'react-native';
import { AppText as Text } from './AppText';

interface Props {
  visible: boolean;
  showMark: boolean;
  onChangeShowMark: (value: boolean) => void;
  onShare: () => void;
  onCancel: () => void;
}

// Pro only: choose whether the shared image carries the "Made with Craftoon" label.
export function ShareImageDialog({ visible, showMark, onChangeShowMark, onShare, onCancel }: Props) {
  return <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}
    supportedOrientations={['portrait', 'landscape']}>
    <SafeAreaView style={styles.overlay}>
      <View style={styles.card} accessibilityViewIsModal>
        <Text style={styles.title}>Share image</Text>
        <Text style={styles.description}>Share this page as a picture.</Text>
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
  description: { fontSize: 15, marginTop: 8, color: '#64748B' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20, gap: 12 },
  label: { fontSize: 17, color: '#0F172A', flexShrink: 1 },
  actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 24 },
  button: { minWidth: 88, minHeight: 48, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', borderRadius: 10 },
  shareButton: { backgroundColor: '#0D9488' },
  shareText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  cancelText: { color: '#475569', fontSize: 16 },
});
