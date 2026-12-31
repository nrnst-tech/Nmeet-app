import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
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
import Video, {
  OnLoadData,
  OnProgressData,
  OnVideoErrorData,
  VideoRef,
  ViewType,
} from 'react-native-video';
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

const formatVideoTime = (seconds: number): string => {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

const InlineVideoPlayer: React.FC<{
  uri: string;
  styles: ChatModalStyles;
  autoPlay?: boolean;
}> = ({ uri, styles, autoPlay = false }) => {
  const videoRef = useRef<VideoRef>(null);
  const hasEndedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(!autoPlay);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    hasEndedRef.current = false;
    setIsPaused(!autoPlay);
    setIsLoading(true);
    setErrorMessage('');
    setCurrentTime(0);
    setDuration(0);
  }, [uri, autoPlay]);

  const handleLoad = (data: OnLoadData) => {
    setIsLoading(false);
    setErrorMessage('');
    setDuration(data.duration || 0);
  };

  const handleReadyForDisplay = () => {
    setIsLoading(false);
  };

  const handleProgress = (data: OnProgressData) => {
    setCurrentTime(data.currentTime || 0);
  };

  const handleEnd = () => {
    hasEndedRef.current = true;
    setIsPaused(true);
    setCurrentTime(duration);
  };

  const handleError = (error: OnVideoErrorData) => {
    setIsLoading(false);
    setIsPaused(true);
    setErrorMessage(
      error?.error?.errorString || 'Unable to play this video.',
    );
    console.warn('[InlineVideoPlayer] Video playback error:', error);
  };

  const togglePlayPause = () => {
    if (errorMessage) {
      return;
    }
    if (hasEndedRef.current) {
      hasEndedRef.current = false;
      setCurrentTime(0);
      videoRef.current?.seek(0);
      setIsPaused(false);
      return;
    }
    setIsPaused(prev => !prev);
  };

  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <View style={styles.viewerImageContainer}>
      <Video
        ref={videoRef}
        source={{ uri }}
        style={styles.viewerVideo}
        resizeMode="contain"
        viewType={ViewType.TEXTURE}
        controls={false}
        muted={false}
        volume={1.0}
        ignoreSilentSwitch="ignore"
        playInBackground={false}
        playWhenInactive={false}
        paused={isPaused}
        repeat={false}
        onLoad={handleLoad}
        onReadyForDisplay={handleReadyForDisplay}
        onBuffer={({ isBuffering }) => setIsLoading(isBuffering)}
        onProgress={handleProgress}
        onEnd={handleEnd}
        onError={handleError}
      />

      <TouchableOpacity
        style={styles.videoCenterOverlay}
        onPress={togglePlayPause}
        activeOpacity={0.85}>
        {errorMessage ? (
          <Text style={styles.videoErrorText}>{errorMessage}</Text>
        ) : isLoading ? (
          <ActivityIndicator size="large" color={COLORS.white} />
        ) : isPaused ? (
          <View style={styles.videoPlayPauseCircle}>
            <Ionicons name="play" size={ms(28)} color={COLORS.white} />
          </View>
        ) : null}
      </TouchableOpacity>

      <View style={styles.videoControlsBar}>
        <TouchableOpacity
          style={styles.videoControlToggle}
          onPress={togglePlayPause}
          activeOpacity={0.8}>
          <Ionicons
            name={isPaused ? 'play' : 'pause'}
            size={ms(16)}
            color={COLORS.white}
          />
        </TouchableOpacity>

        <View style={styles.videoProgressTrack}>
          <View
            style={[
              styles.videoProgressFill,
              { width: `${progressPercent}%` },
            ]}
          />
        </View>

        <Text style={styles.videoTimeText}>
          {formatVideoTime(currentTime)} / {formatVideoTime(duration)}
        </Text>
      </View>
    </View>
  );
};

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
                resizeMode="cover"
              />
            </View>
          ) : attachment?.type === 'video' ? (
            <InlineVideoPlayer uri={attachment.uri} styles={styles} autoPlay />
          ) : (
            <View style={styles.previewFileBox}>
              <LinearGradient
                colors={[...COLORS.warmGradient]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.previewFileBadge}>
                <Ionicons
                  name="document-text-outline"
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
                resizeMode="cover"
              />
            </View>
          ) : attachment?.type === 'video' ? (
            <InlineVideoPlayer uri={attachment.uri} styles={styles} autoPlay />
          ) : (
            <View style={styles.previewFileBox}>
              <LinearGradient
                colors={[...COLORS.warmGradient]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.previewFileBadge}>
                <Ionicons
                  name="document-text-outline"
                  size={ms(28)}
                  color={COLORS.onGradient}
                />
              </LinearGradient>
              <Text style={styles.previewFileName} numberOfLines={2}>
                {attachment?.name}
              </Text>
              <Text style={styles.previewFileMeta}>
                {STRINGS.chat.attachmentDocument}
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
