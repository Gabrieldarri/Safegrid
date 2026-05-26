import { type ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import { text } from '@/themes/text';

/** Extra inset above the home indicator for one-handed thumb reach. */
const THUMB_ZONE_INSET = space.xxl;

type AuthFormLayoutProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action: ReactNode;
  footer?: ReactNode;
};

export function AuthFormLayout({
  title,
  subtitle,
  children,
  action,
  footer,
}: AuthFormLayoutProps) {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={insets.top}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>

          <View style={styles.form}>{children}</View>
        </ScrollView>

        <View
          style={[
            styles.bottomBar,
            { paddingBottom: insets.bottom + THUMB_ZONE_INSET },
          ]}
        >
          {footer ? <View style={styles.footer}>{footer}</View> : null}
          <View style={styles.action}>{action}</View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: space.xl,
    paddingTop: space.xxl,
    paddingBottom: space.lg,
  },
  bottomBar: {
    paddingHorizontal: space.xl,
    paddingTop: space.lg,
    gap: space.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
  action: {
    width: '100%',
  },
  header: {
    marginBottom: space.xxl,
  },
  title: {
    fontFamily: text.family.semiBold,
    fontSize: text.size.xl,
    lineHeight: text.lineHeight.xl,
    color: colors.text,
    marginBottom: space.sm,
  },
  subtitle: {
    fontFamily: text.family.regular,
    fontSize: text.size.md,
    lineHeight: text.lineHeight.md,
    color: colors.textMuted,
  },
  form: {
    width: '100%',
  },
  footer: {
    alignItems: 'center',
  },
});
