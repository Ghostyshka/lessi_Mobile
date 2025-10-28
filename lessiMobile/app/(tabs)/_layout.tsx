import React from 'react';
import { Tabs, useRouter } from 'expo-router';
import { palette } from '@/src/theme/palette';
import { Newspaper, BookOpen, Zap, CircleUserRound } from 'lucide-react-native';
import { Platform } from 'react-native';
import TabsHeader from '@/components/TabsHeader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const unstable_settings = {
  initialRouteName: 'news',
};

export default function TabsLayout() {
  const router = useRouter();

  const renderHeader = (title: string, showSearch = true) => (
    <TabsHeader
      title={title}
      onPressSearch={() => router.push('/search' as any)}
      showSearchButton={showSearch}
    />
  );

  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        header: () => null,
        tabBarShowLabel: true,
        tabBarActiveTintColor: palette.primaryAccent,
        tabBarInactiveTintColor: palette.textSecondary,
        tabBarStyle: {
          backgroundColor: palette.tabsBackground,
          borderTopColor: 'transparent',
          elevation: 0,
          shadowOpacity: 0,
          height: Platform.select({
            ios: 84,
            android: 64 + insets.bottom,
            default: 64,
          }),
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="news"
        options={{
          title: 'News',
          tabBarIcon: ({ color }) => <Newspaper size={24} color={color} />,
          header: () => renderHeader('News'),
        }}
      />
      <Tabs.Screen
        name="scores"
        options={{
          title: 'Scores',
          tabBarIcon: ({ color }) => <BookOpen size={24} color={color} />,
          header: () => renderHeader('Games'),
        }}
      />
      <Tabs.Screen
        name="picks"
        options={{
          title: 'Picks',
          tabBarIcon: ({ color }) => <Zap size={24} color={color} />,
          header: () => renderHeader('Picks'),
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: 'Account',
          tabBarIcon: ({ color }) => (
            <CircleUserRound size={24} color={color} />
          ),
          header: () => renderHeader('Account', false),
        }}
      />
    </Tabs>
  );
}
