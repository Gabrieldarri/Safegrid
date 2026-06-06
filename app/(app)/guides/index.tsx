import { ScrollView, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { router } from 'expo-router';
import AppText from '@/components/AppText';
import SearchBar from '@/components/SearchBar';
import { space } from '@/themes/space';
import { guides } from '@/features/guides/services/guidesData';
import GuideItem from '@/features/guides/components/GuideItem';
import BookmarkedCard from '@/features/guides/components/BookmarkedCard';
import CategoryFilter from '@/features/guides/components/CategoryFilter';
import { useBookmarks } from '@/features/guides/hooks/useBookmarks';
import type { GuideCategory } from '@/features/guides/types';

export default function GuidesScreen() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<GuideCategory | null>(null);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const bookmarkedGuides = guides.filter((g) => isBookmarked(g.id));

  const filteredGuides = guides.filter((g) => {
    const matchesCategory =
      !selectedCategory || g.category === selectedCategory;
    const matchesQuery =
      !query ||
      g.title.toLowerCase().includes(query.toLowerCase()) ||
      g.description.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  function openGuide(id: string) {
    router.push({ pathname: '/guides/guide-view', params: { id } });
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.searchRow}>
          <SearchBar
            value={query}
            onChangeText={setQuery}
            placeholder="Søg i guides..."
          />
        </View>

        <CategoryFilter
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        {!query && bookmarkedGuides.length > 0 && (
          <View style={styles.section}>
            <AppText variant="title2">Bogmærker</AppText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.bookmarksRow}
            >
              {bookmarkedGuides.map((guide) => (
                <BookmarkedCard
                  key={guide.id}
                  guide={guide}
                  onPress={() => openGuide(guide.id)}
                />
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.section}>
          <AppText variant="title2">
            {selectedCategory ? 'Guides' : 'Alle guides'}
          </AppText>
          <View style={styles.list}>
            {filteredGuides.map((guide) => (
              <GuideItem
                key={guide.id}
                guide={guide}
                isBookmarked={isBookmarked(guide.id)}
                onToggleBookmark={() => toggleBookmark(guide.id)}
                onPress={() => openGuide(guide.id)}
              />
            ))}
            {filteredGuides.length === 0 && (
              <AppText variant="callout">
                Ingen guides matcher din søgning.
              </AppText>
            )}
          </View>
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
    paddingVertical: space.lg,
    gap: space.lg,
  },
  searchRow: {
    paddingHorizontal: space.lg,
  },
  section: {
    paddingHorizontal: space.lg,
    gap: space.md,
  },
  bookmarksRow: {
    gap: space.md,
  },
  list: {
    gap: space.md,
  },
});
