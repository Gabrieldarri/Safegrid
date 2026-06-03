import { ActivityIndicator, Alert, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { router } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { useContacts } from '@/features/community/hooks/useContacts';
import { useAgreements } from '@/features/community/hooks/useAgreements';
import { useDeleteContact } from '@/features/community/hooks/useDeleteContact';
import { useDeleteAgreement } from '@/features/community/hooks/useDeleteAgreement';
import ContactCard from '@/features/community/components/ContactCard';
import AgreementItem from '@/features/community/components/AgreementItem';

const MAX_VISIBLE_CONTACTS = 5;

export default function CommunityScreen() {
  const { contacts, lastUpdated, isLoading: contactsLoading } = useContacts();
  const { agreements, isLoading: agreementsLoading } = useAgreements();
  const deleteContact = useDeleteContact({ onError: (e) => Alert.alert('Fejl', e.message) });
  const deleteAgreement = useDeleteAgreement({ onError: (e) => Alert.alert('Fejl', e.message) });
  const [showAllContacts, setShowAllContacts] = useState(false);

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
            <AppText variant="heading">Kontaktpersoner</AppText>
            <Pressable onPress={() => router.push('/community/contact-add')} style={styles.addButton}>
              <MaterialIcons name="add" size={16} color={colors.emerald.foreground} />
              <AppText variant="secondary" style={styles.addButtonText}>
                Tilføj person
              </AppText>
            </Pressable>
          </View>

          <View style={styles.list}>
            {visibleContacts.map((contact) => (
              <ContactCard
                key={contact.id}
                contact={contact}
                onDelete={() => deleteContact.mutate(contact.id)}
              />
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
            <Pressable onPress={() => router.push('/community/agreement-add')} style={styles.addButton}>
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
                onPress={() =>
                  router.push({
                    pathname: '/community/agreement-view',
                    params: { title: agreement.title, content: agreement.content },
                  })
                }
                onDelete={() => deleteAgreement.mutate(agreement.id)}
              />
            ))}
          </View>
        </View>

        {lastUpdated ? (
          <View style={styles.footer}>
            <AppText variant="secondary">Sidst opdateret: {lastUpdated}</AppText>
          </View>
        ) : null}
      </ScrollView>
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
