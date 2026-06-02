import { Linking, Pressable, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Card from '@/components/Card';
import AppText from '@/components/AppText';
import Badge from '@/components/Badge';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type { Contact, RoleColor } from '../types';

const ROLE_COLORS: RoleColor[] = ['emerald', 'teal', 'sky', 'orange', 'purple'];

const COLOR_MAP: Record<RoleColor, { foreground: string; background: string }> = {
  emerald: colors.emerald,
  teal: colors.teal,
  sky: colors.sky,
  orange: colors.orange,
  purple: colors.purple,
};

function getRoleColor(role: string): RoleColor {
  let hash = 0;
  for (let i = 0; i < role.length; i++) {
    hash = (hash * 31 + role.charCodeAt(i)) & 0xffffffff;
  }
  return ROLE_COLORS[Math.abs(hash) % ROLE_COLORS.length];
}

type Props = {
  contact: Contact;
};

export default function ContactCard({ contact }: Props) {
  const roleColor = COLOR_MAP[getRoleColor(contact.role ?? '')];

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <AppText variant="title">{contact.name}</AppText>
        {contact.role ? (
          <Badge
            label={contact.role}
            backgroundColor={roleColor.background}
            textColor={roleColor.foreground}
          />
        ) : null}
      </View>
      <View style={styles.details}>
        {contact.address ? (
          <View style={styles.row}>
            <MaterialIcons name="home" size={14} color={colors.textMuted} />
            <AppText variant="secondary">{contact.address}</AppText>
          </View>
        ) : null}
        {contact.phone ? (
          <Pressable
            onPress={() => Linking.openURL(`tel:${contact.phone}`)}
            style={styles.row}
          >
            <MaterialIcons name="phone" size={14} color={colors.textMuted} />
            <AppText variant="secondary">{contact.phone}</AppText>
          </Pressable>
        ) : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: space.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  details: {
    gap: space.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
  },
});
