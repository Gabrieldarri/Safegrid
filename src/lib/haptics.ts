import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

async function runHaptic(feedback: () => Promise<void>) {
  if (Platform.OS === 'web') {
    return;
  }

  try {
    await feedback();
  } catch {
    // Unsupported devices or disabled haptics — ignore.
  }
}

export function hapticLightPress() {
  void runHaptic(() =>
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  );
}

export function hapticSuccess() {
  void runHaptic(() =>
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  );
}

export function hapticError() {
  void runHaptic(() =>
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error),
  );
}

export function hapticWarning() {
  void runHaptic(() =>
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning),
  );
}
