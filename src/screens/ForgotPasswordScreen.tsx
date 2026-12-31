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
import { STRINGS } from '../utills/common/strings';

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
      setOtpError(STRINGS.validation.otpRequired);
      hasError = true;
    } else if (cleanedOtp.length < 4) {
      setOtpError(STRINGS.validation.otpInvalid);
      hasError = true;
    }

    if (!newPassword) {
      setNewPasswordError(STRINGS.validation.newPasswordRequired);
      hasError = true;
    } else if (newPassword.length < 6) {
      setNewPasswordError(STRINGS.validation.passwordMinLength);
      hasError = true;
    }

    if (!confirmPassword) {
      setConfirmPasswordError(STRINGS.validation.confirmNewPasswordRequired);
      hasError = true;
    } else if (confirmPassword !== newPassword) {
      setConfirmPasswordError(STRINGS.validation.passwordsMismatch);
      hasError = true;
    }

    if (hasError) {
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        STRINGS.forgotPassword.resetSuccessTitle,
        STRINGS.forgotPassword.resetSuccessMessage,
        [
          {
            text: STRINGS.common.ok,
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
              <Text style={styles.appName}>{STRINGS.forgotPassword.title}</Text>
              <Text style={styles.tagline}>
                {initialEmail
                  ? STRINGS.forgotPassword.taglineWithEmail(initialEmail)
                  : STRINGS.forgotPassword.taglineDefault}
              </Text>
            </View>

            {/* Glass Card */}
            <View style={styles.cardWrapper}>
              <View style={styles.cardGlassHighlight} />

              <View style={styles.card}>
                {/* Enter OTP */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>
                    {STRINGS.forgotPassword.otpLabel}
                  </Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'otp' && styles.inputRowFocused,
                      !!otpError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder={STRINGS.forgotPassword.otpPlaceholder}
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
                  <Text style={styles.label}>
                    {STRINGS.forgotPassword.newPasswordLabel}
                  </Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'newPassword' && styles.inputRowFocused,
                      !!newPasswordError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder={STRINGS.forgotPassword.newPasswordPlaceholder}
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
                        {showNewPassword
                          ? STRINGS.common.hide
                          : STRINGS.common.show}
                      </Text>
                    </TouchableOpacity>
                  </View>
                  {!!newPasswordError && (
                    <Text style={styles.errorText}>{newPasswordError}</Text>
                  )}
                </View>

                {/* Confirm Password */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>
                    {STRINGS.forgotPassword.confirmPasswordLabel}
                  </Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'confirmPassword' &&
                      styles.inputRowFocused,
                      !!confirmPasswordError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder={
                        STRINGS.forgotPassword.confirmPasswordPlaceholder
                      }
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
                        {showConfirmPassword
                          ? STRINGS.common.hide
                          : STRINGS.common.show}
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
                        {STRINGS.forgotPassword.submitButton}
                      </Text>
                    )}
                  </TouchableOpacity>
                </LinearGradient>

                <View style={styles.backToLoginRow}>
                  <Text style={styles.backToLoginPromptText}>
                    {STRINGS.forgotPassword.rememberPrompt}
                  </Text>
                  <TouchableOpacity
                    onPress={onNavigateToLogin}
                    disabled={loading}
                    activeOpacity={0.7}>
                    <Text style={styles.backToLoginLinkText}>
                      {STRINGS.forgotPassword.backToLogin}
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

export default ForgotPasswordScreen;
