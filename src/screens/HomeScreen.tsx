import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Modal,
  Platform,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CommonHeader from '../common/CommonHeader';
import { ms } from '../utills/measurements.design';
import { createHomeStyles } from '../styles/HomeStyles';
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
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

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

  const handleConfirmLogout = () => {
    setLogoutModalVisible(false);
    onLogout?.();
  };
  const statusBarHeight = Math.max(
    insets.top,
    Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0,
  );
  const styles = createHomeStyles();

  return (
    <View style={{
      flex: 1,
      paddingTop: statusBarHeight,
      backgroundColor: COLORS.white,
    }}>
      <CommonHeader
        title="NMeet"
        subtitle={userEmail || 'Contacts'}
        avatarText="N"
        rightContent={
          onLogout ? (
            <TouchableOpacity
              style={styles.logoutButton}
              onPress={() => setLogoutModalVisible(true)}
              activeOpacity={0.75}>
              <Ionicons
                name="log-out-outline"
                size={ms(20)}
                color={COLORS.error}
              />
            </TouchableOpacity>
          ) : undefined
        }
      />

      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Ionicons
            name="search-outline"
            size={ms(18)}
            color={COLORS.textMuted}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or number..."
            placeholderTextColor={COLORS.textMuted}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <Text style={styles.sectionLabel}>
        Contacts ({filteredContacts.length})
      </Text>

      <FlatList
        data={filteredContacts}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.contactCard}
            onPress={() => onSelectContact(item)}
            activeOpacity={0.75}>
            <View style={styles.avatarWrapper}>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarText}>{item.initials}</Text>
              </View>
              {item.isOnline && <View style={styles.onlineDot} />}
            </View>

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
              size={ms(18)}
              color={COLORS.textMuted}
            />
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons
              name="people-outline"
              size={ms(32)}
              color={COLORS.textMuted}
            />
            <Text style={styles.emptyStateText}>No contacts found</Text>
          </View>
        }
      />

      {/* Custom Logout Alert Modal */}
      <Modal
        visible={logoutModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setLogoutModalVisible(false)}>
        <View style={styles.alertBackdrop}>
          <View style={styles.alertCard}>
            <View style={styles.alertIconCircle}>
              <Ionicons
                name="log-out-outline"
                size={ms(26)}
                color={COLORS.error}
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
                activeOpacity={0.8}>
                <Text style={styles.alertCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.alertConfirmButton}
                onPress={handleConfirmLogout}
                activeOpacity={0.8}>
                <Text style={styles.alertConfirmText}>Log Out</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default HomeScreen;
