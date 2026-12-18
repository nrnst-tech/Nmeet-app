import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Image,
  Keyboard,
  Modal,
  Platform,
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
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { MediaStream, RTCView } from 'react-native-webrtc';
import CommonHeader from '../common/CommonHeader';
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
  const insets = useSafeAreaInsets();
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
  const styles = createChatStyles();

  useEffect(() => {
    return () => {
      webrtcRef.current?.cleanup();
    };
  }, []);

  const EMOJI_REGEX = /\p{Extended_Pictographic}/u;
  const countEmojis = (text: string) => (text.match(EMOJI_REGEX) || []).length;

  const prevEmojiCountRef = useRef(0);

  const handleTextChange = useCallback((text: string) => {
    const count = countEmojis(text);
    if (count > prevEmojiCountRef.current) {
      Keyboard.dismiss(); // an emoji was just added
    }
    prevEmojiCountRef.current = count;
  }, []);

  const onSend = useCallback((newMessages: ChatMessage[] = []) => {
    setMessages(prev => Chat.append(prev, newMessages));
    prevEmojiCountRef.current = 0;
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
    } catch (error) {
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
    } catch (error) {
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

  const renderCustomView = useCallback((props: BubbleProps<ChatMessage>) => {
    const attachment = props.currentMessage?.attachment;
    if (!attachment) {
      return null;
    }

    const isLeft = props.position === 'left';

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
      <SafeAreaView style={styles.bubbleAttachmentWrapper}>
        <View
          style={[
            styles.bubbleFileCard,
            isLeft && styles.bubbleFileCardLeft,
          ]}>
          <View style={styles.bubbleFileBadge}>
            <Ionicons
              name={
                attachment.type === 'video'
                  ? 'videocam-outline'
                  : 'document-text-outline'
              }
              size={ms(20)}
              color={COLORS.white}
            />
          </View>
          <View style={styles.bubbleFileInfo}>
            <Text
              style={[
                styles.bubbleFileName,
                isLeft && styles.bubbleFileNameLeft,
              ]}
              numberOfLines={1}>
              {attachment.name}
            </Text>
            <Text
              style={[
                styles.bubbleFileMeta,
                isLeft && styles.bubbleFileMetaLeft,
              ]}
              numberOfLines={1}>
              {attachment.type === 'video' ? 'Video' : 'Document'}
              {attachment.size ? ` • ${formatFileSize(attachment.size)}` : ''}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }, []);

  const renderBubble = useCallback(
    (props: BubbleProps<ChatMessage>) => (
      <Bubble
        {...props}
        renderCustomView={renderCustomView}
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
    [renderCustomView],
  );

  const renderActions = useCallback(
    () => (
      <TouchableOpacity
        style={styles.plusButton}
        onPress={() => setPickerVisible(true)}
        activeOpacity={0.75}>
        <Ionicons name="add" size={ms(22)} color={COLORS.primary} />
      </TouchableOpacity>
    ),
    [],
  );

  const renderInputToolbar = useCallback(
    (props: InputToolbarProps<ChatMessage>) => (
      <InputToolbar
        {...props}
        containerStyle={styles.inputToolbar}
        primaryStyle={styles.inputPrimary}
      />
    ),
    [],
  );

  const renderComposer = useCallback(
    (props: ComposerProps) => (
      <Composer
        {...props}
        textInputProps={{
          ...props.textInputProps,
          onChangeText: (text: string) => {
            const prevText = props.text ?? '';

            // Text grew and the newly added part contains an emoji
            if (text.length > prevText.length) {
              const added = text.slice(prevText.length);
              if (EMOJI_REGEX.test(added) || EMOJI_REGEX.test(text.slice(-4))) {
                // setTimeout lets the keyboard finish committing the emoji first
                setTimeout(() => Keyboard.dismiss(), 0);
              }
            }

            props.textInputProps?.onChangeText?.(text); // keep the library's handler
          },
          style: styles.composerTextInput,
          placeholder: 'Type a message...',
          placeholderTextColor: COLORS.textMuted,
        }}
      />
    ),
    [],
  );

  const renderSend = useCallback(
    (props: SendProps<ChatMessage>) => (
      <Send {...props} containerStyle={styles.sendContainer}>
        <View style={styles.sendButton}>
          <Ionicons name="send" size={ms(17)} color={COLORS.white} />
        </View>
      </Send>
    ),
    [],
  );

  const statusBarHeight = Math.max(
    insets.top,
    Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0,
  );

  return (
    <View style={{
      flex: 1,
      paddingTop: statusBarHeight,
      backgroundColor: COLORS.white,
    }}>

      <CommonHeader
        title={contact.name}
        subtitle={contact.status}
        avatarText={contact.initials}
        isOnline={contact.isOnline}
        showBack
        onBackPress={onBack}
        rightContent={
          <>
            <TouchableOpacity
              style={styles.callIconButton}
              onPress={() => handleStartCall('audio')}
              activeOpacity={0.75}>
              <Ionicons
                name="call-outline"
                size={ms(20)}
                color={COLORS.primary}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.callIconButton}
              onPress={() => handleStartCall('video')}
              activeOpacity={0.75}>
              <Ionicons
                name="videocam-outline"
                size={ms(20)}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          </>
        }
      />

      {/*  Chat */}
      <View style={styles.chatContainer}>
        <Chat
          messages={messages}
          onSend={onSend}
          user={{
            _id: 1,
            name: userEmail || 'You',
          }}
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
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setPickerVisible(false)}>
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
                    color={COLORS.primary}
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
                    color={COLORS.primary}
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
                    color={COLORS.primary}
                  />
                </View>
                <Text style={styles.pickerOptionLabel}>Document</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.pickerCancelBtn}
              onPress={() => setPickerVisible(false)}>
              <Text style={styles.pickerCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Selected File Preview Modal */}
      <Modal
        visible={!!pendingAttachment}
        transparent
        animationType="fade"
        onRequestClose={() => setPendingAttachment(null)}>
        <View style={styles.previewBackdrop}>
          <View style={styles.previewCard}>
            <View style={styles.previewHeader}>
              <Text style={styles.previewTitle}>Send Attachment</Text>
              <TouchableOpacity onPress={() => setPendingAttachment(null)}>
                <Ionicons
                  name="close"
                  size={ms(22)}
                  color={COLORS.textSecondary}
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
                <View style={styles.previewFileBadge}>
                  <Ionicons
                    name={
                      pendingAttachment?.type === 'video'
                        ? 'videocam-outline'
                        : 'document-text-outline'
                    }
                    size={ms(28)}
                    color={COLORS.white}
                  />
                </View>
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
              placeholderTextColor={COLORS.textMuted}
              value={caption}
              onChangeText={setCaption}
            />

            <View style={styles.previewActions}>
              <TouchableOpacity
                style={styles.previewCancelButton}
                onPress={() => setPendingAttachment(null)}>
                <Text style={styles.previewCancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.previewSendButton}
                onPress={handleSendAttachment}>
                <Text style={styles.previewSendButtonText}>Send</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* WebRTC Audio / Video Call Modal */}
      <Modal
        visible={!!activeCallType}
        animationType="slide"
        onRequestClose={handleEndCall}>
        <View style={styles.callContainer}>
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
              <View style={styles.audioAvatarCircle}>
                <Text style={styles.audioAvatarText}>{contact.initials}</Text>
              </View>
            </View>
          )}

          <View style={styles.callControlsRow}>
            <TouchableOpacity
              style={[
                styles.callControlBtn,
                isMuted && styles.callControlBtnActive,
              ]}
              onPress={handleToggleMute}>
              <Ionicons
                name={isMuted ? 'mic-off' : 'mic'}
                size={ms(24)}
                color={COLORS.white}
              />
            </TouchableOpacity>

            {activeCallType === 'video' && (
              <>
                <TouchableOpacity
                  style={[
                    styles.callControlBtn,
                    isVideoOff && styles.callControlBtnActive,
                  ]}
                  onPress={handleToggleVideo}>
                  <Ionicons
                    name={isVideoOff ? 'videocam-off' : 'videocam'}
                    size={ms(24)}
                    color={COLORS.white}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.callControlBtn}
                  onPress={handleSwitchCamera}>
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
              onPress={handleEndCall}>
              <Ionicons
                name="call"
                size={ms(24)}
                color={COLORS.white}
                style={{ transform: [{ rotate: '135deg' }] }}
              />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ChatScreen;
