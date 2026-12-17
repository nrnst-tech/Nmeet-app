import { StyleSheet, Platform } from 'react-native';
import { hs, ms, ws } from '../utills/measurements.design';
import { FONTS } from './fonts';
import { COLORS } from '../utills/color/color';

export const createLoginStyles = () =>
  StyleSheet.create({
    safeContainer: {
      flex: 1,
      backgroundColor: COLORS.background,
    },
    flex: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: ws(24),
      paddingTop: hs(28),
      paddingBottom: hs(32),
      justifyContent: 'space-between',
    },
    mainView: {
      flex: ws(1),
      justifyContent: 'center'
    },
    brandSection: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: hs(12),
      marginBottom: hs(28),
    },
    logoWrapper: {
      width: ws(72),
      height: ws(72),
      borderRadius: ms(22),
      backgroundColor: COLORS.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: hs(16),
      ...Platform.select({
        ios: {
          shadowColor: COLORS.primary,
          shadowOffset: { width: 0, height: hs(8) },
          shadowOpacity: 0.28,
          shadowRadius: ms(14),
        },
        android: {
          elevation: 8,
        },
      }),
    },
    chatBubbleOuter: {
      width: ws(36),
      height: hs(28),
      borderRadius: ms(10),
      backgroundColor: COLORS.white,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: ws(4),
    },
    chatBubbleDot: {
      width: ws(5),
      height: ws(5),
      borderRadius: ms(2.5),
      backgroundColor: COLORS.primary,
    },
    chatBubbleTail: {
      position: 'absolute',
      bottom: hs(16),
      left: ws(20),
      width: ws(10),
      height: ws(10),
      backgroundColor: COLORS.white,
      transform: [{ rotate: '45deg' }],
      borderRadius: ms(2),
    },
    onlineBadge: {
      position: 'absolute',
      top: hs(-2),
      right: ws(-2),
      width: ws(16),
      height: ws(16),
      borderRadius: ms(8),
      backgroundColor: COLORS.accent,
      borderWidth: 2.5,
      borderColor: COLORS.background,
    },
    appName: {
      fontSize: ms(28),
      fontFamily: FONTS.extraBold,
      color: COLORS.textPrimary,
      letterSpacing: -0.5,
    },
    tagline: {
      fontSize: ms(14),
      fontFamily: FONTS.regular,
      color: COLORS.textSecondary,
      marginTop: hs(6),
      textAlign: 'center',
    },
    card: {
      backgroundColor: COLORS.surface,
      borderRadius: ms(20),
      padding: ms(22),
      borderWidth: 1,
      borderColor: COLORS.border,
      ...Platform.select({
        ios: {
          shadowColor: COLORS.textPrimary,
          shadowOffset: { width: 0, height: hs(4) },
          shadowOpacity: 0.06,
          shadowRadius: ms(12),
        },
        android: {
          elevation: 3,
        },
      }),
    },
    fieldGroup: {
      marginBottom: hs(16),
    },
    label: {
      fontSize: ms(13),
      fontFamily: FONTS.semiBold,
      color: COLORS.textPrimary,
      marginBottom: hs(8),
    },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1.5,
      borderColor: COLORS.border,
      borderRadius: ms(12),
      backgroundColor: COLORS.background,
      height: hs(50),
      paddingHorizontal: ws(14),
    },
    inputRowFocused: {
      borderColor: COLORS.borderFocused,
      backgroundColor: COLORS.surface,
    },
    inputRowError: {
      borderColor: COLORS.error,
      backgroundColor: COLORS.errorBg,
    },
    textInput: {
      flex: 1,
      fontSize: ms(15),
      fontFamily: FONTS.regular,
      color: COLORS.textPrimary,
      paddingVertical: 0,
    },
    togglePasswordBtn: {
      paddingLeft: ws(10),
      paddingVertical: hs(4),
    },
    togglePasswordText: {
      fontSize: ms(13),
      fontFamily: FONTS.semiBold,
      color: COLORS.primary,
    },
    errorText: {
      fontSize: ms(12),
      fontFamily: FONTS.regular,
      color: COLORS.error,
      marginTop: hs(6),
      marginLeft: ws(2),
    },
    forgotRow: {
      alignSelf: 'flex-end',
      marginTop: hs(-4),
      marginBottom: hs(18),
    },
    forgotText: {
      fontSize: ms(13),
      fontFamily: FONTS.semiBold,
      color: COLORS.primary,
    },
    primaryButton: {
      height: hs(52),
      borderRadius: ms(14),
      backgroundColor: COLORS.primary,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: hs(4),
      ...Platform.select({
        ios: {
          shadowColor: COLORS.primary,
          shadowOffset: { width: 0, height: hs(6) },
          shadowOpacity: 0.25,
          shadowRadius: ms(10),
        },
        android: {
          elevation: 4,
        },
      }),
    },
    primaryButtonDisabled: {
      opacity: 0.65,
    },
    primaryButtonText: {
      fontSize: ms(16),
      fontFamily: FONTS.bold,
      color: COLORS.white,
      letterSpacing: 0.2,
    },
    footer: {
      marginTop: hs(24),
      alignItems: 'center',
    },
    registerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: hs(14),
    },
    registerPromptText: {
      fontSize: ms(14),
      fontFamily: FONTS.regular,
      color: COLORS.textSecondary,
    },
    registerLinkText: {
      fontSize: ms(14),
      fontFamily: FONTS.bold,
      color: COLORS.primary,
      marginLeft: ws(5),
    },
    encryptionNote: {
      fontSize: ms(12),
      fontFamily: FONTS.regular,
      color: COLORS.textMuted,
      textAlign: 'center',
    },
    passwordLoginHitSlop: {
      top: hs(8),
      bottom: hs(8),
      left: ws(8),
      right: ws(8)
    },
    accountCreationHitSlop: {
      top: hs(12),
      bottom: hs(12),
      left: ws(12),
      right: ws(12)
    }
  });
