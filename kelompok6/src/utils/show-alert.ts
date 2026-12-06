import { Alert, Platform } from 'react-native';

export type AlertPayload =
  | {
      mode: 'alert';
      title: string;
      message: string;
      onOk?: () => void;
    }
  | {
      mode: 'confirm';
      title: string;
      message: string;
      onConfirm: () => void;
      labelYa?: string;
    };

type AlertHandler = (payload: AlertPayload) => void;

let activeHandler: AlertHandler | null = null;

/** Daftarkan host modal global agar `showAlert` & `showConfirm` tampil sebagai modal bertema aplikasi. */
export const registerAlertHandler = (handler: AlertHandler) => {
  activeHandler = handler;
  return () => {
    if (activeHandler === handler) activeHandler = null;
  };
};

/** Alert yang jalan di HP dan di web (memakai modal global jika terpasang, fallback ke Alert bawaan). */
export const showAlert = (title: string, message: string, onOk?: () => void) => {
  if (activeHandler) {
    activeHandler({ mode: 'alert', title, message, onOk });
    return;
  }
  if (Platform.OS === 'web') {
    window.alert(`${title}\n${message}`);
    onOk?.();
  } else {
    Alert.alert(title, message, [{ text: 'OK', onPress: onOk }], { cancelable: false });
  }
};

/** Dialog konfirmasi Batal/Ya yang jalan di HP dan di web. */
export const showConfirm = (
  title: string,
  message: string,
  onConfirm: () => void,
  labelYa = 'Hapus'
) => {
  if (activeHandler) {
    activeHandler({ mode: 'confirm', title, message, onConfirm, labelYa });
    return;
  }
  if (Platform.OS === 'web') {
    if (window.confirm(`${title}\n${message}`)) onConfirm();
  } else {
    Alert.alert(title, message, [
      { text: 'Batal', style: 'cancel' },
      { text: labelYa, style: 'destructive', onPress: onConfirm },
    ]);
  }
};
