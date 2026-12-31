import React, { useRef, useState } from 'react';
import {
  Alert,
  Image,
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
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
  launchCamera,
  launchImageLibrary,
  ImagePickerResponse,
} from 'react-native-image-picker';

import CommonBackground from '../customComponents/ScreenWrapper';
import { ms, ws } from '../utills/measurements.design';
import { COLORS } from '../utills/color/color';
import { STRINGS } from '../utills/common/strings';
import ProfilePictureModal from '../utills/ProfilePictureModal';
import ProfileStyles from '../styles/ProfileStyles';

export interface ProfileScreenProps {
  userName: string;
  userEmail: string;
  userPhone: string;
  userInitials: string;
  userStatus?: string;
  userImage?: string | null;
  onBack: () => void;
  onSave: (profile: {
    name: string;
    email: string;
    phone: string;
    status: string;
    image: string | null;
  }) => void;
}

const STATUS_OPTIONS = [
  { label: STRINGS.common.statusOnline, color: COLORS.statusOnline, icon: 'ellipse' },
  { label: STRINGS.common.statusBusy, color: COLORS.statusBusy, icon: 'ellipse' },
  { label: STRINGS.common.statusAway, color: COLORS.statusAway, icon: 'ellipse' },
  { label: STRINGS.common.statusDnd, color: COLORS.statusDnd, icon: 'ellipse' },
  { label: STRINGS.common.statusOffline, color: COLORS.statusOffline, icon: 'ellipse' },
];

const resolveInitialStatus = (rawStatus?: string): string => {
  if (!rawStatus) {
    return STRINGS.common.statusOnline;
  }
  const matched = STATUS_OPTIONS.find(
    opt => opt.label.toLowerCase() === rawStatus.trim().toLowerCase(),
  );
  if (matched) {
    return matched.label;
  }
  return rawStatus.toLowerCase().startsWith('last seen')
    ? STRINGS.common.statusOffline
    : STRINGS.common.statusOnline;
};

const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userName,
  userEmail,
  userPhone,
  userInitials,
  userStatus,
  userImage,
  onBack,
  onSave,
}) => {
  const [name, setName] = useState(userName);
  const [email] = useState(userEmail);
  const [phone, setPhone] = useState(userPhone);
  const [status, setStatus] = useState(() => resolveInitialStatus(userStatus));
  const [profileImage, setProfileImage] = useState<string | null>(
    userImage ?? null,
  );
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const pendingImageActionRef = useRef<(() => Promise<void>) | null>(null);
  const [focusedField, setFocusedField] = useState<'name' | 'phone' | null>(
    null,
  );

  const initials =
    name
      .trim()
      .split(' ')
      .filter(Boolean)
      .map(word => word[0])
      .join('')
      .substring(0, 2)
      .toUpperCase() ||
    userInitials ||
    'N';

  const activeStatusColor =
    STATUS_OPTIONS.find(opt => opt.label === status)?.color ??
    COLORS.statusOnline;

  const openGallery = async () => {
    const result: ImagePickerResponse = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: 1,
      quality: 0.8,
    });

    if (!result.didCancel && !result.errorCode) {
      const uri = result.assets?.[0]?.uri;
      if (uri) {
        setProfileImage(uri);
      }
    } else if (result.errorCode) {
      Alert.alert(
        STRINGS.profile.galleryErrorTitle,
        result.errorMessage || STRINGS.profile.galleryErrorFallback,
      );
    }
  };

  const openCamera = async () => {
    const result: ImagePickerResponse = await launchCamera({
      mediaType: 'photo',
      cameraType: 'front',
      quality: 0.8,
      saveToPhotos: true,
    });

    if (!result.didCancel && !result.errorCode) {
      const uri = result.assets?.[0]?.uri;
      if (uri) {
        setProfileImage(uri);
      }
    } else if (result.errorCode) {
      Alert.alert(
        STRINGS.profile.cameraErrorTitle,
        result.errorMessage || STRINGS.profile.cameraErrorFallback,
      );
    }
  };

  const showImageOptions = () => {
    setImageModalVisible(true);
  };

  const runAfterModalClose = (action: () => Promise<void>) => {
    if (Platform.OS === 'ios') {
      pendingImageActionRef.current = action;
      setImageModalVisible(false);
    } else {
      setImageModalVisible(false);
      setTimeout(() => {
        action();
      }, 250);
    }
  };

  const handleModalDismiss = () => {
    const action = pendingImageActionRef.current;
    pendingImageActionRef.current = null;
    action?.();
  };

  const handleTakePhoto = () => {
    runAfterModalClose(openCamera);
  };

  const handleChooseFromGallery = () => {
    runAfterModalClose(openGallery);
  };

  const handleRemovePhoto = () => {
    setImageModalVisible(false);
    setProfileImage(null);
  };

  const handleSave = () => {
    onSave?.({
      name,
      email,
      phone,
      status,
      image: profileImage,
    });

    Alert.alert(STRINGS.profile.successTitle, STRINGS.profile.successMessage);
  };

  return (
    <SafeAreaView style={ProfileStyles.container}>
      <StatusBar barStyle="light-content" />

      <CommonBackground />

      {/* Header */}
      <View style={ProfileStyles.header}>
        <TouchableOpacity
          onPress={onBack}
          style={ProfileStyles.backButton}
          activeOpacity={0.75}>
          <Ionicons
            name="arrow-back"
            size={ms(20)}
            color={COLORS.customOrange}
          />
        </TouchableOpacity>

        <Text style={ProfileStyles.headerTitle}>
          {STRINGS.profile.headerTitle}
        </Text>

        <View style={ProfileStyles.headerSpacer} />
      </View>

      <KeyboardAvoidingView
        style={ProfileStyles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={ProfileStyles.scrollContent}>
          {/* Profile Hero Card */}
          <View style={ProfileStyles.cardWrapper}>

            <View style={[ProfileStyles.card, ProfileStyles.profileSection]}>
              <View style={ProfileStyles.avatarContainer}>
                {profileImage ? (
                  <Image
                    source={{ uri: profileImage }}
                    style={ProfileStyles.profileImage}
                  />
                ) : (
                  <LinearGradient
                    colors={[...COLORS.warmGradient]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={ProfileStyles.initialAvatar}>
                    <Text style={ProfileStyles.initialText}>{initials}</Text>
                  </LinearGradient>
                )}

                <TouchableOpacity
                  style={ProfileStyles.cameraButton}
                  onPress={showImageOptions}
                  activeOpacity={0.8}>
                  <Ionicons
                    name="camera"
                    size={ms(17)}
                    color={COLORS.onGradient}
                  />
                </TouchableOpacity>
              </View>

              <Text style={ProfileStyles.profileName}>{name}</Text>
              <Text style={ProfileStyles.profileEmail}>{email}</Text>

              <View style={ProfileStyles.statusBadge}>
                <View
                  style={[
                    ProfileStyles.statusDot,
                    { backgroundColor: activeStatusColor },
                  ]}
                />
                <Text style={ProfileStyles.statusBadgeText}>{status}</Text>
              </View>
            </View>
          </View>

          {/* Account Details Card */}
          <View style={ProfileStyles.cardWrapper}>

            <View style={ProfileStyles.card}>
              <Text style={ProfileStyles.sectionTitle}>
                {STRINGS.profile.accountDetailsTitle}
              </Text>

              <View style={ProfileStyles.fieldGroup}>
                <Text style={ProfileStyles.inputLabel}>
                  {STRINGS.profile.fullNameLabel}
                </Text>
                <View
                  style={[
                    ProfileStyles.inputRow,
                    focusedField === 'name' && ProfileStyles.inputRowFocused,
                  ]}>
                  <Ionicons
                    name="person-outline"
                    size={ms(18)}
                    color={COLORS.textMutedLight}
                  />
                  <TextInputField
                    value={name}
                    onChangeText={setName}
                    placeholder={STRINGS.profile.fullNamePlaceholder}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>
              </View>

              <View style={ProfileStyles.fieldGroup}>
                <Text style={ProfileStyles.inputLabel}>
                  {STRINGS.profile.emailLabel}
                </Text>
                <View
                  style={[
                    ProfileStyles.inputRow,
                    ProfileStyles.inputRowReadOnly,
                  ]}>
                  <Ionicons
                    name="mail-outline"
                    size={ms(18)}
                    color={COLORS.textMutedLight}
                  />
                  <Text style={ProfileStyles.readOnlyText} numberOfLines={1}>
                    {email}
                  </Text>
                </View>
              </View>

              <View style={ProfileStyles.fieldGroupLast}>
                <Text style={ProfileStyles.inputLabel}>
                  {STRINGS.profile.phoneLabel}
                </Text>
                <View
                  style={[
                    ProfileStyles.inputRow,
                    focusedField === 'phone' && ProfileStyles.inputRowFocused,
                  ]}>
                  <Ionicons
                    name="call-outline"
                    size={ms(18)}
                    color={COLORS.textMutedLight}
                  />
                  <TextInputField
                    value={phone}
                    onChangeText={setPhone}
                    placeholder={STRINGS.profile.phonePlaceholder}
                    keyboardType="phone-pad"
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Account Status Card */}
          <View style={ProfileStyles.cardWrapper}>
            <View style={ProfileStyles.card}>
              <Text style={ProfileStyles.sectionTitle}>
                {STRINGS.profile.accountStatusTitle}
              </Text>

              <View style={ProfileStyles.statusList}>
                {STATUS_OPTIONS.map(item => {
                  const selected = status === item.label;

                  return (
                    <TouchableOpacity
                      key={item.label}
                      style={[
                        ProfileStyles.statusOption,
                        selected && ProfileStyles.selectedStatus,
                      ]}
                      onPress={() => setStatus(item.label)}
                      activeOpacity={ws(0.75)}>
                      <View style={ProfileStyles.statusLeft}>
                        <View
                          style={[
                            ProfileStyles.statusDot,
                            { backgroundColor: item.color },
                          ]}
                        />
                        <Text style={ProfileStyles.statusText}>
                          {item.label}
                        </Text>
                      </View>

                      {selected && (
                        <Ionicons
                          name="checkmark-circle"
                          size={ws(20)}
                          color={COLORS.customOrange}
                        />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>

          {/* Save Button */}

          <LinearGradient
            colors={[...COLORS.primaryCtaGradient]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={ProfileStyles.saveButtonGradient}>
            <TouchableOpacity
              style={ProfileStyles.saveButton}
              onPress={handleSave}
              activeOpacity={0.85}>

              <Text style={ProfileStyles.saveButtonText}>
                {STRINGS.profile.saveChangesButton}
              </Text>
            </TouchableOpacity>
          </LinearGradient>

          {/* Footer */}
          <View style={ProfileStyles.footer}>
            <Text style={ProfileStyles.encryptionNote}>
              {STRINGS.common.copyright}
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Profile Picture Picker Modal */}
      <ProfilePictureModal
        visible={imageModalVisible}
        onClose={() => setImageModalVisible(false)}
        onDismiss={handleModalDismiss}
        onTakePhoto={handleTakePhoto}
        onChooseFromGallery={handleChooseFromGallery}
        onRemovePhoto={handleRemovePhoto}
      />
    </SafeAreaView>
  );
};

const TextInputField = ({
  value,
  onChangeText,
  placeholder,
  keyboardType,
  onFocus,
  onBlur,
}: {
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: 'default' | 'phone-pad';
  onFocus?: () => void;
  onBlur?: () => void;
}) => (
  <TextInput
    style={ProfileStyles.input}
    value={value}
    onChangeText={onChangeText}
    placeholder={placeholder}
    placeholderTextColor={COLORS.placeholder}
    keyboardType={keyboardType || 'default'}
    onFocus={onFocus}
    onBlur={onBlur}
  />
);

export default ProfileScreen;
