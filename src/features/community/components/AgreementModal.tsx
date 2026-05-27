import { ScrollView, StyleSheet } from 'react-native';
import AppText from '@/components/AppText';
import BottomSheet from './BottomSheet';
import { space } from '@/themes/space';
import type { Agreement } from '../types';

type Props = {
  agreement: Agreement | null;
  onClose: () => void;
};

export default function AgreementModal({ agreement, onClose }: Props) {
  return (
    <BottomSheet
      visible={agreement !== null}
      onClose={onClose}
      title={agreement?.title ?? ''}
      maxHeight="80%"
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <AppText variant="secondary" style={styles.description}>
          {agreement?.description}
        </AppText>
        <AppText variant="body">{agreement?.body}</AppText>
      </ScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  description: {
    marginBottom: space.md,
  },
});
