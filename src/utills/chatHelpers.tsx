import React from 'react';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import { pick, types as docTypes } from '@react-native-documents/picker';
import { IMessage } from '@kesha-antonov/react-native-chat';
import { launchImageLibrary } from 'react-native-image-picker';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Contact } from '../screens/HomeScreen';
import { createChatStyles } from '../styles/ChatStyles';
import { COLORS } from './color/color';
import { ms } from './measurements.design';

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

export type ChatStyles = ReturnType<typeof createChatStyles>;

export const EMOJI_REGEX = /\p{Extended_Pictographic}/u;

export const CHAT_LIST_PROPS = {
  recycleItems: false,
};

const renderEmojiIcon = ({ size }: { color: string; size: number }) => (
  <Ionicons name="happy-outline" size={size + 2} color={COLORS.black} />
);

const renderKeyboardIcon = ({ size }: { color: string; size: number }) => (
  <Ionicons name="keypad-outline" size={size + 1} color={COLORS.black} />
);

export const CHAT_ICONS = {
  emoji: renderEmojiIcon,
  keyboard: renderKeyboardIcon,
};

export const CHAT_THEME = {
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
};

export const formatFileSize = (bytes?: number): string => {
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

export const pickMediaAttachment = async (
  mediaType: 'photo' | 'video',
): Promise<ChatAttachment | null> => {
  try {
    const result = await launchImageLibrary({
      mediaType,
      selectionLimit: 1,
    });
    const asset = result.assets?.[0];
    if (result.didCancel || !asset?.uri) {
      return null;
    }
    return {
      type: mediaType === 'photo' ? 'image' : 'video',
      uri: asset.uri,
      name:
        asset.fileName ||
        (mediaType === 'photo' ? 'image.jpg' : 'video.mp4'),
      mimeType: asset.type,
      size: asset.fileSize,
    };
  } catch {
    Alert.alert(
      'Media Error',
      'Unable to pick media. Please check permissions and try again.',
    );
    return null;
  }
};

export const pickDocumentAttachment =
  async (): Promise<ChatAttachment | null> => {
    try {
      const [file] = await pick({ type: [docTypes.allFiles] });
      if (!file?.uri) {
        return null;
      }
      return {
        type: 'document',
        uri: file.uri,
        name: file.name || 'document',
        mimeType: file.type || undefined,
        size: file.size || undefined,
      };
    } catch (error: any) {
      if (error?.code !== 'OPERATION_CANCELED') {
        Alert.alert('Document Error', 'Unable to pick document.');
      }
      return null;
    }
  };

export const ChatHeader: React.FC<{
  contact: Contact;
  styles: ChatStyles;
  onBack: () => void;
  onAudioCall: () => void;
  onVideoCall: () => void;
}> = ({ contact, styles, onBack, onAudioCall, onVideoCall }) => (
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
        onPress={onAudioCall}
        activeOpacity={0.75}>
        <Ionicons
          name="call-outline"
          size={ms(20)}
          color={COLORS.customOrange}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.callIconButton}
        onPress={onVideoCall}
        activeOpacity={0.75}>
        <Ionicons
          name="videocam-outline"
          size={ms(20)}
          color={COLORS.customOrange}
        />
      </TouchableOpacity>
    </View>
  </View>
);

export const ChatBubbleAttachment: React.FC<{
  attachment: ChatAttachment;
  styles: ChatStyles;
}> = ({ attachment, styles }) => {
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
};
