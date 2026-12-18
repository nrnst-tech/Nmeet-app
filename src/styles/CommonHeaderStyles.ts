import { StyleSheet, Platform } from 'react-native';
import { hs, ms, ws } from '../utills/measurements.design';
import { FONTS } from './fonts';
import { COLORS } from '../utills/color/color';

export const styles = () =>
  StyleSheet.create({
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: ws(14),
      paddingVertical: hs(12),
      backgroundColor: COLORS.surface,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.border,
      ...Platform.select({
        ios: {
          shadowColor: COLORS.textPrimary,
          shadowOffset: { width: 0, height: hs(2) },
          shadowOpacity: 0.05,
          shadowRadius: ms(6),
        },
        android: {
          elevation: 2,
        },
      }),
    },
    leftSection: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      marginRight: ws(8),
    },
    backButton: {
      width: ws(36),
      height: ws(36),
      borderRadius: ms(10),
      backgroundColor: COLORS.background,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: ws(10),
    },
    avatarWrapper: {
      position: 'relative',
      marginRight: ws(10),
    },
    avatar: {
      width: ws(38),
      height: ws(38),
      borderRadius: ms(12),
      backgroundColor: COLORS.primary,
      justifyContent: 'center',
      alignItems: 'center',
    },
    avatarText: {
      fontSize: ms(15),
      fontFamily: FONTS.bold,
      color: COLORS.white,
    },
    onlineDot: {
      position: 'absolute',
      bottom: hs(-1),
      right: ws(-1),
      width: ws(11),
      height: ws(11),
      borderRadius: ms(5.5),
      backgroundColor: COLORS.accent,
      borderWidth: 2,
      borderColor: COLORS.surface,
    },
    titleContainer: {
      flex: 1,
    },
    title: {
      fontSize: ms(16),
      fontFamily: FONTS.bold,
      color: COLORS.textPrimary,
    },
    subtitle: {
      fontSize: ms(12),
      fontFamily: FONTS.regular,
      color: COLORS.textSecondary,
      marginTop: hs(1),
    },
    rightSection: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: ws(8),
    },
    hitSlop: {
      top: hs(8),
      bottom: hs(8),
      left: ws(8),
      right: ws(8),
    }
  });
export default styles;
