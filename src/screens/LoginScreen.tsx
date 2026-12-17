import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createLoginStyles } from '../styles/LoginStyles';
import { ws } from '../utills/measurements.design';
import { COLORS } from '../utills/color/color';

export interface LoginScreenProps {
  onLoginSuccess?: (payload: { email: string }) => void;
  onNavigateToSignUp?: () => void;
  onForgotPassword?: (email: string) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({
  onLoginSuccess,
  onNavigateToSignUp,
  onForgotPassword,
}) => {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateAndSubmit = () => {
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
    setTimeout(() => {
      setLoading(false);
      if (onLoginSuccess) {
        onLoginSuccess({ email: trimmedEmail });
      } else {
        Alert.alert('Welcome to NMeet', `Signed in as ${trimmedEmail}`);
      }
    }, 600);
  };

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
  const styles = createLoginStyles();
  StatusBar.setHidden(true);
  return (
    <>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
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
              <Text style={styles.appName}>NMeet</Text>
              <Text style={styles.tagline}>
                Fast, private messaging & instant meetings
              </Text>
            </View>

            {/* Login Card */}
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
                    placeholderTextColor={COLORS.textMuted}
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
                    placeholderTextColor={COLORS.textMuted}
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
                    disabled={loading}
                    hitSlop={styles.passwordLoginHitSlop}>
                    <Text style={styles.togglePasswordText}>
                      {showPassword ? 'Hide' : 'Show'}
                    </Text>
                  </TouchableOpacity>
                </View>
                {!!passwordError && (
                  <Text style={styles.errorText}>{passwordError}</Text>
                )}
              </View>

              <TouchableOpacity
                style={styles.forgotRow}
                onPress={handleForgotPassword}
                disabled={loading}
                hitSlop={styles.passwordLoginHitSlop}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>

              {/* Primary CTA */}
              <TouchableOpacity
                style={[
                  styles.primaryButton,
                  loading && styles.primaryButtonDisabled,
                ]}
                onPress={validateAndSubmit}
                disabled={loading}
                activeOpacity={ws(0.85)}>
                {loading ? (
                  <ActivityIndicator color={COLORS.white} />
                ) : (
                  <Text style={styles.primaryButtonText}>Sign In</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <View style={styles.registerRow}>
              <Text style={styles.registerPromptText}>New to NMeet?</Text>
              <TouchableOpacity
                onPress={handleSignUpPress}
                disabled={loading}
                activeOpacity={0.7}
                hitSlop={styles.accountCreationHitSlop}>
                <Text style={styles.registerLinkText}>Create an account</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.encryptionNote}>
              @2026 . CodecIT Solutions Pvt. Ltd. All rights reserved.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
};

export default LoginScreen;
