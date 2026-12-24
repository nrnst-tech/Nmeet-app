import { StyleSheet, Platform } from 'react-native';
import { hs, ms, ws } from '../utills/measurements.design';
import { FONTS } from './fonts';
import { COLORS } from '../utills/color/color';

const createRegisterStyles = () => {
  return StyleSheet.create({
    container: {
      flex: ws(1),
      backgroundColor: COLORS.background, // CommonBackground draws over this
    },

    flex: {
      flex: ws(1),
    },

    scrollContent: {
      flexGrow: ws(1),
      paddingHorizontal: ws(24),
      paddingTop: hs(24),
      paddingBottom: hs(32),
      justifyContent: 'space-between',
    },

    mainView: {
      flex: ws(1),
      justifyContent: 'center',
    },

    // ---------- Brand ----------
    brandSection: {
      alignItems: 'center',
      marginBottom: hs(24),
    },

    logoWrapper: {
      width: ws(60),
      height: ws(60),
      borderRadius: ws(18),
      backgroundColor: 'rgba(255,255,255,0.12)',
      borderWidth: ws(1),
      borderColor: 'rgba(255,255,255,0.25)',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: hs(14),
    },

    chatBubbleOuter: {
      width: ws(32),
      height: hs(24),
      borderRadius: ms(9),
      backgroundColor: COLORS.white,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: ws(4),
    },

    chatBubbleDot: {
      width: ws(4.5),
      height: ws(4.5),
      borderRadius: ms(2.25),
      backgroundColor: COLORS.accent,
    },

    chatBubbleTail: {
      position: 'absolute',
      bottom: hs(14),
      left: ws(18),
      width: ws(9),
      height: ws(9),
      backgroundColor: COLORS.white,
      transform: [{ rotate: '45deg' }],
      borderRadius: ms(2),
    },

    onlineBadge: {
      position: 'absolute',
      top: hs(-2),
      right: ws(-2),
      width: ws(15),
      height: ws(15),
      borderRadius: ms(7.5),
      backgroundColor: COLORS.accent,
      borderWidth: ws(2.5),
      borderColor: COLORS.onlineBadgeBg,
    },

    appName: {
      fontSize: ms(26),
      fontFamily: FONTS.extraBold,
      color: COLORS.white,
      letterSpacing: -0.5,
    },

    tagline: {
      fontSize: ms(14),
      fontFamily: FONTS.regular,
      color: COLORS.secondaryText,
      marginTop: hs(6),
      textAlign: 'center',
    },

    // ---------- Glass card ----------
    cardWrapper: {
      borderRadius: ws(24),
      overflow: 'hidden',
    },

    cardGlassHighlight: {
      position: 'absolute',
      top: hs(0),
      left: ws(0),
      right: ws(0),
      height: hs(60),
      backgroundColor: COLORS.cardGlassHighlight,
    },

    card: {
      borderRadius: ws(24),
      padding: ws(22),
      backgroundColor: COLORS.cardBg,
      borderWidth: ws(1),
      borderColor: COLORS.cardBorder,
    },

    // ---------- Fields ----------
    fieldGroup: {
      marginBottom: hs(16),
    },

    label: {
      fontSize: ms(13),
      fontFamily: FONTS.semiBold,
      color: COLORS.white,
      marginBottom: hs(8),
    },

    inputRow: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: ws(1.5),
      borderColor: COLORS.primaryButtonBorder,
      borderRadius: ws(12),
      backgroundColor: COLORS.inputRowBg,
      height: hs(50),
      paddingHorizontal: ws(14),
    },

    inputRowFocused: {
      borderColor: COLORS.customOrange,
      backgroundColor: COLORS.inputRowFocused,
    },

    inputRowError: {
      borderColor: COLORS.errorLight,
      backgroundColor: COLORS.inputRowError,
    },

    countryCodeButton: {
      paddingRight: ws(12),
      marginRight: ws(12),
      borderRightWidth: ws(1),
      borderRightColor: COLORS.countryCode,
      justifyContent: 'center',
      height: '60%',
    },

    countryCodeText: {
      fontSize: ms(15),
      fontFamily: FONTS.bold,
      color: COLORS.white,
    },

    textInput: {
      flex: 1,
      fontSize: ms(15),
      fontFamily: FONTS.regular,
      color: COLORS.white,
      paddingVertical: 0,
    },

    togglePasswordBtn: {
      paddingLeft: ws(10),
      paddingVertical: hs(4),
    },

    togglePasswordText: {
      fontSize: ms(13),
      fontFamily: FONTS.semiBold,
      color: COLORS.customOrange,
    },

    errorText: {
      fontSize: ms(12),
      fontFamily: FONTS.semiBold,
      color: COLORS.errorLight,
      marginTop: hs(6),
      marginLeft: ws(2),
    },

    // ---------- Primary button (gradient wrapper + touchable) ----------
    primaryButtonGradient: {
      borderRadius: ms(14),
      marginTop: hs(6),
      borderWidth: 1,
      borderColor: COLORS.primaryButtonBorder,
      overflow: 'hidden',
    },

    primaryButton: {
      height: hs(52),
      backgroundColor: COLORS.transparent,
      justifyContent: 'center',
      alignItems: 'center',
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

    // ---------- Sign in row ----------
    registerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: hs(18),
    },

    registerPromptText: {
      fontSize: ms(14),
      fontFamily: FONTS.regular,
      color: COLORS.secondaryText,
    },

    registerLinkText: {
      fontSize: ms(14),
      fontFamily: FONTS.bold,
      color: COLORS.accent,
      marginLeft: ws(5),
    },

    // ---------- Footer ----------
    footer: {
      marginTop: hs(24),
      alignItems: 'center',
    },

    encryptionNote: {
      fontSize: ms(12),
      fontFamily: FONTS.regular,
      color: COLORS.secondaryText,
      textAlign: 'center',
    },
  });
};

export default createRegisterStyles;