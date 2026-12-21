import React, { useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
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
import { hs, ms, ws } from '../utills/measurements.design';
import { COLORS } from '../utills/color/color';
import ProfileStyles from '../styles/ProfileStyles';

export interface ProfileScreenProps {
  userName: string;
  userEmail: string;
  userPhone: string;
  userInitials: string;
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
  { label: 'Online', color: COLORS.statusOnline, icon: 'ellipse' },
  { label: 'Busy', color: COLORS.statusBusy, icon: 'ellipse' },
  { label: 'Away', color: COLORS.statusAway, icon: 'ellipse' },
  { label: 'Do Not Disturb', color: COLORS.statusDnd, icon: 'ellipse' },
  { label: 'Offline', color: COLORS.statusOffline, icon: 'ellipse' },
];

const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userName,
  userEmail,
  userPhone,
  userInitials,
  onBack,
  onSave,
}) => {
  const [name, setName] = useState(userName);
  const [email] = useState(userEmail);
  const [phone, setPhone] = useState(userPhone);
  const [status, setStatus] = useState('Online');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [imageModalVisible, setImageModalVisible] = useState(false);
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
        'Gallery Error',
        result.errorMessage || 'Unable to select image.',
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
        'Camera Error',
        result.errorMessage || 'Unable to take photo.',
      );
    }
  };

  const showImageOptions = () => {
    setImageModalVisible(true);
  };

  const handleTakePhoto = () => {
    setImageModalVisible(false);
    openCamera();
  };

  const handleChooseFromGallery = () => {
    setImageModalVisible(false);
    openGallery();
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

    Alert.alert('Success', 'Profile updated successfully.');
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

        <Text style={ProfileStyles.headerTitle}>My Profile</Text>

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
              <Text style={ProfileStyles.sectionTitle}>Account Details</Text>

              <View style={ProfileStyles.fieldGroup}>
                <Text style={ProfileStyles.inputLabel}>Full Name</Text>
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
                    placeholder="Enter your name"
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                  />
                </View>
              </View>

              <View style={ProfileStyles.fieldGroup}>
                <Text style={ProfileStyles.inputLabel}>Email Address</Text>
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
                <Text style={ProfileStyles.inputLabel}>Phone Number</Text>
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
                    placeholder="Enter phone number"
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
              <Text style={ProfileStyles.sectionTitle}>Account Status</Text>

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
            colors={[...COLORS.warmGradient]}
            start={{ x: ws(0), y: hs(0) }}
            end={{ x: ws(1), y: hs(1) }}
            style={ProfileStyles.saveButtonGradient}>
            <TouchableOpacity
              style={ProfileStyles.saveButton}
              onPress={handleSave}
              activeOpacity={ws(0.85)}>
              <Text style={ProfileStyles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </LinearGradient>

          {/* Footer */}
          <View style={ProfileStyles.footer}>
            <Text style={ProfileStyles.encryptionNote}>
              @2026 . NRNST Tech Pvt. Ltd. All rights reserved.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Profile Picture Picker Modal */}
      <Modal
        visible={imageModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setImageModalVisible(false)}>
        <Pressable
          style={ProfileStyles.modalBackdrop}
          onPress={() => setImageModalVisible(false)}>
          <Pressable style={ProfileStyles.modalCardWrapper} onPress={() => { }}>
            <CommonBackground />
            <View style={ProfileStyles.modalCard}>
              <View style={ProfileStyles.modalIconCircle}>
                <Ionicons
                  name="camera-outline"
                  size={ms(24)}
                  color={COLORS.customOrange}
                />
              </View>

              <Text style={ProfileStyles.modalTitle}>Profile Picture</Text>
              <Text style={ProfileStyles.modalSubtitle}>
                Choose how you want to update your photo
              </Text>

              <View style={ProfileStyles.modalOptionsList}>
                <TouchableOpacity
                  style={ProfileStyles.modalOptionButton}
                  onPress={handleTakePhoto}
                  activeOpacity={0.75}>
                  <View style={ProfileStyles.modalOptionLeft}>
                    <Ionicons
                      name="camera-outline"
                      size={ms(19)}
                      color={COLORS.customOrange}
                    />
                    <Text style={ProfileStyles.modalOptionText}>
                      Take Photo
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={ms(17)}
                    color={COLORS.rememberText}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={ProfileStyles.modalOptionButton}
                  onPress={handleChooseFromGallery}
                  activeOpacity={0.75}>
                  <View style={ProfileStyles.modalOptionLeft}>
                    <Ionicons
                      name="images-outline"
                      size={ms(19)}
                      color={COLORS.customOrange}
                    />
                    <Text style={ProfileStyles.modalOptionText}>
                      Choose from Gallery
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={ms(17)}
                    color={COLORS.rememberText}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    ProfileStyles.modalOptionButton,
                    ProfileStyles.modalOptionDestructive,
                  ]}
                  onPress={handleRemovePhoto}
                  activeOpacity={0.75}>
                  <View style={ProfileStyles.modalOptionLeft}>
                    <Ionicons
                      name="trash-outline"
                      size={ws(19)}
                      color={COLORS.error}
                    />
                    <Text style={ProfileStyles.modalOptionDestructiveText}>
                      Remove Photo
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={ws(17)}
                    color={COLORS.white}
                  />
                </TouchableOpacity>
              </View>

              <LinearGradient
                colors={[...COLORS.warmGradient]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={ProfileStyles.modalCancelGradient}>
                <TouchableOpacity
                  style={ProfileStyles.modalCancelButton}
                  onPress={() => setImageModalVisible(false)}
                  activeOpacity={0.85}>
                  <Text style={ProfileStyles.modalCancelText}>Cancel</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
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
