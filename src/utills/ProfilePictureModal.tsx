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
import { STRINGS } from './common/strings';

export interface ProfilePictureModalProps {
  visible: boolean;
  onClose: () => void;
  onDismiss?: () => void;
  onTakePhoto: () => void;
  onChooseFromGallery: () => void;
  onRemovePhoto: () => void;
}

const ProfilePictureModal: React.FC<ProfilePictureModalProps> = ({
  visible,
  onClose,
  onDismiss,
  onTakePhoto,
  onChooseFromGallery,
  onRemovePhoto,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      onDismiss={onDismiss}>
      <Pressable style={ProfileStyles.modalBackdrop} onPress={onClose}>
        <Pressable style={ProfileStyles.modalCardWrapper} onPress={() => { }}>
          <CommonBackground />
          <View style={ProfileStyles.modalCard}>
            <View style={ProfileStyles.modalIconCircle}>
              <Ionicons
                name="camera-outline"
                size={ws(24)}
                color={COLORS.customOrange}
              />
            </View>

            <Text style={ProfileStyles.modalTitle}>
              {STRINGS.profile.pictureModalTitle}
            </Text>
            <Text style={ProfileStyles.modalSubtitle}>
              {STRINGS.profile.pictureModalSubtitle}
            </Text>

            <View style={ProfileStyles.modalOptionsList}>
              <TouchableOpacity
                style={ProfileStyles.modalOptionButton}
                onPress={onTakePhoto}
                activeOpacity={ws(0.75)}>
                <View style={ProfileStyles.modalOptionLeft}>
                  <Ionicons
                    name="camera-outline"
                    size={ws(19)}
                    color={COLORS.customOrange}
                  />
                  <Text style={ProfileStyles.modalOptionText}>
                    {STRINGS.profile.takePhoto}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={ws(17)}
                  color={COLORS.rememberText}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={ProfileStyles.modalOptionButton}
                onPress={onChooseFromGallery}
                activeOpacity={ws(0.75)}>
                <View style={ProfileStyles.modalOptionLeft}>
                  <Ionicons
                    name="images-outline"
                    size={ws(19)}
                    color={COLORS.customOrange}
                  />
                  <Text style={ProfileStyles.modalOptionText}>
                    {STRINGS.profile.chooseFromGallery}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={ws(17)}
                  color={COLORS.rememberText}
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  ProfileStyles.modalOptionButton,
                  ProfileStyles.modalOptionDestructive,
                ]}
                onPress={onRemovePhoto}
                activeOpacity={ws(0.75)}>
                <View style={ProfileStyles.modalOptionLeft}>
                  <Ionicons
                    name="trash-outline"
                    size={ws(19)}
                    color={COLORS.error}
                  />
                  <Text style={ProfileStyles.modalOptionDestructiveText}>
                    {STRINGS.profile.removePhoto}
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
              colors={[...COLORS.primaryCtaGradient as any]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={ProfileStyles.modalCancelGradient}
            >
              <TouchableOpacity
                style={[
                  ProfileStyles.modalCancelButton
                ]}
                onPress={onClose}
                activeOpacity={ws(0.85)}>
                <Text style={ProfileStyles.modalCancelText}>
                  {STRINGS.common.cancel}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>

        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default ProfilePictureModal;
