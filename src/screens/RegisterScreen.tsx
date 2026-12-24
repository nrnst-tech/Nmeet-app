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
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import CommonHeader from '../common/CommonHeader';
import createRegisterStyles from '../styles/RegisterStyles';
import { COLORS } from '../utills/color/color';
import CommonBackground from '../customComponents/ScreenWrapper';
import LinearGradient from 'react-native-linear-gradient';

export interface RegisterScreenProps {
  onRegisterSuccess?: (payload: {
    fullName: string;
    phone: string;
    email: string;
  }) => void;
  onNavigateToLogin?: () => void;
}

const COUNTRY_CODES = ['+91'];

const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onRegisterSuccess,
  onNavigateToLogin,
}) => {
  const insets = useSafeAreaInsets();

  // Status bar height: safe-area inset, with an Android fallback
  // (insets can be 0 right after the bar was hidden at app level).
  const statusBarHeight = Math.max(
    insets.top,
    Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0,
  );

  const [countryIndex, setCountryIndex] = useState(0);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [fullNameError, setFullNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [loading, setLoading] = useState(false);

  const countryCode = COUNTRY_CODES[countryIndex];

  const handleCycleCountryCode = () => {
    setCountryIndex(prev => (prev + 1) % COUNTRY_CODES.length);
  };

  const validateAndSubmit = () => {
    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[^0-9]/g, '');
    const trimmedEmail = email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let hasError = false;

    if (!trimmedName) {
      setFullNameError('Full name is required.');
      hasError = true;
    } else if (trimmedName.length < 2) {
      setFullNameError('Please enter a valid full name.');
      hasError = true;
    }

    if (!cleanedPhone) {
      setPhoneError('Phone number is required.');
      hasError = true;
    } else if (cleanedPhone.length < 7 || cleanedPhone.length > 15) {
      setPhoneError('Enter a valid phone number.');
      hasError = true;
    }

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

    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password.');
      hasError = true;
    } else if (confirmPassword !== password) {
      setConfirmPasswordError('Passwords do not match.');
      hasError = true;
    }

    if (hasError) {
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const fullPhone = `${countryCode} ${cleanedPhone}`;
      if (onRegisterSuccess) {
        onRegisterSuccess({
          fullName: trimmedName,
          phone: fullPhone,
          email: trimmedEmail,
        });
      } else {
        Alert.alert(
          'Account Created',
          `Welcome to NMeet, ${trimmedName}! Your account has been created.`,
        );
      }
    }, 600);
  };

  const styles = createRegisterStyles();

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
              <Text style={styles.appName}>Create Account</Text>
              <Text style={styles.tagline}>
                Join NMeet for fast, private messaging & instant meetings
              </Text>
            </View>

            {/* Registration Card */}
            <View style={styles.cardWrapper}>
              {/* Glass highlight */}
              <View style={styles.cardGlassHighlight} />

              <View style={styles.card}>
                {/* Full Name */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Full Name</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'fullName' && styles.inputRowFocused,
                      !!fullNameError && styles.inputRowError,
                    ]}>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Enter your full name"
                      placeholderTextColor={COLORS.white}
                      autoCapitalize="words"
                      value={fullName}
                      onChangeText={text => {
                        setFullName(text);
                        if (fullNameError) {
                          setFullNameError('');
                        }
                      }}
                      onFocus={() => setFocusedField('fullName')}
                      onBlur={() => setFocusedField(null)}
                      editable={!loading}
                      returnKeyType="next"
                    />
                  </View>
                  {!!fullNameError && (
                    <Text style={styles.errorText}>{fullNameError}</Text>
                  )}
                </View>

                {/* Phone Number */}
                <View style={styles.fieldGroup}>
                  <Text style={styles.label}>Phone Number</Text>
                  <View
                    style={[
                      styles.inputRow,
                      focusedField === 'phone' && styles.inputRowFocused,
                      !!phoneError && styles.inputRowError,
                    ]}>
                    <TouchableOpacity
                      style={styles.countryCodeButton}
                      onPress={handleCycleCountryCode}
                      disabled={loading}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                      <Text style={styles.countryCodeText}>{countryCode}</Text>
                    </TouchableOpacity>
                    <TextInput
                      style={styles.textInput}
                      placeholder="Enter your phone number"
                      placeholderTextColor={COLORS.white}
                      keyboardType="phone-pad"
                      value={phone}
                      onChangeText={text => {
                        setPhone(text.replace(/[^0-9]/g, ''));
                        if (phoneError) {
                          setPhoneError('');
                        }
                      }}
                      onFocus={() => setFocusedField('phone')}
                      onBlur={() => setFocusedField(null)}
                      editable={!loading}
                      maxLength={15}
                      returnKeyType="next"
                    />
                  </View>
                  {!!phoneError && (
                    <Text style={styles.errorText}>{phoneError}</Text>
                  )}
                </View>

                {/* Email Address */}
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

                {/* Password */}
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
                      placeholder="Create a password"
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
                      returnKeyType="next"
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
                      placeholder="Re-enter your password"
                      placeholderTextColor={COLORS.white}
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
                      <Text style={styles.primaryButtonText}>Create Account</Text>
                    )}
                  </TouchableOpacity>
                </LinearGradient>

                <View style={styles.registerRow}>
                  <Text style={styles.registerPromptText}>
                    Already have an account?
                  </Text>
                  <TouchableOpacity
                    onPress={onNavigateToLogin}
                    disabled={loading}
                    activeOpacity={0.7}>
                    <Text style={styles.registerLinkText}>Sign In</Text>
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

export default RegisterScreen;