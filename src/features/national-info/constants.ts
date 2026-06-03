import { Easing, LinearTransition } from 'react-native-reanimated';

export const PRIMARY_RADIO_FREQUENCY_STORAGE_KEY =
  '@national-info/primary-radio-frequency-id';

/** Default primary station until user picks another (DR P1). */
export const DEFAULT_PRIMARY_RADIO_FREQUENCY_ID = 'FM 93.0|DR P1';

/** Smooth swap when reordering rows — no spring overshoot. */
export const radioRowLayoutTransition = LinearTransition.duration(240).easing(
  Easing.out(Easing.cubic),
);
