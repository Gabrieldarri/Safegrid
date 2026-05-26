import { Pressable, Text, View, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { colors } from '@/themes/colors';
import { text } from '@/themes/text';
type ConnectionMode = 'online' | 'offline' | 'checking';

function connectionModeLabel(mode: ConnectionMode) {
  if (mode === 'online') {
    return 'Online';
  }

  if (mode === 'offline') {
    return 'Offline';
  }

  return 'Checking connection...';
}

const OnlineStatus = () => {
  return (
    <View style={styles.statusContainer}>
      <MaterialIcons name="wifi" size={20} color={colors.emerald.foreground} />
      <Text style={styles.statusText}>Online</Text>
    </View>
  );
};

export default function HeaderRight() {
  return (
    <View style={styles.container}>
      <OnlineStatus />
      <Pressable style={styles.profileButton}>
        <MaterialIcons name="person" size={18} color={colors.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.emerald.background,

    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusText: {
    color: colors.emerald.foreground,
    fontFamily: text.family.medium,
    fontSize: text.size.sm,
  },
  profileButton: {
    height: 34,
    width: 34,
    borderRadius: 999,
    backgroundColor: colors.foreground,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
