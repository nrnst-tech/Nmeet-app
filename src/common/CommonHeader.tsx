import React, { useMemo } from 'react';
import { StatusBar, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { ms } from '../utills/measurements.design';
import CommonHeaderStyles from '../styles/CommonHeaderStyles';
import { COLORS } from '../utills/color/color';

export interface CommonHeaderProps {
  title: string;
  subtitle?: string;
  avatarText?: string;
  isOnline?: boolean;
  showBack?: boolean;
  onBackPress?: () => void;
  rightContent?: React.ReactNode;

}

const CommonHeader: React.FC<CommonHeaderProps> = ({
  title,
  subtitle,
  avatarText,
  isOnline,
  showBack = false,
  onBackPress,
  rightContent,
}) => {
  const styles = CommonHeaderStyles();
  return (

    <View style={styles.header}>
      <View style={styles.leftSection}>
        {showBack && onBackPress && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBackPress}
            activeOpacity={0.75}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons
              name="chevron-back"
              size={ms(22)}
              color={COLORS.textPrimary}
            />
          </TouchableOpacity>
        )}

        {!!avatarText && (
          <View style={styles.avatarWrapper}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{avatarText}</Text>
            </View>
            {isOnline && <View style={styles.onlineDot} />}
          </View>
        )}

        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {!!subtitle && (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>

      {!!rightContent && (
        <View style={styles.rightSection}>{rightContent}</View>
      )}
    </View>
  );
};

export default CommonHeader;
