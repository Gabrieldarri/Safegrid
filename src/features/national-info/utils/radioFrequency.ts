import { DEFAULT_PRIMARY_RADIO_FREQUENCY_ID } from '../constants';
import type { RadioFrequency } from '../types/radioFrequency';

export function getRadioFrequencyId(
  item: Pick<RadioFrequency, 'frequency' | 'station'>,
): string {
  return `${item.frequency}|${item.station}`;
}

export function orderRadioFrequenciesWithPrimary(
  frequencies: RadioFrequency[],
  primaryId: string,
): RadioFrequency[] {
  const resolvedPrimaryId =
    frequencies.some((f) => getRadioFrequencyId(f) === primaryId)
      ? primaryId
      : DEFAULT_PRIMARY_RADIO_FREQUENCY_ID;

  const withPrimaryFlag = frequencies.map((item) => ({
    ...item,
    isPrimary: getRadioFrequencyId(item) === resolvedPrimaryId,
  }));

  const primary = withPrimaryFlag.find((item) => item.isPrimary);
  const rest = withPrimaryFlag.filter((item) => !item.isPrimary);

  return primary ? [primary, ...rest] : withPrimaryFlag;
}
