import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Image,
  Keyboard,
  Modal,
  Pressable,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { pick, types as docTypes } from '@react-native-documents/picker';
import {
  Bubble,
  BubbleProps,
  Composer,
  ComposerProps,
  Chat,
  IMessage,
  InputToolbar,
  InputToolbarProps,
  Send,
  SendProps,
} from '@kesha-antonov/react-native-chat';
import { launchImageLibrary } from 'react-native-image-picker';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { MediaStream, RTCView } from 'react-native-webrtc';
import CommonBackground from '../customComponents/ScreenWrapper';
import { Contact } from './HomeScreen';
import { ms } from '../utills/measurements.design';
import { CallType, WebRTCChannel } from '../utills/webrtc';
import { createChatStyles } from '../styles/ChatStyles';
import { COLORS } from '../utills/color/color';

export type AttachmentType = 'image' | 'video' | 'document';

export interface ChatAttachment {
  type: AttachmentType;
  uri: string;
  name: string;
  mimeType?: string;
  size?: number;
}

export interface ChatMessage extends IMessage {
  attachment?: ChatAttachment;
}

export interface ChatScreenProps {
  contact: Contact;
  userEmail?: string;
  onBack: () => void;
}

const EMOJI_REGEX = /\p{Extended_Pictographic}/u;

const renderEmojiIcon = ({ size }: { color: string; size: number }) => (
  <Ionicons name="happy-outline" size={size + 2} color={COLORS.black} />
);

const renderKeyboardIcon = ({ size }: { color: string; size: number }) => (
  <Ionicons name="keypad-outline" size={size + 1} color={COLORS.black} />
);

const CHAT_ICONS = {
  emoji: renderEmojiIcon,
  keyboard: renderKeyboardIcon,
};

const formatFileSize = (bytes?: number) => {
  if (!bytes) {
    return '';
  }
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const ChatScreen: React.FC<ChatScreenProps> = ({
  contact,
  userEmail,
  onBack,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      _id: 1,
      text: contact.lastMessage,
      createdAt: new Date(),
      user: {
        _id: 2,
        name: contact.name,
      },
    },
  ]);

  // Attachment picker & preview state
  const [pickerVisible, setPickerVisible] = useState(false);
  const [pendingAttachment, setPendingAttachment] =
    useState<ChatAttachment | null>(null);
  const [caption, setCaption] = useState('');

  // WebRTC call state
  const webrtcRef = useRef<WebRTCChannel | null>(null);
  const [activeCallType, setActiveCallType] = useState<CallType | null>(null);
  const [callStatus, setCallStatus] = useState('Connecting...');
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const styles = useMemo(() => createChatStyles(), []);

  const chatTheme = useMemo(
    () => ({
      colors: {
        background: COLORS.transparent,
        accent: COLORS.customOrange,
        onAccent: COLORS.onGradient,
        incomingBubble: COLORS.bubbleLeftBg,
        outgoingBubble: COLORS.bubbleRightBg,
        incomingText: COLORS.white,
        outgoingText: COLORS.white,
        incomingMeta: COLORS.rememberText,
        outgoingMeta: COLORS.customOrange,
        senderName: COLORS.customOrange,
        ticksSent: COLORS.rememberText,
        ticksRead: COLORS.customOrange,
        separator: COLORS.glassBorderSoft,
        inputBackground: COLORS.inputRowBg,
        inputBarBackground: COLORS.transparent,
        inputFieldBorder: COLORS.glassBorder,
        inputText: COLORS.black,
        inputCursor: COLORS.black,
        placeholder: COLORS.gray,
        composerIcon: COLORS.black,
        dayPillBackground: COLORS.dayPillBg,
        dayPillText: COLORS.white,
        surface: COLORS.modalCardBg,
        incomingBubbleShadow: COLORS.transparent,
        outgoingBubbleShadow: COLORS.transparent,
      },
    }),
    [],
  );

  const chatUser = useMemo(
    () => ({
      _id: 1,
      name: userEmail || 'You',
    }),
    [userEmail],
  );

  const timeTextStyle = useMemo(
    () => ({
      left: styles.bubbleTimeLeft,
      right: styles.bubbleTimeRight,
    }),
    [styles.bubbleTimeLeft, styles.bubbleTimeRight],
  );

  useEffect(() => {
    return () => {
      webrtcRef.current?.cleanup();
    };
  }, []);

  const onSend = useCallback((newMessages: ChatMessage[] = []) => {
    const messagesWithStatus = newMessages.map(msg => ({
      ...msg,
      sent: true,
    }));
    setMessages(prev => Chat.append(prev, messagesWithStatus));
    Keyboard.dismiss();
  }, []);

  const handlePickMedia = useCallback(async (mediaType: 'photo' | 'video') => {
    setPickerVisible(false);
    try {
      const result = await launchImageLibrary({
        mediaType,
        selectionLimit: 1,
      });

      if (result.didCancel || !result.assets?.length) {
        return;
      }

      const asset = result.assets[0];
      if (!asset.uri) {
        return;
      }

      setPendingAttachment({
        type: mediaType === 'photo' ? 'image' : 'video',
        uri: asset.uri,
        name:
          asset.fileName ||
          (mediaType === 'photo' ? 'image.jpg' : 'video.mp4'),
        mimeType: asset.type,
        size: asset.fileSize,
      });
      setCaption('');
    } catch {
      Alert.alert(
        'Media Error',
        'Unable to pick media. Please check permissions and try again.',
      );
    }
  }, []);

  const handlePickDocument = useCallback(async () => {
    setPickerVisible(false);
    try {
      const [file] = await pick({
        type: [docTypes.allFiles],
      });

      if (!file?.uri) {
        return;
      }

      setPendingAttachment({
        type: 'document',
        uri: file.uri,
        name: file.name || 'document',
        mimeType: file.type || undefined,
        size: file.size || undefined,
      });
      setCaption('');
    } catch (error: any) {
      if (error?.code === 'OPERATION_CANCELED') {
        return;
      }
      Alert.alert('Document Error', 'Unable to pick document.');
    }
  }, []);

  const handleSendAttachment = useCallback(() => {
    if (!pendingAttachment) {
      return;
    }

    const newMessage: ChatMessage = {
      _id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text: caption.trim(),
      createdAt: new Date(),
      user: {
        _id: 1,
        name: userEmail || 'You',
      },
      sent: true,
      attachment: pendingAttachment,
    };

    setMessages(previousMessages =>
      Chat.append(previousMessages, [newMessage]),
    );
    setPendingAttachment(null);
    setCaption('');
  }, [caption, pendingAttachment, userEmail]);

  const handleStartCall = useCallback(async (type: CallType) => {
    try {
      setActiveCallType(type);
      setCallStatus('Initializing WebRTC channel...');
      setIsMuted(false);
      setIsVideoOff(false);

      const channel = new WebRTCChannel({
        onLocalStream: stream => setLocalStream(stream),
        onRemoteStream: stream => setRemoteStream(stream),
        onConnectionStateChange: state => {
          setCallStatus(state.charAt(0).toUpperCase() + state.slice(1));
        },
      });
      webrtcRef.current = channel;

      await channel.startCall(type);
      setCallStatus('Waiting for peer...');
    } catch {
      setActiveCallType(null);
      Alert.alert(
        'Call Error',
        'Could not start WebRTC call. Please verify camera/microphone permissions.',
      );
    }
  }, []);

  const handleEndCall = useCallback(() => {
    webrtcRef.current?.cleanup();
    webrtcRef.current = null;
    setActiveCallType(null);
    setLocalStream(null);
    setRemoteStream(null);
    setIsMuted(false);
    setIsVideoOff(false);
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted(prev => {
      const next = !prev;
      webrtcRef.current?.toggleMute(next);
      return next;
    });
  }, []);

  const handleToggleVideo = useCallback(() => {
    setIsVideoOff(prev => {
      const next = !prev;
      webrtcRef.current?.toggleVideo(next);
      return next;
    });
  }, []);

  const handleSwitchCamera = useCallback(() => {
    webrtcRef.current?.switchCamera();
  }, []);

  const renderCustomView = useCallback(
    (props: BubbleProps<ChatMessage>) => {
      const attachment = props.currentMessage?.attachment;
      if (!attachment) {
        return null;
      }

      if (attachment.type === 'image') {
        return (
          <View style={styles.bubbleAttachmentWrapper}>
            <Image
              source={{ uri: attachment.uri }}
              style={styles.bubbleImage}
              resizeMode="cover"
            />
          </View>
        );
      }

      return (
        <View style={styles.bubbleAttachmentWrapper}>
          <View style={styles.bubbleFileCard}>
            <View style={styles.bubbleFileBadge}>
              <Ionicons
                name={
                  attachment.type === 'video'
                    ? 'videocam-outline'
                    : 'document-text-outline'
                }
                size={ms(20)}
                color={COLORS.customOrange}
              />
            </View>
            <View style={styles.bubbleFileInfo}>
              <Text style={styles.bubbleFileName} numberOfLines={1}>
                {attachment.name}
              </Text>
              <Text style={styles.bubbleFileMeta} numberOfLines={1}>
                {attachment.type === 'video' ? 'Video' : 'Document'}
                {attachment.size ? ` • ${formatFileSize(attachment.size)}` : ''}
              </Text>
            </View>
          </View>
        </View>
      );
    },
    [styles],
  );

  const renderTicks = useCallback(
    (currentMessage: ChatMessage) => {
      if (currentMessage.user._id !== 1) {
        return null;
      }

      const isReceived = Boolean(currentMessage.received);
      return (
        <View style={styles.tickContainer}>
          <Ionicons
            name={isReceived ? 'checkmark-done' : 'checkmark'}
            size={ms(14)}
            color={isReceived ? COLORS.accent : COLORS.customOrange}
          />
        </View>
      );
    },
    [styles.tickContainer],
  );

  const renderBubble = useCallback(
    (props: BubbleProps<ChatMessage>) => (
      <Bubble
        {...props}
        renderCustomView={renderCustomView}
        renderTicks={renderTicks}
        wrapperStyle={{
          left: styles.bubbleLeft,
          right: styles.bubbleRight,
        }}
        textStyle={{
          left: styles.bubbleTextLeft,
          right: styles.bubbleTextRight,
        }}
      />
    ),
    [renderCustomView, renderTicks, styles],
  );

  const renderActions = useCallback(
    () => (
      <TouchableOpacity
        style={styles.plusButton}
        onPress={() => setPickerVisible(true)}
        activeOpacity={0.75}>
        <Ionicons name="add" size={ms(22)} color={COLORS.customOrange} />
      </TouchableOpacity>
    ),
    [styles],
  );

  const renderInputToolbar = useCallback(
    (props: InputToolbarProps<ChatMessage>) => (
      <InputToolbar
        {...props}
        containerStyle={styles.inputToolbar}
        primaryStyle={styles.inputPrimary}
      />
    ),
    [styles],
  );

  const renderComposer = useCallback(
    (props: ComposerProps) => (
      <Composer
        {...props}
        textInputProps={{
          ...props.textInputProps,
          onChangeText: (text: string) => {
            const prevText = props.text ?? '';

            if (text.length > prevText.length) {
              const added = text.slice(prevText.length);
              if (
                EMOJI_REGEX.test(added) ||
                EMOJI_REGEX.test(text.slice(-4))
              ) {
                setTimeout(() => Keyboard.dismiss(), 0);
              }
            }

            props.textInputProps?.onChangeText?.(text);
          },
          style: styles.composerTextInput,
          placeholder: 'Type a message...',
          placeholderTextColor: COLORS.gray,
          selectionColor: COLORS.black,
          cursorColor: COLORS.black,
        }}
      />
    ),
    [styles],
  );

  const renderSend = useCallback(
    (props: SendProps<ChatMessage>) => (
      <Send {...props} containerStyle={styles.sendContainer}>
        <LinearGradient
          colors={[...COLORS.warmGradient]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.sendButton}>
          <Ionicons name="send" size={ms(16)} color={COLORS.onGradient} />
        </LinearGradient>
      </Send>
    ),
    [styles],
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <CommonBackground />

      {/* Dark Glass Header (matching HomeScreen / ProfileScreen) */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity
            style={styles.headerBackButton}
            onPress={onBack}
            activeOpacity={0.75}>
            <Ionicons
              name="arrow-back"
              size={ms(20)}
              color={COLORS.customOrange}
            />
          </TouchableOpacity>

          <View style={styles.headerAvatarWrapper}>
            <LinearGradient
              colors={[...COLORS.warmGradient]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.headerAvatar}>
              <Text style={styles.headerAvatarText}>{contact.initials}</Text>
            </LinearGradient>
            {contact.isOnline && <View style={styles.headerOnlineDot} />}
          </View>

          <View style={styles.headerTitleBlock}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {contact.name}
            </Text>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              {contact.status}
            </Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity
            style={styles.callIconButton}
            onPress={() => handleStartCall('audio')}
            activeOpacity={0.75}>
            <Ionicons
              name="call-outline"
              size={ms(20)}
              color={COLORS.customOrange}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.callIconButton}
            onPress={() => handleStartCall('video')}
            activeOpacity={0.75}>
            <Ionicons
              name="videocam-outline"
              size={ms(20)}
              color={COLORS.customOrange}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Chat */}
      <View style={styles.chatContainer}>
        <Chat
          messages={messages}
          onSend={onSend}
          user={chatUser}
          enableKeyboardProvider={false}
          enableGestureHandlerRootView={false}
          colorScheme="dark"
          theme={chatTheme}
          darkTheme={chatTheme}
          icons={CHAT_ICONS}
          renderWallpaper={null}
          messagesContainerStyle={styles.messagesContainer}
          timeTextStyle={timeTextStyle}
          renderActions={renderActions}
          renderBubble={renderBubble}
          renderInputToolbar={renderInputToolbar}
          renderComposer={renderComposer}
          renderSend={renderSend}
          isSendButtonAlwaysVisible
        />
      </View>

      {/* Attachment Picker Sheet Modal */}
      <Modal
        visible={pickerVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setPickerVisible(false)}>
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setPickerVisible(false)}>
          <Pressable style={styles.pickerSheetWrapper} onPress={() => {}}>
            <CommonBackground />
            <View style={styles.pickerSheet}>
              <Text style={styles.pickerTitle}>Share Attachment</Text>
              <View style={styles.pickerOptionRow}>
                <TouchableOpacity
                  style={styles.pickerOption}
                  onPress={() => handlePickMedia('photo')}
                  activeOpacity={0.8}>
                  <View style={styles.pickerOptionBadge}>
                    <Ionicons
                      name="image-outline"
                      size={ms(22)}
                      color={COLORS.customOrange}
                    />
                  </View>
                  <Text style={styles.pickerOptionLabel}>Image</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.pickerOption}
                  onPress={() => handlePickMedia('video')}
                  activeOpacity={0.8}>
                  <View style={styles.pickerOptionBadge}>
                    <Ionicons
                      name="videocam-outline"
                      size={ms(22)}
                      color={COLORS.customOrange}
                    />
                  </View>
                  <Text style={styles.pickerOptionLabel}>Video</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.pickerOption}
                  onPress={handlePickDocument}
                  activeOpacity={0.8}>
                  <View style={styles.pickerOptionBadge}>
                    <Ionicons
                      name="document-text-outline"
                      size={ms(22)}
                      color={COLORS.customOrange}
                    />
                  </View>
                  <Text style={styles.pickerOptionLabel}>Document</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.pickerCancelBtn}
                onPress={() => setPickerVisible(false)}
                activeOpacity={0.75}>
                <Text style={styles.pickerCancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Selected File Preview Modal */}
      <Modal
        visible={!!pendingAttachment}
        transparent
        animationType="fade"
        onRequestClose={() => setPendingAttachment(null)}>
        <Pressable
          style={styles.previewBackdrop}
          onPress={() => setPendingAttachment(null)}>
          <Pressable style={styles.previewCardWrapper} onPress={() => {}}>
            <CommonBackground />
            <View style={styles.previewCard}>
              <View style={styles.previewHeader}>
                <Text style={styles.previewTitle}>Send Attachment</Text>
                <TouchableOpacity
                  style={styles.previewCloseBtn}
                  onPress={() => setPendingAttachment(null)}
                  activeOpacity={0.75}>
                  <Ionicons
                    name="close"
                    size={ms(20)}
                    color={COLORS.customOrange}
                  />
                </TouchableOpacity>
              </View>

              {pendingAttachment?.type === 'image' ? (
                <Image
                  source={{ uri: pendingAttachment.uri }}
                  style={styles.previewImage}
                  resizeMode="contain"
                />
              ) : (
                <View style={styles.previewFileBox}>
                  <LinearGradient
                    colors={[...COLORS.warmGradient]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.previewFileBadge}>
                    <Ionicons
                      name={
                        pendingAttachment?.type === 'video'
                          ? 'videocam-outline'
                          : 'document-text-outline'
                      }
                      size={ms(28)}
                      color={COLORS.onGradient}
                    />
                  </LinearGradient>
                  <Text style={styles.previewFileName} numberOfLines={2}>
                    {pendingAttachment?.name}
                  </Text>
                  {!!pendingAttachment?.size && (
                    <Text style={styles.previewFileMeta}>
                      {formatFileSize(pendingAttachment.size)}
                    </Text>
                  )}
                </View>
              )}

              <TextInput
                style={styles.previewCaptionInput}
                placeholder="Add a caption (optional)..."
                placeholderTextColor={COLORS.placeholder}
                value={caption}
                onChangeText={setCaption}
              />

              <View style={styles.previewActions}>
                <TouchableOpacity
                  style={styles.previewCancelButton}
                  onPress={() => setPendingAttachment(null)}
                  activeOpacity={0.75}>
                  <Text style={styles.previewCancelButtonText}>Cancel</Text>
                </TouchableOpacity>

                <LinearGradient
                  colors={[...COLORS.warmGradient]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.previewSendGradient}>
                  <TouchableOpacity
                    style={styles.previewSendButton}
                    onPress={handleSendAttachment}
                    activeOpacity={0.85}>
                    <Text style={styles.previewSendButtonText}>Send</Text>
                  </TouchableOpacity>
                </LinearGradient>
              </View>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* WebRTC Audio / Video Call Modal */}
      <Modal
        visible={!!activeCallType}
        animationType="slide"
        onRequestClose={handleEndCall}>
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
            <Text style={styles.callTitle}>{contact.name}</Text>
            <Text style={styles.callStatus}>{callStatus}</Text>
          </View>

          {activeCallType === 'audio' && (
            <View style={styles.audioAvatarWrapper}>
              <LinearGradient
                colors={[...COLORS.warmGradient]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.audioAvatarCircle}>
                <Text style={styles.audioAvatarText}>{contact.initials}</Text>
              </LinearGradient>
            </View>
          )}

          <View style={styles.callControlsRow}>
            <TouchableOpacity
              style={[
                styles.callControlBtn,
                isMuted && styles.callControlBtnActive,
              ]}
              onPress={handleToggleMute}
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
                  onPress={handleToggleVideo}
                  activeOpacity={0.8}>
                  <Ionicons
                    name={isVideoOff ? 'videocam-off' : 'videocam'}
                    size={ms(24)}
                    color={isVideoOff ? COLORS.onGradient : COLORS.white}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.callControlBtn}
                  onPress={handleSwitchCamera}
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
              onPress={handleEndCall}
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
    </SafeAreaView>
  );
};

export default ChatScreen;
