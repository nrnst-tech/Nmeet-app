
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from '../styles/LoginStyles';
import { COLORS } from '../utills/color/color';
import CommonBackground from '../customComponents/ScreenWrapper';
import { storage, STORAGE_KEYS } from '../utills/storage';
import { STRINGS } from '../utills/common/strings';

const GOOGLE_ICON = require('../assets/images/google.png');

export interface LoginScreenProps {
  onLoginSuccess?: (payload: { email: string }) => void;
  onNavigateToSignUp?: () => void;
  onForgotPassword?: (email: string) => void;
  onGoogleSignIn?: () => void;
}

const LoginScreen = ({
  onLoginSuccess,
  onNavigateToSignUp,
  onForgotPassword,
  onGoogleSignIn,
}: LoginScreenProps) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const validateAndSubmit = async () => {
    const trimmedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let hasError = false;

    if (!trimmedEmail) {
      setEmailError(STRINGS.validation.emailRequired);
      hasError = true;
    } else if (!emailRegex.test(trimmedEmail)) {
      setEmailError(STRINGS.validation.emailInvalid);
      hasError = true;
    }

    if (!password) {
      setPasswordError(STRINGS.validation.passwordRequired);
      hasError = true;
    } else if (password.length < 6) {
      setPasswordError(STRINGS.validation.passwordMinLength);
      hasError = true;
    }

    if (hasError) {
      return;
    }

    setLoading(true);

    // Remember me: save or clear the email
    if (rememberMe) {
      await storage.setItem(STORAGE_KEYS.REMEMBERED_EMAIL, trimmedEmail);
    } else {
      await storage.removeItem(STORAGE_KEYS.REMEMBERED_EMAIL);
    }

    setTimeout(() => {
      setLoading(false);
      if (onLoginSuccess) {
        onLoginSuccess({ email: trimmedEmail });
      } else {
        Alert.alert(
          STRINGS.login.welcomeTitle,
          STRINGS.login.signedInAs(trimmedEmail),
        );
      }
    }, 600);
  };

  useEffect(() => {
    let isMounted = true;
    (async () => {
      const saved = await storage.getItem(STORAGE_KEYS.REMEMBERED_EMAIL);
      if (isMounted && saved) {
        setEmail(saved);
        setRememberMe(true);
      }
    })();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleForgotPassword = () => {
    if (onForgotPassword) {
      onForgotPassword(email.trim());
    } else {
      Alert.alert(
        STRINGS.login.resetPasswordTitle,
        email.trim()
          ? STRINGS.login.resetPasswordWithEmail(email.trim())
          : STRINGS.login.resetPasswordNoEmail,
      );
    }
  };

  const handleSignUpPress = () => {
    if (onNavigateToSignUp) {
      onNavigateToSignUp();
    } else {
      Alert.alert(
        STRINGS.login.createAccountAlertTitle,
        STRINGS.login.createAccountAlertMessage,
      );
    }
  };

  const handleGoogleSignIn = () => {
    if (onGoogleSignIn) {
      onGoogleSignIn();
      return;
    }
    setGoogleLoading(true);
    setTimeout(() => {
      setGoogleLoading(false);
      const googleEmail =
        email.trim().toLowerCase() || STRINGS.login.defaultGoogleEmail;
      if (onLoginSuccess) {
        onLoginSuccess({ email: googleEmail });
      } else {
        Alert.alert(
          STRINGS.login.welcomeTitle,
          STRINGS.login.signedInWithGoogleAs(googleEmail),
        );
      }
    }, 600);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
      />

      <CommonBackground />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.mainView}>
            {/* Brand Header */}
            <View style={styles.brandSection}>
              <View style={styles.logoWrapper}>
                <View style={styles.chatBubbleTail} />
                <View style={styles.chatBubbleOuter}>
                  <View style={styles.chatBubbleDot} />
                  <View style={styles.chatBubbleDot} />
                  <View style={styles.chatBubbleDot} />
                </View>
                <View style={styles.onlineBadge} />
              </View>
              <Text style={styles.appName}>{STRINGS.login.title}</Text>
              <Text style={styles.tagline}>{STRINGS.common.tagline}</Text>
            </View>

            {/* Login Card */}
            <View style={styles.cardWrapper}>
              {/* Glass highlight */}
              <View style={styles.cardGlassHighlight} />

              <View style={styles.card}>
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>{STRINGS.login.emailLabel}</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'email' && styles.inputRowFocused,
                      !!emailError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder={STRINGS.login.emailPlaceholder}
                      placeholderTextColor={COLORS.white}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      autoCorrect={false}
                      value={email}
                      onChangeText={text => {
                        setEmail(text);
                        if (emailError) {
                          setEmailError('');
                        }
                      }}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      editable={!loading}
                      returnKeyType="next"
                    />
                  </View>
                  {!!emailError && (
                    <Text style={styles.errorText}>{emailError}</Text>
                  )}
                </View>

                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>{STRINGS.login.passwordLabel}</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'password' && styles.inputRowFocused,
                      !!passwordError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder={STRINGS.login.passwordPlaceholder}
                      placeholderTextColor={COLORS.white}
                      secureTextEntry={!showPassword}
                      autoCapitalize="none"
                      value={password}
                      onChangeText={text => {
                        setPassword(text);
                        if (passwordError) {
                          setPasswordError('');
                        }
                      }}
                      onFocus={() => setFocusedField('password')}
                      onBlur={() => setFocusedField(null)}
                      editable={!loading}
                      returnKeyType="done"
                      onSubmitEditing={validateAndSubmit}
                    />
                    <TouchableOpacity
                      style={styles.togglePasswordBtn}
                      onPress={() => setShowPassword(prev => !prev)}
                      disabled={loading}>
                      <Text style={styles.togglePasswordText}>
                        {showPassword
                          ? STRINGS.common.hide
                          : STRINGS.common.show}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {!!passwordError && (
                    <Text style={styles.errorText}>{passwordError}</Text>
                  )}
                </View>

                <View style={styles.optionsRow}>
                  <TouchableOpacity
                    style={styles.rememberRow}
                    onPress={() => setRememberMe(prev => !prev)}
                    disabled={loading}
                    activeOpacity={0.7}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    accessibilityRole="checkbox">
                    <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                      {rememberMe && (
                        <Text style={styles.checkmark}>
                          {STRINGS.common.checkmark}
                        </Text>
                      )}
                    </View>
                    <Text style={styles.rememberText}>
                      {STRINGS.login.rememberMe}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={handleForgotPassword}
                    disabled={loading}>
                    <Text style={styles.forgotText}>
                      {STRINGS.login.forgotPassword}
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* Primary CTA */}
                <LinearGradient
                  colors={[...COLORS.primaryCtaGradient]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryButtonGradient}
                >
                  <TouchableOpacity
                    style={[
                      styles.primaryButton,
                      loading && styles.primaryButtonDisabled,
                    ]}
                    onPress={validateAndSubmit}
                    disabled={loading}
                    activeOpacity={0.85}
                  >
                    {loading ? (
                      <ActivityIndicator color={COLORS.white} />
                    ) : (
                      <Text style={styles.primaryButtonText}>
                        {STRINGS.login.loginButton}
                      </Text>
                    )}
                  </TouchableOpacity>
                </LinearGradient>
                {/* Divider */}
                <View style={styles.divider}>
                  <View style={styles.line} />
                  <Text style={styles.orText}>{STRINGS.common.or}</Text>
                  <View style={styles.line} />
                </View>

                {/* Continue with Google */}
                <LinearGradient
                  colors={[...COLORS.primaryCtaGradient]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryButtonGradient}
                >
                  <TouchableOpacity
                    style={[
                      styles.primaryButton,
                      loading && styles.primaryButtonDisabled,
                    ]}
                    onPress={handleGoogleSignIn}
                    disabled={loading}
                    activeOpacity={0.85}
                  >
                    {googleLoading ? (
                      <ActivityIndicator color={COLORS.white} />
                    ) : (
                      <View style={styles.googleButtonContent}>
                        <Image
                          source={GOOGLE_ICON}
                          style={styles.googleIcon}
                          resizeMode="contain"
                        />
                        <Text style={styles.ssoText}>
                          {STRINGS.login.continueWithGoogle}
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                </LinearGradient>

                <View style={styles.registerRow}>
                  <Text style={styles.registerPromptText}>
                    {STRINGS.login.newToApp}
                  </Text>
                  <TouchableOpacity
                    onPress={handleSignUpPress}
                    disabled={loading}
                    activeOpacity={0.7}>
                    <Text style={styles.registerLinkText}>
                      {STRINGS.login.createAccountLink}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.encryptionNote}>
              {STRINGS.common.copyright}
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
