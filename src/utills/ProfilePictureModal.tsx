import React from 'react';
import {
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CommonBackground from '../customComponents/ScreenWrapper';
import ProfileStyles from '../styles/ProfileStyles';
import { COLORS } from './color/color';
import { ms, ws } from './measurements.design';

export interface ProfilePictureModalProps {
  visible: boolean;
  onClose: () => void;
  onTakePhoto: () => void;
  onChooseFromGallery: () => void;
  onRemovePhoto: () => void;
}

const ProfilePictureModal: React.FC<ProfilePictureModalProps> = ({
  visible,
  onClose,
  onTakePhoto,
  onChooseFromGallery,
  onRemovePhoto,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <Pressable style={ProfileStyles.modalBackdrop} onPress={onClose}>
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
                onPress={onTakePhoto}
                activeOpacity={0.75}>
                <View style={ProfileStyles.modalOptionLeft}>
                  <Ionicons
                    name="camera-outline"
                    size={ms(19)}
                    color={COLORS.customOrange}
                  />
                  <Text style={ProfileStyles.modalOptionText}>Take Photo</Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={ms(17)}
                  color={COLORS.rememberText}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={ProfileStyles.modalOptionButton}
                onPress={onChooseFromGallery}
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
                onPress={onRemovePhoto}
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
              colors={[...COLORS.primaryCtaGradient]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={ProfileStyles.modalCancelGradient}
            >
              <TouchableOpacity
                style={[
                  ProfileStyles.modalCancelButton
                ]}
                onPress={onClose}
                activeOpacity={0.85}>
                <Text style={ProfileStyles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>

        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default ProfilePictureModal;
