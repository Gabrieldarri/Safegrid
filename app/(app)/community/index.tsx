import {
  ActivityIndicator,
  Alert,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { router } from 'expo-router';
import AppText from '@/components/AppText';
import { colors } from '@/themes/colors';
import { radius } from '@/themes/radius';
import { space } from '@/themes/space';
import { useContacts } from '@/features/community/hooks/useContacts';
import { useAgreements } from '@/features/community/hooks/useAgreements';
import { useDeleteContact } from '@/features/community/hooks/useDeleteContact';
import { useDeleteAgreement } from '@/features/community/hooks/useDeleteAgreement';
import SwipeableContactCard from '@/features/community/components/SwipeableContactCard';
import SwipeableAgreementItem from '@/features/community/components/SwipeableAgreementItem';
import { Button } from '@/components/Button';
import LastUpdatedFooter from '@/components/LastUpdatedFooter';
import {
  COMMUNITY_QUERY_ROOTS,
  useRefreshAppData,
} from '@/hooks/useRefreshAppData';

const MAX_VISIBLE_CONTACTS = 5;

export default function CommunityScreen() {
  const { contacts, isLoading: contactsLoading } = useContacts();
  const { agreements, isLoading: agreementsLoading } = useAgreements();
  const deleteContact = useDeleteContact({
    onError: (e) => Alert.alert('Fejl', e.message),
  });
  const deleteAgreement = useDeleteAgreement({
    onError: (e) => Alert.alert('Fejl', e.message),
  });
  const [showAllContacts, setShowAllContacts] = useState(false);
  const [openContactId, setOpenContactId] = useState<string | null>(null);
  const [openAgreementId, setOpenAgreementId] = useState<string | null>(null);
  const { isRefreshing, refresh } = useRefreshAppData(COMMUNITY_QUERY_ROOTS);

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
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={colors.textMuted}
          />
        }
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <AppText variant="title2">Kontaktpersoner</AppText>
            <Button
              variant="text"
              title="Tilføj person"
              icon="add"
              onPress={() => router.push('/community/contact-add')}
            />
          </View>

          <View style={styles.list}>
            {visibleContacts.map((contact) => (
              <SwipeableContactCard
                key={contact.id}
                contact={contact}
                onEdit={() =>
                  router.push({
                    pathname: '/community/contact-edit',
                    params: {
                      id: contact.id,
                      name: contact.name,
                      role: contact.role ?? '',
                      phone: contact.phone ?? '',
                      address: contact.address ?? '',
                    },
                  })
                }
                onDelete={() => deleteContact.mutate(contact.id)}
                isOpen={openContactId === contact.id}
                onRequestOpen={setOpenContactId}
                onRequestClose={() => setOpenContactId(null)}
              />
            ))}
          </View>

          {contacts.length > MAX_VISIBLE_CONTACTS && (
            <View style={styles.showMoreButton}>
              <Button
                variant="text"
                title={showAllContacts ? 'Vis færre' : `Vis ${hiddenCount} flere`}
                icon={showAllContacts ? 'expand-less' : 'expand-more'}
                onPress={() => setShowAllContacts(!showAllContacts)}
              />
            </View>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <AppText variant="title2">Aftaler</AppText>
            <Button
              variant="text"
              title="Tilføj aftale"
              icon="add"
              onPress={() => router.push('/community/agreement-add')}
            />
          </View>
          <View style={styles.list}>
            {agreements.map((agreement) => (
              <SwipeableAgreementItem
                key={agreement.id}
                agreement={agreement}
                onPress={() =>
                  router.push({
                    pathname: '/community/agreement-view',
                    params: {
                      title: agreement.title,
                      content: agreement.content,
                    },
                  })
                }
                onEdit={() =>
                  router.push({
                    pathname: '/community/agreement-edit',
                    params: {
                      id: agreement.id,
                      title: agreement.title,
                      content: agreement.content,
                    },
                  })
                }
                onDelete={() => deleteAgreement.mutate(agreement.id)}
                isOpen={openAgreementId === agreement.id}
                onRequestOpen={setOpenAgreementId}
                onRequestClose={() => setOpenAgreementId(null)}
              />
            ))}
          </View>
        </View>

        <LastUpdatedFooter style={styles.footer} />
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
    gap: space.md,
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
    alignItems: 'center',
  },
  footer: {
    alignItems: 'center',
  },
});
