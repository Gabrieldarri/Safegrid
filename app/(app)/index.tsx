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
import PostItem from '@/features/posts/components/PostItem';
import type { NavCardItem } from '@/components/NavCard';
import NavCard from '@/components/NavCard';
import { usePosts } from '@/features/posts/hooks/usePosts';
import PostsLoadingStateCard from '@/features/posts/components/PostsLoadingStateCard';
import PostsEmptyStateCard from '@/features/posts/components/PostsEmptyStateCard';

const navigationItems: NavCardItem[] = [
  {
    title: 'Lokalt Beredskab',
    subtitle: 'Checklister & status',
    route: '/community',
    icon: 'shield',
    backgroundColor: colors.emerald.background,
    foregroundColor: colors.emerald.foreground,
  },
  {
    title: 'Lokale Opslag',
    subtitle: 'Fra dit område',
    route: '/posts',
    icon: 'chat-bubble-outline',
    backgroundColor: colors.sky.background,
    foregroundColor: colors.sky.foreground,
  },
  {
    title: 'Kort',
    subtitle: 'Offline lokalekort',
    route: '/map',
    icon: 'map',
    backgroundColor: colors.purple.background,
    foregroundColor: colors.purple.foreground,
  },
  {
    title: 'Nationale info',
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

export default function HomeScreen() {
  const { posts: latestPosts, isLoading } = usePosts({ amount: 4 });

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
              onPress={() => router.push('/posts')}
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

          {isLoading ? (
            <PostsLoadingStateCard style={styles.stateCard} />
          ) : latestPosts.length === 0 ? (
            <PostsEmptyStateCard style={styles.stateCard} />
          ) : (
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
                    style={styles.postStackCard}
                    onPress={() =>
                      router.push({
                        pathname: '/post-single',
                        params: { id: item.id },
                      })
                    }
                  />
                </View>
              )}
              scrollEnabled={latestPosts.length > 1}
              snapToAlignment="start"
              snapToInterval={300 + space.md}
              disableIntervalMomentum
              horizontal
              showsHorizontalScrollIndicator={false}
              decelerationRate="fast"
              contentContainerStyle={styles.postList}
              style={styles.postStack}
            />
          )}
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
    minHeight: 140,
  },
  postList: {
    gap: space.xs,
  },
  postStackItem: {
    width: 300,
    marginRight: space.md,
    alignItems: 'stretch',
  },
  postStackCard: {
    height: '100%',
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
  stateCard: {
    gap: space.xs,
    alignItems: 'center',
  },
});
