import { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { DesignTokens, StickyMilkFonts } from '@/constants/design-tokens';
import { registerAlertHandler, type AlertPayload } from '@/utils/show-alert';

const C = DesignTokens.color;

/**
 * Host modal global untuk `showAlert` dan `showConfirm` agar seluruh notifikasi
 * memakai tampilan modal bertema Sticky Milk (bukan dialog bawaan OS).
 */
export default function AppAlertHost() {
  const [antrean, setAntrean] = useState<AlertPayload[]>([]);
  const aktif = antrean[0] ?? null;

  useEffect(() => {
    return registerAlertHandler((payload) => {
      setAntrean((prev) => [...prev, payload]);
    });
  }, []);

  const tutup = () => {
    setAntrean((prev) => prev.slice(1));
  };

  const handleOk = () => {
    const callback = aktif?.mode === 'alert' ? aktif.onOk : undefined;
    tutup();
    callback?.();
  };

  const handleConfirm = () => {
    const callback = aktif?.mode === 'confirm' ? aktif.onConfirm : undefined;
    tutup();
    callback?.();
  };

  if (!aktif) return null;

  const isConfirm = aktif.mode === 'confirm';

  return (
    <Modal visible transparent animationType="fade" onRequestClose={isConfirm ? tutup : handleOk}>
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <View style={[styles.iconWrap, isConfirm && styles.iconWrapDanger]}>
            <Ionicons
              name={isConfirm ? 'alert-circle-outline' : 'information-circle-outline'}
              size={28}
              color={isConfirm ? C.danger : C.primary}
            />
          </View>

          <Text style={styles.title}>{aktif.title}</Text>
          {aktif.message ? <Text style={styles.message}>{aktif.message}</Text> : null}

          {isConfirm ? (
            <View style={styles.row}>
              <TouchableOpacity
                style={[styles.btn, styles.cancelBtn]}
                activeOpacity={0.8}
                onPress={tutup}
              >
                <Text style={styles.cancelText}>Batal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.btn, styles.dangerBtn]}
                activeOpacity={0.85}
                onPress={handleConfirm}
              >
                <Text style={styles.primaryText}>{aktif.labelYa ?? 'Hapus'}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={[styles.btn, styles.primaryBtn, styles.fullBtn]}
              activeOpacity={0.85}
              onPress={handleOk}
            >
              <Text style={styles.primaryText}>OK</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: C.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  dialog: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: C.background,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: C.sand,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  iconWrapDanger: {
    backgroundColor: C.dangerSoft,
  },
  title: {
    fontFamily: StickyMilkFonts.heading,
    fontSize: 18,
    color: C.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  message: {
    fontFamily: StickyMilkFonts.body,
    fontSize: 14,
    lineHeight: 20,
    color: C.textMuted,
    textAlign: 'center',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    alignSelf: 'stretch',
  },
  btn: {
    flex: 1,
    height: 44,
    borderRadius: DesignTokens.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullBtn: {
    flex: 0,
    alignSelf: 'stretch',
  },
  primaryBtn: {
    backgroundColor: C.primary,
  },
  dangerBtn: {
    backgroundColor: C.danger,
  },
  cancelBtn: {
    backgroundColor: C.surface,
    borderWidth: 1.5,
    borderColor: C.border,
  },
  primaryText: {
    fontFamily: StickyMilkFonts.heading,
    fontSize: 15,
    color: C.white,
  },
  cancelText: {
    fontFamily: StickyMilkFonts.headingSemi,
    fontSize: 15,
    color: C.textDark,
  },
});
