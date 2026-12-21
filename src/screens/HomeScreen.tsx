
import React, { useCallback, useMemo, useState } from 'react';

import {
  FlatList,
  Modal,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

import CommonBackground from '../customComponents/ScreenWrapper';
import ProfileScreen from './ProfileScreen';

import { ms, ws } from '../utills/measurements.design';
import { createHomeStyles, HOME_GRADIENT } from '../styles/HomeStyles';
import { COLORS } from '../utills/color/color';

export interface Contact {
  id: string;
  name: string;
  phone: string;
  email: string;
  initials: string;
  status: string;
  lastMessage: string;
  lastSeen: string;
  isOnline: boolean;
}

export interface HomeScreenProps {
  userEmail?: string;
  onSelectContact: (contact: Contact) => void;
  onLogout?: () => void;
}

const CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Aarav Sharma',
    phone: '+91 98765 43210',
    email: 'aarav.sharma@nmeet.io',
    initials: 'AS',
    status: 'Online',
    lastMessage: 'Let’s connect on the quick design sync?',
    lastSeen: '2m ago',
    isOnline: true,
  },
  {
    id: '2',
    name: 'Priya Patel',
    phone: '+91 98234 56789',
    email: 'priya.patel@nmeet.io',
    initials: 'PP',
    status: 'Online',
    lastMessage: 'Shared the sprint document with you.',
    lastSeen: '15m ago',
    isOnline: true,
  },
  {
    id: '3',
    name: 'Rohan Verma',
    phone: '+91 91234 87650',
    email: 'rohan.verma@nmeet.io',
    initials: 'RV',
    status: 'Last seen 1h ago',
    lastMessage: 'Sounds good, talk soon!',
    lastSeen: '1h ago',
    isOnline: false,
  },
  {
    id: '4',
    name: 'Ananya Iyer',
    phone: '+91 99887 66554',
    email: 'ananya.iyer@nmeet.io',
    initials: 'AI',
    status: 'Online',
    lastMessage: 'Can we do a quick video call?',
    lastSeen: '2h ago',
    isOnline: true,
  },
  {
    id: '5',
    name: 'Vikram Nair',
    phone: '+91 90123 45678',
    email: 'vikram.nair@nmeet.io',
    initials: 'VN',
    status: 'Last seen yesterday',
    lastMessage: 'Thanks for sending the update.',
    lastSeen: 'Yesterday',
    isOnline: false,
  },
];

const HomeScreen: React.FC<HomeScreenProps> = ({
  userEmail,
  onSelectContact,
  onLogout,
}) => {
  const [search, setSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const [logoutModalVisible, setLogoutModalVisible] =
    useState(false);

  // Profile Screen Visibility
  const [profileVisible, setProfileVisible] =
    useState(false);

  // Profile Information
  const [profileName, setProfileName] =
    useState('NMeet User');

  const [profilePhone, setProfilePhone] =
    useState('');

  const [profileStatus, setProfileStatus] =
    useState('Online');

  const [profileImage, setProfileImage] =
    useState<string | null>(null);

  const filteredContacts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return CONTACTS;
    }

    return CONTACTS.filter(
      contact =>
        contact.name.toLowerCase().includes(query) ||
        contact.phone.toLowerCase().includes(query),
    );
  }, [search]);

  const [selectedContact, setSelectedContact] =
    useState<Contact | null>(null);

  const handleConfirmLogout = () => {
    setLogoutModalVisible(false);
    onLogout?.();
  };

  // Save Profile Details
  const handleSaveProfile = (profile: {
    name: string;
    email: string;
    phone: string;
    status: string;
    image: string | null;
  }) => {
    setProfileName(profile.name);
    setProfilePhone(profile.phone);
    setProfileStatus(profile.status);
    setProfileImage(profile.image);

    setProfileVisible(false);
  };

  const styles = useMemo(() => createHomeStyles(), []);
  const renderSeparator = useCallback(
    () => <View style={styles.separator} />,
    [styles.separator],
  );

  if (profileVisible && selectedContact) {
    return (
      <ProfileScreen
        userName={selectedContact.name}
        userEmail={selectedContact.email}
        userPhone={selectedContact.phone}
        userInitials={selectedContact.initials}
        onBack={() => {
          setProfileVisible(false);
          setSelectedContact(null);
        }}
        onSave={handleSaveProfile}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <CommonBackground />

      {/* Brand Header (matching LoginScreen) */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.headerLogo}>
            <View style={styles.headerChatBubble}>
              <View style={styles.headerChatDot} />
              <View style={styles.headerChatDot} />
              <View style={styles.headerChatDot} />
            </View>
            <View style={styles.headerOnlineDot} />
          </View>

          <View style={styles.headerTitleBlock}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              NMeet
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              {userEmail || 'Contacts'}
            </Text>
          </View>
        </View>

        {onLogout && (
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => setLogoutModalVisible(true)}
            activeOpacity={0.75}>
            <Ionicons
              name="log-out-outline"
              size={ws(20)}
              color={COLORS.customOrange}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Main Glass Card */}
      <View style={styles.cardWrapper}>
        {/* <View style={styles.cardGlassHighlight} /> */}
        <View style={styles.card}>
          {/* Search */}
          <View
            style={[
              styles.searchBox,
              searchFocused && styles.searchBoxFocused,
            ]}>
            <Ionicons
              name="search-outline"
              size={ms(18)}
              color="rgba(255,255,255,0.7)"
            />

            <TextInput
              style={styles.searchInput}
              placeholder="Search by name or number..."
              placeholderTextColor="rgba(255,255,255,0.65)"
              value={search}
              onChangeText={setSearch}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              autoCorrect={false}
              returnKeyType="search"
            />

            {search.length > 0 && (
              <TouchableOpacity
                style={styles.clearSearchBtn}
                onPress={() => setSearch('')}
                activeOpacity={0.7}>
                <Ionicons
                  name="close-circle"
                  size={ms(18)}
                  color="rgba(255,255,255,0.65)"
                />
              </TouchableOpacity>
            )}
          </View>

          {/* Contact Count */}
          <Text style={styles.sectionLabel}>
            Contacts ({filteredContacts.length})
          </Text>

          {/* Contacts List */}
          <FlatList
            style={styles.list}
            data={filteredContacts}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={renderSeparator}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.contactCard}
                onPress={() => onSelectContact(item)}
                activeOpacity={ws(0.75)}>
                <TouchableOpacity
                  style={styles.avatarWrapper}
                  onPress={() => {
                    setSelectedContact(item);
                    setProfileVisible(true);
                  }}
                  activeOpacity={ws(0.75)}>
                  <LinearGradient
                    colors={HOME_GRADIENT}
                    start={{ x: ws(0), y: ws(0) }}
                    end={{ x: ws(1), y: ws(1) }}
                    style={styles.avatarCircle}>
                    <Text style={styles.avatarText}>{item.initials}</Text>
                  </LinearGradient>

                  {item.isOnline && <View style={styles.onlineDot} />}
                </TouchableOpacity>

                <View style={styles.contactInfo}>
                  <Text style={styles.contactName} numberOfLines={1}>
                    {item.name}
                  </Text>

                  <Text style={styles.contactPhone} numberOfLines={1}>
                    {item.phone}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={ws(18)}
                  color="rgba(255,255,255,0.55)"
                />
              </TouchableOpacity>
            )}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Ionicons
                  name="people-outline"
                  size={ms(32)}
                  color="rgba(255,255,255,0.55)"
                />

                <Text style={styles.emptyStateText}>No contacts found</Text>
              </View>
            }
          />
        </View>
      </View>

      {/* Footer (matching LoginScreen) */}
      <View style={styles.footer}>
        <Text style={styles.encryptionNote}>
          @2026 . NRNST Tech Pvt. Ltd. All rights reserved.
        </Text>
      </View>

      {/* Logout Confirmation Modal */}
      <Modal
        visible={logoutModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLogoutModalVisible(false)}>
        <Pressable
          style={styles.alertBackdrop}
          onPress={() => setLogoutModalVisible(false)}>
          <Pressable style={styles.alertCardWrapper} onPress={() => { }}>
            <CommonBackground />
            <View style={styles.alertCard}>
              <View style={styles.alertIconCircle}>
                <Ionicons
                  name="log-out-outline"
                  size={ms(24)}
                  color={COLORS.customOrange}
                />
              </View>

              <Text style={styles.alertTitle}>Log Out</Text>

              <Text style={styles.alertMessage}>
                Are you sure you want to log out of your NMeet account?
              </Text>

              <View style={styles.alertActions}>
                <TouchableOpacity
                  style={styles.alertCancelButton}
                  onPress={() => setLogoutModalVisible(false)}
                  activeOpacity={0.75}>
                  <Text style={styles.alertCancelText}>Cancel</Text>
                </TouchableOpacity>

                <LinearGradient
                  colors={[...COLORS.warmGradient]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.alertConfirmGradient}>
                  <TouchableOpacity
                    style={styles.alertConfirmButton}
                    onPress={handleConfirmLogout}
                    activeOpacity={0.85}>
                    <Ionicons
                      name="log-out-outline"
                      size={ms(17)}
                      color={COLORS.onGradient}
                    />
                    <Text style={styles.alertConfirmText}>Log Out</Text>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
};

export default HomeScreen;
