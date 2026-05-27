import { Linking, Pressable, StyleSheet, View } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Card from '@/components/Card';
import AppText from '@/components/AppText';
import Badge from '@/components/Badge';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import type { Contact } from '../types';

type Props = {
  contact: Contact;
};

export default function ContactCard({ contact }: Props) {
  const roleColor = colors[contact.roleColor];

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <AppText variant="title">
          {contact.firstName} {contact.lastName}
        </AppText>
        <Badge
          label={contact.role}
          backgroundColor={roleColor.background}
          textColor={roleColor.foreground}
        />
      </View>
      <View style={styles.details}>
        {contact.address ? (
          <View style={styles.row}>
            <MaterialIcons name="home" size={14} color={colors.textMuted} />
            <AppText variant="secondary">{contact.address}</AppText>
          </View>
        ) : null}
        <Pressable
          onPress={() => Linking.openURL(`tel:${contact.phone}`)}
          style={styles.row}
        >
          <MaterialIcons name="phone" size={14} color={colors.textMuted} />
          <AppText variant="secondary">{contact.phone}</AppText>
        </Pressable>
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
