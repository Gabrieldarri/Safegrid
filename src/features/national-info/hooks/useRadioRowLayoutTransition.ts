import { useReducedMotion } from 'react-native-reanimated';
import { radioRowLayoutTransition } from '../constants';

export function useRadioRowLayoutTransition() {
  const reduceMotion = useReducedMotion();
  return reduceMotion ? undefined : radioRowLayoutTransition;
}
