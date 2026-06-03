import { DEFAULT_PRIMARY_RADIO_FREQUENCY_ID } from '../constants';
import type { RadioFrequency } from '../types/radioFrequency';

export function getRadioFrequencyId(
  item: Pick<RadioFrequency, 'frequency' | 'station'>,
): string {
  return `${item.frequency}|${item.station}`;
}

export function resolvePrimaryRadioId(
  frequencies: RadioFrequency[],
  primaryId: string,
): string {
  if (frequencies.some((f) => getRadioFrequencyId(f) === primaryId)) {
    return primaryId;
  }

  return DEFAULT_PRIMARY_RADIO_FREQUENCY_ID;
}

export function orderRadioFrequenciesWithPrimary(
  frequencies: RadioFrequency[],
  primaryId: string,
): RadioFrequency[] {
  const resolvedPrimaryId = resolvePrimaryRadioId(frequencies, primaryId);

  const withPrimaryFlag = frequencies.map((item) => ({
    ...item,
    isPrimary: getRadioFrequencyId(item) === resolvedPrimaryId,
  }));

  const primary = withPrimaryFlag.find((item) => item.isPrimary);
  const rest = withPrimaryFlag.filter((item) => !item.isPrimary);

  return primary ? [primary, ...rest] : withPrimaryFlag;
}
