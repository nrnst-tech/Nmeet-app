import React, { useState } from 'react';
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
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import CommonBackground from '../customComponents/ScreenWrapper';
import styles from '../styles/ForgotPasswordStyles';
import { COLORS } from '../utills/color/color';

export interface ForgotPasswordScreenProps {
  initialEmail?: string;
  onResetSuccess?: () => void;
  onNavigateToLogin?: () => void;
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  initialEmail,
  onResetSuccess,
  onNavigateToLogin,
}) => {
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [otpError, setOtpError] = useState('');
  const [newPasswordError, setNewPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateAndSubmit = () => {
    const cleanedOtp = otp.trim();
    let hasError = false;

    if (!cleanedOtp) {
      setOtpError('OTP is required.');
      hasError = true;
    } else if (cleanedOtp.length < 4) {
      setOtpError('Please enter a valid OTP.');
      hasError = true;
    }

    if (!newPassword) {
      setNewPasswordError('New password is required.');
      hasError = true;
    } else if (newPassword.length < 6) {
      setNewPasswordError('Password must be at least 6 characters.');
      hasError = true;
    }

    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your new password.');
      hasError = true;
    } else if (confirmPassword !== newPassword) {
      setConfirmPasswordError('Passwords do not match.');
      hasError = true;
    }

    if (hasError) {
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Password Reset',
        'Your password has been updated successfully.',
        [
          {
            text: 'OK',
            onPress: () => {
              if (onResetSuccess) {
                onResetSuccess();
              } else if (onNavigateToLogin) {
                onNavigateToLogin();
              }
            },
          },
        ],
      );
    }, 600);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <CommonBackground />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={styles.mainView}>
            {/* Brand Header (matching LoginScreen) */}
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
              <Text style={styles.appName}>Forgot Password</Text>
              <Text style={styles.tagline}>
                {initialEmail
                  ? `Enter the OTP sent to ${initialEmail} and set a new password`
                  : 'Enter your OTP and create a new password'}
              </Text>
            </View>

            {/* Glass Card */}
            <View style={styles.cardWrapper}>
              <View style={styles.cardGlassHighlight} />

              <View style={styles.card}>
                {/* Enter OTP */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Enter OTP</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'otp' && styles.inputRowFocused,
                      !!otpError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Enter OTP"
                      placeholderTextColor={COLORS.placeholder}
                      keyboardType="number-pad"
                      maxLength={6}
                      value={otp}
                      onChangeText={text => {
                        setOtp(text.replace(/[^0-9]/g, ''));
                        if (otpError) {
                          setOtpError('');
                        }
                      }}
                      onFocus={() => setFocusedField('otp')}
                      onBlur={() => setFocusedField(null)}
                      editable={!loading}
                      returnKeyType="next"
                    />
                  </View>
                  {!!otpError && (
                    <Text style={styles.errorText}>{otpError}</Text>
                  )}
                </View>

                {/* New Password */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>New Password</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'newPassword' && styles.inputRowFocused,
                      !!newPasswordError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Enter new password"
                      placeholderTextColor={COLORS.placeholder}
                      secureTextEntry={!showNewPassword}
                      autoCapitalize="none"
                      value={newPassword}
                      onChangeText={text => {
                        setNewPassword(text);
                        if (newPasswordError) {
                          setNewPasswordError('');
                        }
                      }}
                      onFocus={() => setFocusedField('newPassword')}
                      onBlur={() => setFocusedField(null)}
                      editable={!loading}
                      returnKeyType="next"
                    />
                    <TouchableOpacity
                      style={styles.togglePasswordBtn}
                      onPress={() => setShowNewPassword(prev => !prev)}
                      disabled={loading}>
                      <Text style={styles.togglePasswordText}>
                        {showNewPassword ? 'Hide' : 'Show'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {!!newPasswordError && (
                    <Text style={styles.errorText}>{newPasswordError}</Text>
                  )}
                </View>

                {/* Confirm Password */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Confirm Password</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'confirmPassword' &&
                      styles.inputRowFocused,
                      !!confirmPasswordError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Confirm new password"
                      placeholderTextColor={COLORS.placeholder}
                      secureTextEntry={!showConfirmPassword}
                      autoCapitalize="none"
                      value={confirmPassword}
                      onChangeText={text => {
                        setConfirmPassword(text);
                        if (confirmPasswordError) {
                          setConfirmPasswordError('');
                        }
                      }}
                      onFocus={() => setFocusedField('confirmPassword')}
                      onBlur={() => setFocusedField(null)}
                      editable={!loading}
                      returnKeyType="done"
                      onSubmitEditing={validateAndSubmit}
                    />
                    <TouchableOpacity
                      style={styles.togglePasswordBtn}
                      onPress={() => setShowConfirmPassword(prev => !prev)}
                      disabled={loading}>
                      <Text style={styles.togglePasswordText}>
                        {showConfirmPassword ? 'Hide' : 'Show'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {!!confirmPasswordError && (
                    <Text style={styles.errorText}>{confirmPasswordError}</Text>
                  )}
                </View>

                {/* Primary CTA */}
                <LinearGradient
                  colors={[...COLORS.primaryCtaGradient]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.primaryButtonGradient}>
                  <TouchableOpacity
                    style={[
                      styles.primaryButton,
                      loading && styles.primaryButtonDisabled,
                    ]}
                    onPress={validateAndSubmit}
                    disabled={loading}
                    activeOpacity={0.85}>
                    {loading ? (
                      <ActivityIndicator color={COLORS.white} />
                    ) : (
                      <Text style={styles.primaryButtonText}>
                        Reset Password
                      </Text>
                    )}
                  </TouchableOpacity>
                </LinearGradient>

                <View style={styles.backToLoginRow}>
                  <Text style={styles.backToLoginPromptText}>
                    Remember your password?
                  </Text>
                  <TouchableOpacity
                    onPress={onNavigateToLogin}
                    disabled={loading}
                    activeOpacity={0.7}>
                    <Text style={styles.backToLoginLinkText}>
                      Back to Login
                    </Text>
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

export default ForgotPasswordScreen;
