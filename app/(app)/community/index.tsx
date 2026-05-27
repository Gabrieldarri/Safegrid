import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { useContacts } from '@/features/community/hooks/useContacts';
import { useAgreements } from '@/features/community/hooks/useAgreements';
import ContactCard from '@/features/community/components/ContactCard';
import AddContactModal from '@/features/community/components/AddContactModal';
import AgreementItem from '@/features/community/components/AgreementItem';
import AgreementModal from '@/features/community/components/AgreementModal';
import AddAgreementModal from '@/features/community/components/AddAgreementModal';
import type { Agreement } from '@/features/community/types';

const MAX_VISIBLE_CONTACTS = 5;

export default function CommunityScreen() {
  const { contacts, addContact, lastUpdated, isLoading: contactsLoading } = useContacts();
  const { agreements, addAgreement, isLoading: agreementsLoading } = useAgreements();

  const [addContactVisible, setAddContactVisible] = useState(false);
  const [addAgreementVisible, setAddAgreementVisible] = useState(false);
  const [showAllContacts, setShowAllContacts] = useState(false);
  const [selectedAgreement, setSelectedAgreement] = useState<Agreement | null>(null);

  const visibleContacts = showAllContacts
    ? contacts
    : contacts.slice(0, MAX_VISIBLE_CONTACTS);
  const hiddenCount = contacts.length - MAX_VISIBLE_CONTACTS;

  if (contactsLoading || agreementsLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color={colors.emerald.foreground} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <AppText variant="heading">Kontakt personer</AppText>
            <Pressable onPress={() => setAddContactVisible(true)} style={styles.addButton}>
              <MaterialIcons name="add" size={16} color={colors.emerald.foreground} />
              <AppText variant="secondary" style={styles.addButtonText}>
                Tilføj person
              </AppText>
            </Pressable>
          </View>

          <View style={styles.list}>
            {visibleContacts.map((contact) => (
              <ContactCard key={contact.id} contact={contact} />
            ))}
          </View>

          {contacts.length > MAX_VISIBLE_CONTACTS && (
            <Pressable
              onPress={() => setShowAllContacts(!showAllContacts)}
              style={styles.showMoreButton}
            >
              <AppText variant="secondary" style={styles.showMoreText}>
                {showAllContacts ? 'Vis færre' : `Vis ${hiddenCount} flere`}
              </AppText>
              <MaterialIcons
                name={showAllContacts ? 'expand-less' : 'expand-more'}
                size={16}
                color={colors.emerald.foreground}
              />
            </Pressable>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <AppText variant="heading">Aftaler</AppText>
            <Pressable onPress={() => setAddAgreementVisible(true)} style={styles.addButton}>
              <MaterialIcons name="add" size={16} color={colors.emerald.foreground} />
              <AppText variant="secondary" style={styles.addButtonText}>
                Tilføj aftale
              </AppText>
            </Pressable>
          </View>
          <View style={styles.list}>
            {agreements.map((agreement) => (
              <AgreementItem
                key={agreement.id}
                agreement={agreement}
                onPress={() => setSelectedAgreement(agreement)}
              />
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <AppText variant="secondary">Sidst opdateret: {lastUpdated}</AppText>
        </View>
      </ScrollView>

      <AddContactModal
        visible={addContactVisible}
        onClose={() => setAddContactVisible(false)}
        onAdd={addContact}
      />
      <AddAgreementModal
        visible={addAgreementVisible}
        onClose={() => setAddAgreementVisible(false)}
        onAdd={addAgreement}
      />
      <AgreementModal
        agreement={selectedAgreement}
        onClose={() => setSelectedAgreement(null)}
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
  scrollContent: {
    padding: space.lg,
    gap: space.xl,
  },
  section: {
    gap: space.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  list: {
    gap: space.sm,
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
  addButtonText: {
    color: colors.emerald.foreground,
  },
  showMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xxs,
    paddingVertical: space.xs,
  },
  showMoreText: {
    color: colors.emerald.foreground,
  },
  footer: {
    alignItems: 'center',
  },
});
