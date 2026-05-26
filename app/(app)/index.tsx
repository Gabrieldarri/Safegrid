import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import AppText from '@/components/AppText';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import PostItem from '@/components/PostItem';
import type { NavCardItem } from '@/components/NavCard';
import NavCard from '@/components/NavCard';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useSignOut } from '@/features/auth/hooks/useSignOut';
import type { ConnectionMode } from '@/features/auth/state/auth$';

const latestPosts = [
  {
    id: '1',
    content:
      'Der er rapporteret om oversvømmelse i området efter kraftig regn. Vær opmærksom på vand på vejene og følg myndighedernes anvisninger.',
    timestamp: '5 maj, 2026 - 15:45',
    userFullName: 'Mette Jensen',
    badge: 'Formand',
  },
  {
    id: '2',
    content:
      'Der er en større brand i nærheden, og myndighederne har beordret evakuering af området. Følg de officielle kanaler for opdateringer og sikkerhedsvejledninger.',
    timestamp: '5 maj, 2026 - 14:30',
    userFullName: 'Lars Pedersen',
    badge: 'IT Ansvarlig',
  },
  {
    id: '3',
    content:
      'Der er en strømafbrydelse i området på grund af en fejl i elnettet. El-selskabet arbejder på at løse problemet, og der forventes genoprettelse inden for de næste par timer.',
    timestamp: '5 maj, 2026 - 13:15',
    userFullName: 'Sofie Andersen',
    badge: 'Vand Mand!',
  },
];

const navigationItems: NavCardItem[] = [
  {
    title: 'Lokalt Beredskab',
    subtitle: 'Checklister & status',
    route: '/beredskab',
    icon: 'shield',
    backgroundColor: colors.emerald.background,
    foregroundColor: colors.emerald.foreground,
  },
  {
    title: 'Lokale Opslag',
    subtitle: 'Fra dit område',
    route: '/opslag',
    icon: 'chat-bubble-outline',
    backgroundColor: colors.sky.background,
    foregroundColor: colors.sky.foreground,
  },
  {
    title: 'Kort',
    subtitle: 'Offline lokalekort',
    route: '/kort',
    icon: 'map',
    backgroundColor: colors.purple.background,
    foregroundColor: colors.purple.foreground,
  },
  {
    title: 'Nationale Info',
    subtitle: 'Numre & frekvenser',
    route: '/national-info',
    icon: 'emergency',
    backgroundColor: colors.orange.background,
    foregroundColor: colors.orange.foreground,
  },
  {
    title: 'Guides & Procedurer',
    subtitle: 'Brand, oversvømmelse, evakuering & mere',
    route: '/guides',
    icon: 'shield',
    backgroundColor: colors.teal.background,
    foregroundColor: colors.teal.foreground,
  },
];

function connectionModeLabel(mode: ConnectionMode) {
  if (mode === 'online') {
    return 'Online';
  }

  if (mode === 'offline') {
    return 'Offline';
  }

  return 'Checking connection...';
}

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.areaName}>
          <MaterialIcons name="home" size={24} color={colors.sky.foreground} />
          <View>
            <AppText variant="title">Lokalområdets navn</AppText>
            <AppText variant="secondary">Lokalområdets addresse</AppText>
          </View>
        </View>

        <View style={styles.latestPosts}>
          <View style={styles.latestPostsHeader}>
            <AppText variant="heading">Seneste opslag</AppText>
            <Pressable
              onPress={() => router.push('/opslag')}
              style={{ flexDirection: 'row' }}
            >
              <AppText variant="secondary">Se alle</AppText>
              <MaterialIcons
                name="chevron-right"
                size={16}
                color={colors.textMuted}
              />
            </Pressable>
          </View>
          <FlatList
            data={latestPosts}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.postStackItem}>
                <PostItem
                  badge={item.badge}
                  timestamp={item.timestamp}
                  content={item.content}
                  userFullName={item.userFullName}
                  compact
                />
              </View>
            )}
            scrollEnabled={latestPosts.length > 1}
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            contentContainerStyle={styles.postList}
            style={styles.postStack}
          />
        </View>

        <View style={styles.navigation}>
          <FlatList
            data={navigationItems}
            renderItem={({ item }) => <NavCard item={item} />}
            keyExtractor={(item) => item.route}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={styles.navigationRow}
            contentContainerStyle={styles.navigationList}
          />
        </View>
        <View style={styles.footer}>
          <AppText variant="body" style={{ color: colors.textMuted }}>
            Senest opdateret:
          </AppText>
          <AppText variant="body" style={{ color: colors.textMuted }}>
            5 maj, 2026 - 16:30
          </AppText>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: space.lg,
    gap: space.xl,
  },
  title: {
    marginBottom: space.sm,
  },
  subtitle: {
    marginBottom: space.xl,
  },
  areaName: {
    width: '100%',
    backgroundColor: colors.sky.background,
    paddingVertical: space.md,
    paddingHorizontal: space.lg,
    borderRadius: space.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },

  latestPosts: {
    gap: space.lg,
  },
  postStack: {
    width: '100%',
    minHeight: 180,
  },
  postList: {
    gap: space.xs,
  },
  postStackItem: {
    width: 300,
    marginRight: space.md,
  },
  latestPostsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navigation: {
    width: '100%',
  },
  navigationList: {
    gap: space.lg,
  },
  navigationRow: {
    gap: space.lg,
  },
  footer: {
    alignItems: 'center',
    marginTop: space.lg,
  },
});
