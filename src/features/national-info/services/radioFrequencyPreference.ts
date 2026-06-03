import AsyncStorage from '@react-native-async-storage/async-storage';
import { PRIMARY_RADIO_FREQUENCY_STORAGE_KEY } from '../constants';

export async function getStoredPrimaryRadioFrequencyId(): Promise<string | null> {
  return AsyncStorage.getItem(PRIMARY_RADIO_FREQUENCY_STORAGE_KEY);
}

export async function setStoredPrimaryRadioFrequencyId(
  id: string,
): Promise<void> {
  await AsyncStorage.setItem(PRIMARY_RADIO_FREQUENCY_STORAGE_KEY, id);
}
