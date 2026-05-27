import { ActivityIndicator, FlatList, Pressable, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { useContacts } from '@/features/community/hooks/useContacts';
import ContactCard from '@/features/community/components/ContactCard';
import AddContactModal from '@/features/community/components/AddContactModal';

export default function CommunityScreen() {
  const { contacts, addContact, lastUpdated, isLoading } = useContacts();
  const [modalVisible, setModalVisible] = useState(false);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={colors.emerald.foreground} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ContactCard contact={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListHeaderComponent={
          <View style={styles.sectionHeader}>
            <AppText variant="heading">Kontakt personer</AppText>
            <Pressable onPress={() => setModalVisible(true)} style={styles.addButton}>
              <MaterialIcons name="add" size={16} color={colors.emerald.foreground} />
              <AppText variant="secondary" style={{ color: colors.emerald.foreground }}>
                Tilføj person
              </AppText>
            </Pressable>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <AppText variant="secondary">Sidst opdateret: {lastUpdated}</AppText>
          </View>
        }
      />
      <AddContactModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onAdd={addContact}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: space.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.md,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    backgroundColor: colors.emerald.background,
    borderWidth: 1,
    borderColor: colors.emerald.foreground,
    borderRadius: radius.full,
    paddingHorizontal: space.md,
    paddingVertical: space.xs,
  },
  separator: {
    height: space.sm,
  },
  footer: {
    alignItems: 'center',
    marginTop: space.xl,
  },
});
