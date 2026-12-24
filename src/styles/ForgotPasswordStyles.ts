import { StyleSheet, Platform } from 'react-native';
import { hs, ms, ws } from '../utills/measurements.design';
import { COLORS } from '../utills/color/color';
import { FONTS } from './fonts';

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: ws(24),
    paddingTop: hs(28),
    paddingBottom: hs(32),
    justifyContent: 'space-between',
  },

  mainView: {
    flex: 1,
    justifyContent: 'center',
  },

  brandSection: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hs(12),
    marginBottom: hs(28),
  },

  logoWrapper: {
    width: ws(64),
    height: ws(64),
    borderRadius: ms(20),
    backgroundColor: COLORS.primaryButton,
    borderWidth: 1,
    borderColor: COLORS.primaryButtonBorder,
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
    borderWidth: 2.5,
    borderColor: COLORS.onlineBadgeBg,
  },

  appName: {
    fontSize: ms(28),
    fontFamily: FONTS.extraBold,
    color: COLORS.white,
    letterSpacing: ws(-0.5),
  },

  tagline: {
    fontSize: ms(14),
    fontFamily: FONTS.regular,
    color: COLORS.white,
    marginTop: hs(6),
    textAlign: 'center',
  },

  cardWrapper: {
    borderRadius: ms(24),
    overflow: 'hidden',
    backgroundColor: COLORS.glassBg,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: hs(12) },
        shadowOpacity: 0.16,
        shadowRadius: ms(20),
      },
      android: {
        elevation: 8,
      },
    }),
  },

  cardGlassHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: hs(100),
    backgroundColor: COLORS.inputRowBg,
    borderTopLeftRadius: ms(24),
    borderTopRightRadius: ms(24),
  },

  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: ms(24),
    padding: ms(22),
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },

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
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: ms(12),
    backgroundColor: COLORS.inputRowBg,
    height: hs(50),
    paddingHorizontal: ws(14),
  },

  inputRowFocused: {
    borderColor: COLORS.white,
    backgroundColor: COLORS.inputRowFocused,
  },

  inputRowError: {
    borderColor: COLORS.errorLight,
    backgroundColor: COLORS.inputRow,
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
    color: COLORS.accent,
  },

  errorText: {
    fontSize: ms(12),
    fontFamily: FONTS.semiBold,
    color: COLORS.errorLight,
    marginTop: hs(6),
    marginLeft: ws(2),
  },

  primaryButtonGradient: {
    height: hs(52),
    width: '100%',
    borderRadius: ms(30),
    padding: ms(2),
    marginTop: hs(6),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.white,
    shadowOffset: {
      width: 0,
      height: hs(4),
    },
    shadowOpacity: 0.4,
    shadowRadius: ms(8),
    elevation: 5,
  },

  primaryButton: {
    flex: 1,
    width: '100%',
    borderRadius: ms(30),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.primaryButton,
  },

  primaryButtonDisabled: {
    opacity: 0.6,
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: ms(15),
    fontFamily: FONTS.semiBold,
    letterSpacing: 0.3,
    textShadowColor: COLORS.shadowColor,
    textShadowOffset: {
      width: 0,
      height: 1,
    },
    textShadowRadius: 2,
  },

  backToLoginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hs(5),
    marginTop: hs(14),
  },

  backToLoginPromptText: {
    fontSize: ms(14),
    fontFamily: FONTS.regular,
    color: COLORS.white,
  },

  backToLoginLinkText: {
    fontSize: ms(14),
    fontFamily: FONTS.bold,
    color: COLORS.accent,
    marginLeft: ws(5),
  },

  footer: {
    alignItems: 'center',
    paddingTop: hs(24),
  },

  encryptionNote: {
    fontSize: ms(12),
    fontFamily: FONTS.regular,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});

export default styles;
