import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { palette } from '@/src/theme/palette';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { User, Settings, HelpCircle } from 'lucide-react-native';

export default function AccountScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Account</Text>
          <Text style={styles.subtitle}>
            Manage your account and preferences
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>

          <Pressable style={styles.menuItem}>
            <User size={20} color={palette.textSecondary} />
            <Text style={styles.menuText}>Profile Settings</Text>
          </Pressable>

          <Pressable style={styles.menuItem}>
            <Settings size={20} color={palette.textSecondary} />
            <Text style={styles.menuText}>App Settings</Text>
          </Pressable>

          <Pressable style={styles.menuItem}>
            <HelpCircle size={20} color={palette.textSecondary} />
            <Text style={styles.menuText}>Help & Support</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Development</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.primaryBackground,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    paddingVertical: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: palette.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: palette.textSecondary,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: palette.textPrimary,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: palette.cardBackground,
    borderRadius: 8,
    marginBottom: 8,
    gap: 12,
  },
  menuText: {
    fontSize: 16,
    color: palette.textPrimary,
    flex: 1,
  },
});
