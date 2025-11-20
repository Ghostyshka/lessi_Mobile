import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import AuthFormCard from '@/components/Auth/AuthFormCard';
import WelcomeSection from '@/components/Auth/WelcomeSection';
import SocialIcons from '@/components/Auth/SocialIcons';
import RoleSwitcher from '@/components/Auth/RoleSwitcher';
import LanguageSwitcher from '@/components/Auth/LanguageSwitcher';

type Role = 'doctor' | 'client';
type Lang = 'en' | 'ua';

const translations = {
  en: {
    signIn: 'Sign In',
    signUp: 'Sign Up',
    name: 'Name',
    email: 'Email',
    password: 'Password',
    orContinueWith: 'or continue with social',
    forgot: 'Forgot password?',
    loginButton: 'LOG IN',
    registerButton: 'REGISTER',
    welcomeBack: 'Welcome,\nfriend!',
    welcomeRegister: 'Hello,\nfriend!',
    welcomeSubtitle: 'Register to use all site features',
    welcomeSubtitleLogin: 'Enter to use all site features',
    registerCTA: 'REGISTER',
    loginCTA: 'LOG IN',
    doctor: 'Doctor',
    client: 'Client',
  },
  ua: {
    signIn: 'Увійти',
    signUp: 'Зареєструватись',
    name: 'Імʼя',
    email: 'Електронна пошта',
    password: 'Пароль',
    orContinueWith: 'або увійди за допомогою email',
    forgot: 'Забули пароль?',
    loginButton: 'УВІЙТИ',
    registerButton: 'ЗАРЕЄСТРУВАТИСЬ',
    welcomeBack: 'Привіт,\nдруже!',
    welcomeRegister: 'Привіт,\nдруже!',
    welcomeSubtitle: 'Зареєструйся, щоб користуватись усіма функціями сайту',
    welcomeSubtitleLogin: 'Увійди, щоб користуватись усіма функціями',
    registerCTA: 'ЗАРЕЄСТРУВАТИСЬ',
    loginCTA: 'УВІЙТИ',
    doctor: 'Лікар',
    client: 'Клієнт',
  },
};

type Step = 'choose' | 'login' | 'register';

export default function LoginScreen() {
  const router = useRouter();
  const [step, setStep] = useState<Step>('choose');
  const [lang, setLang] = useState<Lang>('ua');
  const [role, setRole] = useState<Role | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const rotation = useSharedValue(0);
  const t = translations[lang];

  const goToLogin = () => {
    setStep('login');
  };

  const goToRegister = () => {
    setStep('register');
  };

  const selectRoleAndProceed = (selectedRole: Role) => {
    setRole(selectedRole);
  };

  const goBack = () => {
    setStep('choose');
    setRole(null);
  };

  const renderChoiceScreen = () => (
    <View style={styles.choiceContainer}>
      <LanguageSwitcher
        lang={lang}
        onToggle={() => setLang(lang === 'en' ? 'ua' : 'en')}
      />
      <Text style={styles.choiceTitle}>
        {lang === 'ua' ? 'Ласкаво просимо!' : 'Welcome!'}
      </Text>
      <Text style={styles.choiceSubtitle}>
        {lang === 'ua' ? 'Оберіть дію' : 'Choose an action'}
      </Text>
      
      <TouchableOpacity style={styles.choiceButton} onPress={goToLogin}>
        <Text style={styles.choiceButtonText}>{t.signIn}</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.choiceButton, styles.choiceButtonSecondary]} onPress={goToRegister}>
        <Text style={[styles.choiceButtonText, styles.choiceButtonTextSecondary]}>{t.signUp}</Text>
      </TouchableOpacity>
    </View>
  );

  const renderRoleChoice = () => (
    <View style={styles.choiceContainer}>
      <LanguageSwitcher
        lang={lang}
        onToggle={() => setLang(lang === 'en' ? 'ua' : 'en')}
      />
      <TouchableOpacity style={styles.backButton} onPress={goBack}>
        <Text style={styles.backButtonText}>← {lang === 'ua' ? 'Назад' : 'Back'}</Text>
      </TouchableOpacity>
      
      <Text style={styles.choiceTitle}>
        {lang === 'ua' ? 'Зареєструватись як' : 'Register as'}
      </Text>
      
      <TouchableOpacity 
        style={styles.roleChoiceButton} 
        onPress={() => selectRoleAndProceed('doctor')}
      >
        <Text style={styles.roleChoiceButtonText}>{t.doctor}</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.roleChoiceButton} 
        onPress={() => selectRoleAndProceed('client')}
      >
        <Text style={styles.roleChoiceButtonText}>{t.client}</Text>
      </TouchableOpacity>
    </View>
  );

  const handleSubmit = () => {
    router.replace('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.cardContainer}>
            {/* Front - Sign In */}
            <Animated.View style={[styles.cardWrapper, styles.cardFront, frontAnimatedStyle]}>
              <AuthFormCard
                title={t.signIn}
                email={email}
                password={password}
                onEmailChange={setEmail}
                onPasswordChange={setPassword}
                onSubmit={handleSubmit}
                showForgotPassword
                buttonText={t.loginButton}
                orContinueText={t.orContinueWith}
                forgotText={t.forgot}
                emailPlaceholder={t.email}
                passwordPlaceholder={t.password}
                socialIcons={<SocialIcons />}
                languageSwitcher={
                  <LanguageSwitcher
                    lang={lang}
                    onToggle={() => setLang(lang === 'en' ? 'ua' : 'en')}
                  />
                }
                roleSwitcher={
                  <RoleSwitcher
                    role={role}
                    setRole={setRole}
                    doctorText={t.doctor}
                    clientText={t.client}
                  />
                }
              />
              <WelcomeSection
                title={t.welcomeBack}
                subtitle={t.welcomeSubtitle}
                buttonText={t.registerCTA}
                onPress={toggleMode}
              />
            </Animated.View>

            {/* Back - Sign Up */}
            <Animated.View style={[styles.cardWrapper, styles.cardBack, backAnimatedStyle]}>
              <AuthFormCard
                title={t.signUp}
                showNameInput
                name={name}
                email={email}
                password={password}
                onNameChange={setName}
                onEmailChange={setEmail}
                onPasswordChange={setPassword}
                onSubmit={handleSubmit}
                buttonText={t.registerButton}
                orContinueText={t.orContinueWith}
                emailPlaceholder={t.email}
                passwordPlaceholder={t.password}
                namePlaceholder={t.name}
                socialIcons={<SocialIcons />}
                languageSwitcher={
                  <LanguageSwitcher
                    lang={lang}
                    onToggle={() => setLang(lang === 'en' ? 'ua' : 'en')}
                  />
                }
                roleSwitcher={
                  <RoleSwitcher
                    role={role}
                    setRole={setRole}
                    doctorText={t.doctor}
                    clientText={t.client}
                  />
                }
              />
              <WelcomeSection
                title={t.welcomeRegister}
                subtitle={t.welcomeSubtitleLogin}
                buttonText={t.loginCTA}
                onPress={toggleMode}
              />
            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#334155',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  cardContainer: {
    width: '100%',
    maxWidth: 380,
    position: 'relative',
  },
  cardWrapper: {
    backgroundColor: '#ffffff',
    borderRadius: 30,
    width: '100%',
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  cardFront: {
    zIndex: 2,
  },
  cardBack: {
    zIndex: 1,
  },
});