import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Linking,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';

import FormInput from '@/components/FormInput';
import SocialButton from '@/components/SocialButton';
import Divider from '@/components/Divider';
import AuthTabButton from '@/components/AuthTabButton';
import PrimaryButton from '@/components/PrimaryButton';
import { palette } from '@/src/theme/palette';

import GoogleIcon from '@/assets/images/google.png';
import AppleIcon from '@/assets/images/apple.png';
import AppHeader from '@/components/AppHeader';

type Errors = {
  displayName?: string;
  email?: string;
  password?: string;
};

export default function LoginScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Errors>({});

  const handleSubmit = () => {
    const newErrors: Errors = {};
    if (activeTab === 'signup' && !displayName.trim())
      newErrors.displayName = 'Display name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    if (!password.trim()) newErrors.password = 'Password is required';
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      if (activeTab === 'signin') {
        router.replace('/(tabs)/home');
      }
    }
  };

  const handleTabChange = (tab: 'signin' | 'signup') => {
    setActiveTab(tab);
    setErrors({});
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.container}>
        <View style={styles.statusBar} />

        <AppHeader />

        <View style={styles.tabsContainer}>
          <AuthTabButton
            label="Sign in"
            isActive={activeTab === 'signin'}
            onPress={() => handleTabChange('signin')}
          />
          <AuthTabButton
            label="Sign up"
            isActive={activeTab === 'signup'}
            onPress={() => handleTabChange('signup')}
          />
        </View>

        <Animated.View
          key={activeTab}
          entering={FadeInRight.duration(250)}
          exiting={FadeOutLeft.duration(250)}
          style={styles.formContainer}
        >
          {activeTab === 'signup' && (
            <FormInput
              label="Display name"
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="Set display name"
              error={errors.displayName}
            />
          )}

          <FormInput
            label="Email address"
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email address"
            error={errors.email}
          />

          <FormInput
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter password"
            error={errors.password}
            secure
          />

          <PrimaryButton
            label={activeTab === 'signup' ? 'Create an account' : 'Sign in'}
            onPress={handleSubmit}
          />

          {activeTab === 'signin' && (
            <View style={styles.forgotContainer}>
              <Text style={styles.forgotText}>
                Forgot your{' '}
                <Text
                  style={styles.linkText}
                  onPress={() =>
                    router.push('/screens/Auth/ForgotScreen?type=displayName')
                  }
                >
                  display name
                </Text>{' '}
                or{' '}
                <Text
                  style={styles.linkText}
                  onPress={() =>
                    router.push('/screens/Auth/ForgotScreen?type=password')
                  }
                >
                  password
                </Text>
                ?
              </Text>
            </View>
          )}

          <Divider />
          <SocialButton
            label="Continue with Apple"
            icon={AppleIcon}
            onPress={() => {}}
          />
          <SocialButton
            label="Continue with Google"
            icon={GoogleIcon}
            onPress={() => {}}
          />
        </Animated.View>

        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            By continuing, you agree to the{' '}
            <Text
              style={styles.footerLinkText}
              onPress={() => Linking.openURL('https://example.com/terms')}
            >
              Terms of Service
            </Text>
            {' ' + '\n'}
            and{' '}
            <Text
              style={styles.footerLinkText}
              onPress={() => Linking.openURL('https://example.com/privacy')}
            >
              Privacy Policy
            </Text>
          </Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: palette.primaryBackground },
  statusBar: { height: 20 },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sideContainer: { width: 40, justifyContent: 'center', alignItems: 'center' },
  logoContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  backButton: { padding: 8 },
  logo: { width: 40, height: 40, resizeMode: 'contain' },
  logoText: {
    color: palette.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    fontFamily: 'fantasy',
  },
  tabsContainer: { flexDirection: 'row', justifyContent: 'center', gap: 12 },
  formContainer: { marginHorizontal: 35, marginTop: 10 },
  forgotContainer: { alignItems: 'flex-start', marginTop: 20 },
  forgotText: { color: palette.textMuted, fontSize: 14 },
  linkText: { color: palette.textLink },
  footerContainer: {
    paddingHorizontal: 35,
    paddingBottom: 20,
    alignItems: 'center',
    marginTop: 'auto',
  },
  footerText: {
    color: palette.textMuted,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 16,
  },
  footerLinkText: { color: palette.secondaryAccent },
});
