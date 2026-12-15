import React, { useRef } from 'react';
import { CanvasPickerAnchor, measureCanvasPickerAnchor } from './CanvasOrientationPicker';
import { AppText as Text } from './AppText';
import { PageNavigator } from './PageNavigator';
import { ScreenHeader } from './ScreenHeader';
import { iconColors, screenChrome } from './screenChrome';
import { TemplatePicker } from './TemplatePicker';
import {
  View,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import {
  File,
  Download,
  Check,
  LibraryBig,
  SquarePen,
  Glasses,
  Undo2,
  Redo2,
  PanelsTopLeft,
  Sparkles,
} from 'lucide-react-native';

interface HeaderProps {
  reading?: boolean;
  horizontalInset?: number;
  pageMenuDismissSignal?: number;
  showHistory?: boolean;
  canUndo?: boolean;
  canRedo?: boolean;
  onUndo?: () => void;
  onRedo?: () => void;
  onEdit?: () => void;
  onRead?: () => void;
  currentPageIndex: number;
  totalPages: number;
  onNewStory: (anchor?: CanvasPickerAnchor) => void;
  onLoadStory: () => void;
  onSaveStory: () => void;
  saveConfirmed?: boolean;
  onPrint: () => void;
  onEmail?: () => void;
  onShare?: () => void;
  emailing?: boolean;
  onPrevPage: () => void;
  onNextPage: () => void;
  onAddPage: () => void;
  onDeletePage?: () => void;
  onCreateLayout: (columns: number, rows: number) => void;
  onCreateStoryboard?: () => void;
  onAutoArrange?: () => void;
  canAutoArrange?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  reading = false, horizontalInset,
  pageMenuDismissSignal,
  currentPageIndex, totalPages,
  showHistory = false, canUndo = false, canRedo = false, onUndo, onRedo,
  onEdit,
  onRead,
  onNewStory,
  onLoadStory,
  onSaveStory,
  saveConfirmed = false,
  onPrint,
  onEmail, onShare, emailing = false,
  onCreateLayout, onCreateStoryboard, onAutoArrange, canAutoArrange = false,
  onPrevPage, onNextPage, onAddPage, onDeletePage,
}) => {
  const newButton = useRef<View>(null);
  const openNew = () => {
    measureCanvasPickerAnchor(newButton, onNewStory);
  };
  return (
    <ScreenHeader horizontalInset={horizontalInset} mode={reading ? 'reader' : 'canvas'} pageCount={totalPages} onPrint={reading ? onPrint : undefined} printDisabled={emailing}
      onShare={reading ? onShare : undefined} onEmail={reading ? onEmail : undefined} emailLabel="Email comic" emailing={emailing}
      trailing={!reading ? <PageNavigator dismissSignal={pageMenuDismissSignal} currentPageIndex={currentPageIndex} totalPages={totalPages}
        onPrevious={onPrevPage} onNext={onNextPage} onAddPage={onAddPage} onDeletePage={onDeletePage} /> : undefined}>
      <View style={styles.actionGroup}>
        <TouchableOpacity accessibilityRole="button" accessibilityLabel="Open Library"
          style={screenChrome.action} onPress={onLoadStory} activeOpacity={0.7}>
          <LibraryBig size={22} color={iconColors.library} />
        </TouchableOpacity>
        {!reading && <TouchableOpacity accessibilityRole="button" accessibilityLabel="Read comic"
          style={screenChrome.action} onPress={onRead} activeOpacity={0.7}>
          <Glasses size={22} color={iconColors.read} />
        </TouchableOpacity>}
        {!reading && <View ref={newButton} collapsable={false}><TouchableOpacity accessibilityRole="button" accessibilityLabel="New"
          accessibilityHint="Start a blank comic" style={screenChrome.action} onPress={openNew} activeOpacity={0.7}>
          <File size={22} color={iconColors.newComic} />
        </TouchableOpacity></View>}
        <TouchableOpacity accessibilityRole="button" accessibilityLabel={reading ? 'Edit comic' : 'Save comic'}
          style={screenChrome.action} onPress={reading ? onEdit : onSaveStory} activeOpacity={0.7}>
          {reading ? <SquarePen size={22} color={iconColors.canvas} /> : saveConfirmed
            ? <Check size={22} color="#059669" /> : <Download size={24} strokeWidth={2.5} color={iconColors.save} />}
          {!reading && saveConfirmed && <View style={styles.savedToast} pointerEvents="none">
            <Text style={styles.savedText} accessibilityLiveRegion="polite">Saved</Text>
          </View>}
        </TouchableOpacity>
        {!reading && <View style={screenChrome.action}>
          <TemplatePicker onSelect={onCreateLayout} onSelectStoryboard={onCreateStoryboard} />
        </View>}
        {!reading && onAutoArrange && <TouchableOpacity accessibilityRole="button" accessibilityLabel="Auto arrange panels"
          accessibilityHint="Fit panels across the page with template spacing, keeping the occupied height"
          accessibilityState={{ disabled: !canAutoArrange }} disabled={!canAutoArrange}
          style={[screenChrome.action, !canAutoArrange && styles.disabledBtn]} onPress={onAutoArrange} activeOpacity={0.7}>
          <View style={styles.autoArrangeIcon}>
            <PanelsTopLeft size={22} color="#1ABC9C" style={styles.autoArrangePanels} />
            <Sparkles size={14} color="#1ABC9C" strokeWidth={2.2} style={styles.autoArrangeMagic} />
          </View>
        </TouchableOpacity>}
        {!reading && showHistory && <>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Undo"
            accessibilityState={{ disabled: !canUndo }} disabled={!canUndo}
            style={[screenChrome.action, !canUndo && styles.disabledBtn]} onPress={onUndo}>
            <Undo2 size={22} color={iconColors.canvas} />
          </TouchableOpacity>
          <TouchableOpacity accessibilityRole="button" accessibilityLabel="Redo"
            accessibilityState={{ disabled: !canRedo }} disabled={!canRedo}
            style={[screenChrome.action, !canRedo && styles.disabledBtn]} onPress={onRedo}>
            <Redo2 size={22} color={iconColors.canvas} />
          </TouchableOpacity>
        </>}
      </View>

    </ScreenHeader>
  );
};

const styles = StyleSheet.create({
  autoArrangeIcon: { width: 22, height: 22 },
  autoArrangePanels: { position: 'absolute', left: 0, top: 0 },
  autoArrangeMagic: { position: 'absolute', right: -7, top: -7, backgroundColor: '#FFFFFF', borderRadius: 3 },
  actionGroup: {
    flexDirection: 'row',
    gap: 4,
  },
  savedToast: { position: 'absolute', top: 44, minWidth: 64, paddingHorizontal: 12,
    paddingVertical: 6, borderRadius: 10, backgroundColor: '#ECFDF5',
    borderWidth: StyleSheet.hairlineWidth, borderColor: '#A7F3D0',
    shadowColor: '#064E3B', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  savedText: { fontSize: 12, fontWeight: '600', color: '#047857', textAlign: 'center' },
  disabledBtn: {
    opacity: 0.35,
  },
});
