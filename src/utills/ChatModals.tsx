import React from 'react';
import {
  Image,
  Modal,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { MediaStream, RTCView } from 'react-native-webrtc';
import CommonBackground from '../customComponents/ScreenWrapper';
import { createChatStyles } from '../styles/ChatStyles';
import { COLORS } from './color/color';
import { ms, ws } from './measurements.design';
import { STRINGS } from './common/strings';
import { CallType } from './webrtc';

export type ChatModalStyles = ReturnType<typeof createChatStyles>;

export interface ChatModalAttachment {
  type: 'image' | 'video' | 'document';
  uri: string;
  name: string;
  mimeType?: string;
  size?: number;
}

export interface AttachmentPickerModalProps {
  visible: boolean;
  styles: ChatModalStyles;
  onClose: () => void;
  onDismiss?: () => void;
  onPickPhoto: () => void;
  onPickVideo: () => void;
  onPickDocument: () => void;
}

export const AttachmentPickerModal: React.FC<AttachmentPickerModalProps> = ({
  visible,
  styles,
  onClose,
  onDismiss,
  onPickPhoto,
  onPickVideo,
  onPickDocument,
}) => (
  <Modal
    visible={visible}
    transparent
    animationType="slide"
    onRequestClose={onClose}
    onDismiss={onDismiss}>
    <Pressable style={styles.modalBackdrop} onPress={onClose}>
      <Pressable style={styles.pickerSheetWrapper} onPress={() => { }}>
        <CommonBackground />
        <View style={styles.pickerSheet}>
          <Text style={styles.pickerTitle}>
            {STRINGS.chat.shareAttachmentTitle}
          </Text>
          <View style={styles.pickerOptionRow}>
            <TouchableOpacity
              style={styles.pickerOption}
              onPress={onPickPhoto}
              activeOpacity={0.8}>
              <View style={styles.pickerOptionBadge}>
                <Ionicons
                  name="image-outline"
                  size={ms(22)}
                  color={COLORS.customOrange}
                />
              </View>
              <Text style={styles.pickerOptionLabel}>
                {STRINGS.chat.attachmentImage}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.pickerOption}
              onPress={onPickVideo}
              activeOpacity={0.8}>
              <View style={styles.pickerOptionBadge}>
                <Ionicons
                  name="videocam-outline"
                  size={ms(22)}
                  color={COLORS.customOrange}
                />
              </View>
              <Text style={styles.pickerOptionLabel}>
                {STRINGS.chat.attachmentVideo}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.pickerOption}
              onPress={onPickDocument}
              activeOpacity={ws(0.85)}>
              <View style={styles.pickerOptionBadge}>
                <Ionicons
                  name="document-text-outline"
                  size={ms(22)}
                  color={COLORS.customOrange}
                />
              </View>
              <Text style={styles.pickerOptionLabel}>
                {STRINGS.chat.attachmentDocument}
              </Text>
            </TouchableOpacity>
          </View>

          <LinearGradient
            colors={[...COLORS.primaryCtaGradient]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.primaryButtonGradient}>
            <TouchableOpacity
              style={styles.pickerCancelBtn}
              onPress={onClose}
              activeOpacity={0.85}>
              <Text style={styles.pickerCancelText}>
                {STRINGS.common.cancel}
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Pressable>
    </Pressable>
  </Modal>
);

export interface AttachmentPreviewModalProps {
  attachment: ChatModalAttachment | null;
  caption: string;
  onChangeCaption: (text: string) => void;
  formatFileSize: (bytes?: number) => string;
  styles: ChatModalStyles;
  onClose: () => void;
  onSend: () => void;
}

export const AttachmentPreviewModal: React.FC<AttachmentPreviewModalProps> = ({
  attachment,
  caption,
  onChangeCaption,
  formatFileSize,
  styles,
  onClose,
  onSend,
}) => (
  <Modal
    visible={!!attachment}
    transparent
    animationType="fade"
    onRequestClose={onClose}>
    <Pressable style={styles.previewBackdrop} onPress={onClose}>
      <Pressable style={styles.previewCardWrapper} onPress={() => { }}>
        <CommonBackground />
        <View style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <Text style={styles.previewTitle}>
              {STRINGS.chat.sendAttachmentTitle}
            </Text>
            <TouchableOpacity
              style={styles.previewCloseBtn}
              onPress={onClose}
              activeOpacity={0.75}>
              <Ionicons
                name="close"
                size={ms(20)}
                color={COLORS.customOrange}
              />
            </TouchableOpacity>
          </View>

          {attachment?.type === 'image' ? (
            <View style={styles.viewerImageContainer}>
              <Image
                source={{ uri: attachment.uri }}
                style={styles.viewerImage}
                resizeMode="center"
              />
            </View>
          ) : (
            <View style={styles.previewFileBox}>
              <LinearGradient
                colors={[...COLORS.warmGradient]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.previewFileBadge}>
                <Ionicons
                  name={
                    attachment?.type === 'video'
                      ? 'videocam-outline'
                      : 'document-text-outline'
                  }
                  size={ms(28)}
                  color={COLORS.onGradient}
                />
              </LinearGradient>
              <Text style={styles.previewFileName} numberOfLines={2}>
                {attachment?.name}
              </Text>
              {!!attachment?.size && (
                <Text style={styles.previewFileMeta}>
                  {formatFileSize(attachment.size)}
                </Text>
              )}
            </View>
          )}

          <TextInput
            style={styles.previewCaptionInput}
            placeholder={STRINGS.chat.captionPlaceholder}
            placeholderTextColor={COLORS.placeholder}
            value={caption}
            onChangeText={onChangeCaption}
          />

          <View style={styles.previewActions}>

            <LinearGradient
              colors={[...COLORS.primaryCtaGradient]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.primaryButtonGradient}
            >
              <TouchableOpacity
                style={[
                  styles.primaryButton,
                  styles.primaryButtonDisabled,
                ]}
                onPress={onSend}
                activeOpacity={ws(0.85)}
              >
                <Text style={styles.previewSendButtonText}>
                  {STRINGS.common.send}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </Pressable>
    </Pressable>
  </Modal>
);

export interface AttachmentViewerModalProps {
  attachment: ChatModalAttachment | null;
  formatFileSize: (bytes?: number) => string;
  styles: ChatModalStyles;
  onClose: () => void;
  onDismiss?: () => void;
  onDownload: (attachment: ChatModalAttachment) => void;
}

export const AttachmentViewerModal: React.FC<AttachmentViewerModalProps> = ({
  attachment,
  formatFileSize,
  styles,
  onClose,
  onDismiss,
  onDownload,
}) => (
  <Modal
    visible={!!attachment}
    transparent
    animationType="fade"
    onRequestClose={onClose}
    onDismiss={onDismiss}>
    <Pressable style={styles.previewBackdrop} onPress={onClose}>
      <Pressable style={styles.previewCardWrapper} onPress={() => { }}>
        <CommonBackground />
        <View style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <Text style={styles.viewerTitle} numberOfLines={1}>
              {attachment?.name}
            </Text>
            <TouchableOpacity
              style={styles.previewCloseBtn}
              onPress={onClose}
              activeOpacity={0.75}>
              <Ionicons
                name="close"
                size={ms(20)}
                color={COLORS.customOrange}
              />
            </TouchableOpacity>
          </View>

          {attachment?.type === 'image' ? (
            <View style={styles.viewerImageContainer}>
              <Image
                source={{ uri: attachment.uri }}
                style={styles.viewerImage}
                resizeMode="center"
              />
            </View>
          ) : (
            <View style={styles.previewFileBox}>
              <LinearGradient
                colors={[...COLORS.warmGradient]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.previewFileBadge}>
                <Ionicons
                  name={
                    attachment?.type === 'video'
                      ? 'videocam-outline'
                      : 'document-text-outline'
                  }
                  size={ms(28)}
                  color={COLORS.onGradient}
                />
              </LinearGradient>
              <Text style={styles.previewFileName} numberOfLines={2}>
                {attachment?.name}
              </Text>
              <Text style={styles.previewFileMeta}>
                {attachment?.type === 'video'
                  ? STRINGS.chat.attachmentVideo
                  : STRINGS.chat.attachmentDocument}
                {attachment?.size
                  ? ` • ${formatFileSize(attachment.size)}`
                  : ''}
              </Text>
            </View>
          )}

          <LinearGradient
            colors={[...COLORS.primaryCtaGradient]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.viewerDownloadGradient}>
            <TouchableOpacity
              style={styles.viewerDownloadButton}
              onPress={() => attachment && onDownload(attachment)}
              activeOpacity={0.85}>
              <Ionicons
                name="download-outline"
                size={ms(19)}
                color={COLORS.white}
              />
              <Text style={styles.viewerDownloadText}>
                {STRINGS.chat.downloadButton}
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Pressable>
    </Pressable>
  </Modal>
);

export interface CallModalProps {
  activeCallType: CallType | null;
  contactName: string;
  contactInitials: string;
  callStatus: string;
  localStream: MediaStream | null;
  remoteStream: MediaStream | null;
  isMuted: boolean;
  isVideoOff: boolean;
  styles: ChatModalStyles;
  onToggleMute: () => void;
  onToggleVideo: () => void;
  onSwitchCamera: () => void;
  onEndCall: () => void;
}

export const CallModal: React.FC<CallModalProps> = ({
  activeCallType,
  contactName,
  contactInitials,
  callStatus,
  localStream,
  remoteStream,
  isMuted,
  isVideoOff,
  styles,
  onToggleMute,
  onToggleVideo,
  onSwitchCamera,
  onEndCall,
}) => (
  <Modal
    visible={!!activeCallType}
    animationType="slide"
    onRequestClose={onEndCall}>
    <View style={styles.callContainer}>
      <CommonBackground />

      {activeCallType === 'video' && (remoteStream || localStream) && (
        <RTCView
          streamURL={(remoteStream || localStream)!.toURL()}
          style={styles.callRemoteVideo}
          objectFit="cover"
        />
      )}

      {activeCallType === 'video' && remoteStream && localStream && (
        <RTCView
          streamURL={localStream.toURL()}
          style={styles.callLocalVideo}
          objectFit="cover"
          zOrder={1}
        />
      )}

      <View style={styles.callTopInfo}>
        <Text style={styles.callTitle}>{contactName}</Text>
        <Text style={styles.callStatus}>{callStatus}</Text>
      </View>

      {activeCallType === 'audio' && (
        <View style={styles.audioAvatarWrapper}>
          <LinearGradient
            colors={[...COLORS.warmGradient]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.audioAvatarCircle}>
            <Text style={styles.audioAvatarText}>{contactInitials}</Text>
          </LinearGradient>
        </View>
      )}

      <View style={styles.callControlsRow}>
        <TouchableOpacity
          style={[
            styles.callControlBtn,
            isMuted && styles.callControlBtnActive,
          ]}
          onPress={onToggleMute}
          activeOpacity={0.8}>
          <Ionicons
            name={isMuted ? 'mic-off' : 'mic'}
            size={ms(24)}
            color={isMuted ? COLORS.onGradient : COLORS.white}
          />
        </TouchableOpacity>

        {activeCallType === 'video' && (
          <>
            <TouchableOpacity
              style={[
                styles.callControlBtn,
                isVideoOff && styles.callControlBtnActive,
              ]}
              onPress={onToggleVideo}
              activeOpacity={0.8}>
              <Ionicons
                name={isVideoOff ? 'videocam-off' : 'videocam'}
                size={ms(24)}
                color={isVideoOff ? COLORS.onGradient : COLORS.white}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.callControlBtn}
              onPress={onSwitchCamera}
              activeOpacity={0.8}>
              <Ionicons
                name="camera-reverse-outline"
                size={ms(24)}
                color={COLORS.white}
              />
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity
          style={styles.callEndBtn}
          onPress={onEndCall}
          activeOpacity={0.85}>
          <Ionicons
            name="call"
            size={ms(24)}
            color={COLORS.white}
            style={styles.callEndIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  </Modal>
);
