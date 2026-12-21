
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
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
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from '../styles/LoginStyles';
import { COLORS } from '../utills/color/color';
import CommonBackground from '../customComponents/ScreenWrapper';
import { storage, STORAGE_KEYS } from '../utills/storage';

export interface LoginScreenProps {
  onLoginSuccess?: (payload: { email: string }) => void;
  onNavigateToSignUp?: () => void;
  onForgotPassword?: (email: string) => void;
}

const LoginScreen = ({ onLoginSuccess,
  onNavigateToSignUp,
  onForgotPassword }: any) => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState<boolean>(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateAndSubmit = async () => {
    const trimmedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let hasError = false;

    if (!trimmedEmail) {
      setEmailError('Email address is required.');
      hasError = true;
    } else if (!emailRegex.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      hasError = true;
    }

    if (!password) {
      setPasswordError('Password is required.');
      hasError = true;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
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
        Alert.alert('Welcome to NMeet', `Signed in as ${trimmedEmail}`);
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
        'Reset Password',
        email.trim()
          ? `Password reset instructions will be sent to ${email.trim()}.`
          : 'Enter your email address first to receive a password reset link.',
      );
    }
  };

  const handleSignUpPress = () => {
    if (onNavigateToSignUp) {
      onNavigateToSignUp();
    } else {
      Alert.alert('Create Account', 'Navigate to Sign Up screen.');
    }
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
              <Text style={styles.appName}>Login to NMeet</Text>
              <Text style={styles.tagline}>
                Fast, private messaging & instant meetings
              </Text>
            </View>

            {/* Login Card */}
            <View style={styles.cardWrapper}>
              {/* Glass highlight */}
              <View style={styles.cardGlassHighlight} />

              <View style={styles.card}>
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Email Address</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'email' && styles.inputRowFocused,
                      !!emailError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder="you@example.com"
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
                  <Text style={styles.label}>Password</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'password' && styles.inputRowFocused,
                      !!passwordError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Enter your password"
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
                        {showPassword ? 'Hide' : 'Show'}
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
                      {rememberMe && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                    <Text style={styles.rememberText}>Remember me</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={handleForgotPassword}
                    disabled={loading}>
                    <Text style={styles.forgotText}>Forgot Password?</Text>
                  </TouchableOpacity>
                </View>

                {/* Primary CTA */}
                <LinearGradient
                  colors={['#E5D8CE', '#A99A91', '#D5D8D9']}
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
                        Login
                      </Text>
                    )}
                  </TouchableOpacity>
                </LinearGradient>
                <View style={styles.registerRow}>
                  <Text style={styles.registerPromptText}>New to NMeet?</Text>
                  <TouchableOpacity
                    onPress={handleSignUpPress}
                    disabled={loading}
                    activeOpacity={0.7}>
                    <Text style={styles.registerLinkText}>Create an account</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.encryptionNote}>
              @2026 . NRNST Tech Pvt. Ltd. All rights reserved.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
