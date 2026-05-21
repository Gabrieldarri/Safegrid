import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { colors } from '@/themes/colors';
import { space } from '@/themes/space';
import AppText from '@/components/AppText';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import PostItem from '@/components/PostItem';
import Card from '@/components/Card';
import IconBox from '@/components/IconBox';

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
          <View style={styles.postItems}>
            <PostItem />
          </View>
        </View>

        <View style={styles.navigation}>
          <Card>
            <Pressable
              onPress={() => router.push('/beredskab')}
              style={styles.navBox}
            >
              <IconBox
                backgroundColor={colors.emerald.background}
                iconColor={colors.emerald.foreground}
                icon={
                  <MaterialIcons
                    name="shield"
                    size={24}
                    color={colors.emerald.foreground}
                  />
                }
              />
              <View>
                <AppText variant="heading2">Lokalt Beredskab</AppText>
                <AppText variant="secondary">Checklister & status</AppText>
              </View>
            </Pressable>
          </Card>
          <Card>
            <Pressable
              onPress={() => router.push('/opslag')}
              style={styles.navBox}
            >
              <IconBox
                backgroundColor={colors.sky.background}
                iconColor={colors.sky.foreground}
                icon={<MaterialIcons name="chat-bubble-outline" size={24} />}
              />
              <View>
                <AppText variant="heading2">Lokale Opslag</AppText>
                <AppText variant="secondary">Fra dit område</AppText>
              </View>
            </Pressable>
          </Card>
          <Card>
            <Pressable
              onPress={() => router.push('/beredskab')}
              style={styles.navBox}
            >
              <IconBox
                backgroundColor={colors.purple.background}
                iconColor={colors.purple.foreground}
                icon={<MaterialIcons name="map" size={24} />}
              />
              <View>
                <AppText variant="heading2">Kort</AppText>
                <AppText variant="secondary">Offline lokalekort</AppText>
              </View>
            </Pressable>
          </Card>
          <Card>
            <Pressable
              onPress={() => router.push('/beredskab')}
              style={styles.navBox}
            >
              <IconBox
                backgroundColor={colors.orange.background}
                iconColor={colors.orange.foreground}
                icon={<MaterialIcons name="emergency" size={24} />}
              />
              <View>
                <AppText variant="heading2">Nationale Info</AppText>
                <AppText variant="secondary">Numre & frekvenser</AppText>
              </View>
            </Pressable>
          </Card>
          <Card>
            <Pressable
              onPress={() => router.push('/beredskab')}
              style={styles.navBox}
            >
              <IconBox
                backgroundColor={colors.teal.background}
                iconColor={colors.teal.foreground}
                icon={<MaterialIcons name="shield" size={24} />}
              />
              <View>
                <AppText variant="heading2">Guides & Procedurer</AppText>
                <AppText variant="secondary">
                  Brand, oversvømmelse, evakuering & mere
                </AppText>
              </View>
            </Pressable>
          </Card>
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
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: space.xl,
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
  postItems: {
    gap: space.md,
  },
  latestPostsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navigation: {
    flexWrap: 'wrap',
    gap: space.lg,
    flexDirection: 'row',
  },
  navBox: {
    flex: 1,
    minHeight: 100,
    minWidth: '42%',
    gap: space.md,
  },
  footer: {
    alignItems: 'center',
    marginTop: space.lg,
  },
});
