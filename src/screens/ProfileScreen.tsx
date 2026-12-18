
import React, { useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {
    launchCamera,
    launchImageLibrary,
    ImagePickerResponse,
} from 'react-native-image-picker';

import { ms } from '../utills/measurements.design';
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
    { label: 'Online', color: '#22C55E', icon: 'ellipse' },
    { label: 'Busy', color: '#EF4444', icon: 'ellipse' },
    { label: 'Away', color: '#F59E0B', icon: 'ellipse' },
    { label: 'Do Not Disturb', color: '#8B5CF6', icon: 'ellipse' },
    { label: 'Offline', color: '#9CA3AF', icon: 'ellipse' },
];

const ProfileScreen: React.FC<ProfileScreenProps> = ({
    userName,
    userEmail,
    userPhone,
    userInitials,
    onBack,
    onSave,
}) => {
    const insets = useSafeAreaInsets();
    const [name, setName] = useState(userName);
    const [email] = useState(userEmail);
    const [phone, setPhone] = useState(userPhone);
    const [status, setStatus] = useState('Online');
    const [profileImage, setProfileImage] = useState<string | null>(null);

    const initials = name
        .trim()
        .split(' ')
        .filter(Boolean)
        .map(word => word[0])
        .join('')
        .substring(0, 2)
        .toUpperCase() || 'N';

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
            Alert.alert('Gallery Error', result.errorMessage || 'Unable to select image.');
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
            Alert.alert('Camera Error', result.errorMessage || 'Unable to take photo.');
        }
    };

    const showImageOptions = () => {
        Alert.alert(
            'Profile Picture',
            'Choose an option',
            [
                {
                    text: 'Take Photo',
                    onPress: openCamera,
                },
                {
                    text: 'Choose from Gallery',
                    onPress: openGallery,
                },
                {
                    text: 'Remove Photo',
                    style: 'destructive',
                    onPress: () => setProfileImage(null),
                },
                {
                    text: 'Cancel',
                    style: 'cancel',
                },
            ],
        );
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
        <View
            style={{
                flex: 1,
                backgroundColor: COLORS.white,
                paddingTop: Math.max(
                    insets.top,
                    StatusBar.currentHeight ?? 0,
                ),
            }}>
            {/* Header */}
            <View style={ProfileStyles.header}>
                <TouchableOpacity onPress={onBack} style={ProfileStyles.backButton}>
                    <Ionicons
                        name="arrow-back"
                        size={ms(23)}
                        color={COLORS.black}
                    />
                </TouchableOpacity>

                <Text style={ProfileStyles.headerTitle}>My Profile</Text>

                <View style={{ width: ms(40) }} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={ProfileStyles.scrollContent}>

                {/* Profile Image */}
                <View style={ProfileStyles.profileSection}>
                    <View style={ProfileStyles.avatarContainer}>
                        {profileImage ? (
                            <Image
                                source={{ uri: profileImage }}
                                style={ProfileStyles.profileImage}
                            />
                        ) : (
                            <View style={ProfileStyles.initialAvatar}>
                                <Text style={ProfileStyles.initialText}>{initials}</Text>
                            </View>
                        )}

                        <TouchableOpacity
                            style={ProfileStyles.cameraButton}
                            onPress={showImageOptions}
                            activeOpacity={0.8}>
                            <Ionicons
                                name="camera"
                                size={ms(19)}
                                color={COLORS.white}
                            />
                        </TouchableOpacity>
                    </View>

                    <Text style={ProfileStyles.profileName}>{name}</Text>
                    <Text style={ProfileStyles.profileEmail}>{email}</Text>
                </View>

                {/* Account Details */}
                <Text style={ProfileStyles.sectionTitle}>Account Details</Text>

                <View style={ProfileStyles.inputCard}>
                    <Text style={ProfileStyles.inputLabel}>Full Name</Text>
                    <View style={ProfileStyles.inputRow}>
                        <Ionicons name="person-outline" size={ms(19)} color={COLORS.textMuted} />
                        <TextInputField
                            value={name}
                            onChangeText={setName}
                            placeholder="Enter your name"
                        />
                    </View>

                    <View style={ProfileStyles.separator} />

                    <Text style={ProfileStyles.inputLabel}>Email Address</Text>
                    <View style={ProfileStyles.inputRow}>
                        <Ionicons name="mail-outline" size={ms(19)} color={COLORS.textMuted} />
                        <Text style={ProfileStyles.readOnlyText}>{email}</Text>
                    </View>

                    <View style={ProfileStyles.separator} />

                    <Text style={ProfileStyles.inputLabel}>Phone Number</Text>
                    <View style={ProfileStyles.inputRow}>
                        <Ionicons name="call-outline" size={ms(19)} color={COLORS.textMuted} />
                        <TextInputField
                            value={phone}
                            onChangeText={setPhone}
                            placeholder="Enter phone number"
                            keyboardType="phone-pad"
                        />
                    </View>
                </View>

                {/* Account Status */}
                <Text style={ProfileStyles.sectionTitle}>Account Status</Text>

                <View style={ProfileStyles.statusCard}>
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
                                activeOpacity={0.75}>
                                <View style={ProfileStyles.statusLeft}>
                                    <View
                                        style={[
                                            ProfileStyles.statusDot,
                                            { backgroundColor: item.color },
                                        ]}
                                    />
                                    <Text style={ProfileStyles.statusText}>{item.label}</Text>
                                </View>

                                {selected && (
                                    <Ionicons
                                        name="checkmark-circle"
                                        size={ms(20)}
                                        color={COLORS.primary}
                                    />
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Save Button */}
                <TouchableOpacity
                    style={ProfileStyles.saveButton}
                    onPress={handleSave}
                    activeOpacity={0.8}>
                    <Text style={ProfileStyles.saveButtonText}>Save Changes</Text>
                </TouchableOpacity>

            </ScrollView>
        </View>
    );
};

// Small reusable text input
import { TextInput } from 'react-native';

const TextInputField = ({
    value,
    onChangeText,
    placeholder,
    keyboardType,
}: {
    value: string;
    onChangeText: (value: string) => void;
    placeholder: string;
    keyboardType?: 'default' | 'phone-pad';
}) => (
    <TextInput
        style={ProfileStyles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textMuted}
        keyboardType={keyboardType || 'default'}
    />
);


export default ProfileScreen;
