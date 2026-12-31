import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  Keyboard,
  LogBox,
  Platform,
  StatusBar,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Bubble,
  BubbleProps,
  Chat,
  Composer,
  ComposerProps,
  EmojiGrid,
  EmojiKeyboardRenderProps,
  InputToolbar,
  InputToolbarProps,
  Send,
  SendProps,
} from '@kesha-antonov/react-native-chat';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import CommonBackground from '../customComponents/ScreenWrapper';
import { createChatStyles } from '../styles/ChatStyles';
import {
  AttachmentPickerModal,
  AttachmentPreviewModal,
  AttachmentViewerModal,
  CallModal,
} from '../utills/ChatModals';
import {
  CHAT_ICONS,
  CHAT_LIST_PROPS,
  CHAT_THEME,
  ChatAttachment,
  ChatBubbleAttachment,
  ChatHeader,
  ChatMessage,
  downloadAttachmentToFileManager,
  EMOJI_REGEX,
  formatFileSize,
  pickDocumentAttachment,
  pickMediaAttachment,
} from '../utills/chatHelpers';
import { COLORS } from '../utills/color/color';
import { ms, ws } from '../utills/measurements.design';
import { STRINGS } from '../utills/common/strings';
import { useWebRTCCall } from '../utills/useWebRTCCall';
import { Contact } from './HomeScreen';

export type { AttachmentType, ChatAttachment, ChatMessage } from '../utills/chatHelpers';

export interface ChatScreenProps {
  contact: Contact;
  userEmail?: string;
  onBack: () => void;
}

LogBox.ignoreLogs([
  '[Reanimated] Dependencies should only be used on the web',
]);

const ChatScreen: React.FC<ChatScreenProps> = ({
  contact,
  userEmail,
  onBack,
}) => {
  const styles = useMemo(() => createChatStyles(), []);
  const call = useWebRTCCall();

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      _id: 1,
      text: contact.lastMessage,
      createdAt: new Date(),
      user: { _id: 2, name: contact.name },
    },
  ]);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [pendingAttachment, setPendingAttachment] =
    useState<ChatAttachment | null>(null);
  const [viewingAttachment, setViewingAttachment] =
    useState<ChatAttachment | null>(null);
  const [caption, setCaption] = useState('');
  const closeEmojiRef = useRef<(() => void) | null>(null);
  const pendingPickerActionRef = useRef<(() => Promise<void>) | null>(null);
  const pendingDownloadRef = useRef<ChatAttachment | null>(null);

  const hideEmojiKeyboard = useCallback(() => {
    closeEmojiRef.current?.();
  }, []);

  const emojiKeyboardConfig = useMemo(
    () => ({
      renderEmojiKeyboard: ({
        onSelect,
        onBackspace,
        onClose,
        bottomInset,
      }: EmojiKeyboardRenderProps) => {
        closeEmojiRef.current = onClose;
        return (
          <EmojiGrid
            variant="keyboard"
            onSelect={onSelect}
            onBackspace={onBackspace}
            isRecentsEnabled
            isSearchEnabled
            bottomInset={bottomInset}
          />
        );
      },
    }),
    [],
  );

  const chatUser = useMemo(
    () => ({ _id: 1, name: userEmail || STRINGS.common.you }),
    [userEmail],
  );

  const timeTextStyle = useMemo(
    () => ({ left: styles.bubbleTimeLeft, right: styles.bubbleTimeRight }),
    [styles.bubbleTimeLeft, styles.bubbleTimeRight],
  );

  const onSend = useCallback((newMessages: ChatMessage[] = []) => {
    setMessages(prev =>
      Chat.append(
        prev,
        newMessages.map(msg => ({ ...msg, sent: true })),
      ),
    );
    Keyboard.dismiss();
  }, []);

  const runAfterPickerClose = useCallback((action: () => Promise<void>) => {
    if (Platform.OS === 'ios') {
      pendingPickerActionRef.current = action;
      setPickerVisible(false);
    } else {
      setPickerVisible(false);
      setTimeout(() => {
        action();
      }, 250);
    }
  }, []);

  const handlePickerDismiss = useCallback(() => {
    const action = pendingPickerActionRef.current;
    pendingPickerActionRef.current = null;
    action?.();
  }, []);

  const handlePickMedia = useCallback(
    (mediaType: 'photo' | 'video') => {
      runAfterPickerClose(async () => {
        const picked = await pickMediaAttachment(mediaType);
        if (picked) {
          setPendingAttachment(picked);
          setCaption('');
        }
      });
    },
    [runAfterPickerClose],
  );

  const handlePickDocument = useCallback(() => {
    runAfterPickerClose(async () => {
      const picked = await pickDocumentAttachment();
      if (picked) {
        setPendingAttachment(picked);
        setCaption('');
      }
    });
  }, [runAfterPickerClose]);

  const handleSendAttachment = useCallback(() => {
    if (!pendingAttachment) {
      return;
    }
    const newMessage: ChatMessage = {
      _id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      text: caption.trim(),
      createdAt: new Date(),
      user: chatUser,
      sent: true,
      attachment: pendingAttachment,
    };
    setMessages(prev => Chat.append(prev, [newMessage]));
    setPendingAttachment(null);
    setCaption('');
  }, [caption, chatUser, pendingAttachment]);

  const handleDownloadAttachment = useCallback((attachment: ChatAttachment) => {
    if (Platform.OS === 'ios') {
      pendingDownloadRef.current = attachment;
      setViewingAttachment(null);
    } else {
      setViewingAttachment(null);
      setTimeout(() => {
        downloadAttachmentToFileManager(attachment);
      }, 250);
    }
  }, []);

  const handleViewerDismiss = useCallback(() => {
    const attachment = pendingDownloadRef.current;
    pendingDownloadRef.current = null;
    if (attachment) {
      downloadAttachmentToFileManager(attachment);
    }
  }, []);

  const renderCustomView = useCallback(
    (props: BubbleProps<ChatMessage>) => {
      const attachment = props.currentMessage?.attachment;
      return attachment ? (
        <ChatBubbleAttachment
          attachment={attachment}
          styles={styles}
          onPress={setViewingAttachment}
        />
      ) : null;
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

  const handlePressMessage = useCallback(
    (_context?: unknown, message?: unknown) => {
      hideEmojiKeyboard();
      const chatMessage = message as ChatMessage | undefined;
      if (chatMessage?.attachment) {
        setViewingAttachment(chatMessage.attachment);
      }
    },
    [hideEmojiKeyboard],
  );

  const renderBubble = useCallback(
    (props: BubbleProps<ChatMessage>) => (
      <Bubble
        {...props}
        onPressMessage={handlePressMessage}
        renderCustomView={renderCustomView}
        renderTicks={renderTicks}
        wrapperStyle={{ left: styles.bubbleLeft, right: styles.bubbleRight }}
        textStyle={{ left: styles.bubbleTextLeft, right: styles.bubbleTextRight }}
      />
    ),
    [handlePressMessage, renderCustomView, renderTicks, styles],
  );

  const renderActions = useCallback(
    () => (
      <TouchableOpacity
        style={styles.plusButton}
        onPress={() => setPickerVisible(true)}
        activeOpacity={0.75}>
        <Ionicons name="add" size={ws(24)} color={COLORS.backgroundWhite} />
      </TouchableOpacity>
    ),
    [styles.plusButton],
  );

  const renderInputToolbar = useCallback(
    (props: InputToolbarProps<ChatMessage>) => (
      <InputToolbar
        {...props}
        containerStyle={styles.inputToolbar}
        primaryStyle={styles.inputPrimary}
      />
    ),
    [styles.inputPrimary, styles.inputToolbar],
  );

  const renderComposer = useCallback(
    (props: ComposerProps) => (
      <Composer
        {...props}
        textInputProps={{
          ...props.textInputProps,
          onPressIn: event => {
            hideEmojiKeyboard();
            props.textInputProps?.onPressIn?.(event);
          },
          onFocus: event => {
            hideEmojiKeyboard();
            props.textInputProps?.onFocus?.(event);
          },
          onChangeText: (text: string) => {
            const prevText = props.text ?? '';
            if (text.length > prevText.length) {
              const added = text.slice(prevText.length);
              if (EMOJI_REGEX.test(added) || EMOJI_REGEX.test(text.slice(-4))) {
                setTimeout(() => Keyboard.dismiss(), 0);
              }
            }
            props.textInputProps?.onChangeText?.(text);
          },
          style: styles.composerTextInput,
          placeholder: STRINGS.chat.composerPlaceholder,
          placeholderTextColor: COLORS.gray,
          selectionColor: COLORS.black,
          cursorColor: COLORS.black,
        }}
      />
    ),
    [hideEmojiKeyboard, styles.composerTextInput],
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
    [styles.sendButton, styles.sendContainer],
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <CommonBackground />

      <ChatHeader
        contact={contact}
        styles={styles}
        onBack={onBack}
        onAudioCall={() => call.startCall('audio')}
        onVideoCall={() => call.startCall('video')}
      />

      <View style={styles.chatContainer}>
        <Chat
          messages={messages}
          onSend={onSend}
          user={chatUser}
          enableKeyboardProvider={false}
          enableGestureHandlerRootView={false}
          colorScheme="dark"
          theme={CHAT_THEME}
          darkTheme={CHAT_THEME}
          icons={CHAT_ICONS}
          emojiKeyboard={emojiKeyboardConfig}
          onPressMessage={handlePressMessage}
          renderWallpaper={null}
          listProps={CHAT_LIST_PROPS}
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

      <AttachmentPickerModal
        visible={pickerVisible}
        styles={styles}
        onClose={() => setPickerVisible(false)}
        onDismiss={handlePickerDismiss}
        onPickPhoto={() => handlePickMedia('photo')}
        onPickVideo={() => handlePickMedia('video')}
        onPickDocument={handlePickDocument}
      />

      <AttachmentPreviewModal
        attachment={pendingAttachment}
        caption={caption}
        onChangeCaption={setCaption}
        formatFileSize={formatFileSize}
        styles={styles}
        onClose={() => setPendingAttachment(null)}
        onSend={handleSendAttachment}
      />

      <AttachmentViewerModal
        attachment={viewingAttachment}
        formatFileSize={formatFileSize}
        styles={styles}
        onClose={() => setViewingAttachment(null)}
        onDismiss={handleViewerDismiss}
        onDownload={handleDownloadAttachment}
      />

      <CallModal
        activeCallType={call.activeCallType}
        contactName={contact.name}
        contactInitials={contact.initials}
        callStatus={call.callStatus}
        localStream={call.localStream}
        remoteStream={call.remoteStream}
        isMuted={call.isMuted}
        isVideoOff={call.isVideoOff}
        styles={styles}
        onToggleMute={call.toggleMute}
        onToggleVideo={call.toggleVideo}
        onSwitchCamera={call.switchCamera}
        onEndCall={call.endCall}
      />
    </SafeAreaView>
  );
};

export default ChatScreen;
