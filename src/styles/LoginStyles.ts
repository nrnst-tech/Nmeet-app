
import { StyleSheet, Dimensions, Platform } from 'react-native';
import { hs, ms, ws } from '../utills/measurements.design';
import { COLORS } from '../utills/color/color';
import { FONTS } from './fonts';

const { height } = Dimensions.get('window');

const styles = StyleSheet.create({

  flex: {
    flex: 1,
  },

  container: {
    flex: ws(1),
    backgroundColor: COLORS.background,
  },

  background: {
    ...StyleSheet.absoluteFill,
  },

  backgroundEffects: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },

  blueGlow: {
    position: 'absolute',
    width: '90%',
    height: '42%',
    top: '-5%',
    left: '-25%',
    borderRadius: 250,
  },

  warmGlow: {
    position: 'absolute',
    width: '85%',
    height: '45%',
    top: '5%',
    right: '-35%',
    borderRadius: 250,
  },

  // Header

  header: {
    alignItems: 'center',
    paddingTop: height * 0.035,
    paddingBottom: hs(35),
  },

  logoOuter: {
    width: ws(58),
    height: hs(58),
    borderRadius: ms(20),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.logoOuter,
    borderWidth: ws(1),
    borderColor: COLORS.logoOuterBorder,
  },

  brand: {
    fontSize: ms(23),
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: ws(0.5),
  },

  // Login Section

  loginSection: {
    width: '100%',
    marginTop: hs(5),
  },

  heading: {
    fontSize: ms(25),
    fontWeight: '600',
    color: COLORS.white,
    textAlign: 'center',
    letterSpacing: ws(-0.5),
  },

  headingItalic: {
    fontSize: ms(25),
    fontWeight: '500',
    fontStyle: 'italic',
    color: COLORS.white,
    textAlign: 'center',
    letterSpacing: ws(-0.5),
    marginTop: hs(2),
  },

  description: {
    fontSize: ms(12),
    color: COLORS.secondaryText,
    textAlign: 'center',
    marginTop: hs(13),
    marginBottom: hs(30),
  },

  // Input Fields

  inputContainer: {
    height: hs(50),
    borderRadius: ws(28),
    borderWidth: ws(1),
    borderColor: COLORS.primaryButtonBorder,
    backgroundColor: COLORS.ssoText,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ws(15),
    marginBottom: hs(21),
  },

  input: {
    flex: ws(1),
    height: '100%',
    fontSize: ms(13),
    color: COLORS.white,
    marginLeft: ws(11),
    paddingVertical: hs(0),
  },

  // Options

  options: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: hs(-3),
    marginBottom: hs(23),
  },

  remember: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  optionText: {
    color: COLORS.rememberText,
    fontSize: ms(11),
  },

  forgot: {
    color: COLORS.white,
    fontSize: ms(11),
    fontWeight: '500',
  },

  // Login Button

  loginButtonWrapper: {
    borderRadius: ws(30),
    overflow: 'hidden',
    elevation: ws(5),
    shadowColor: COLORS.white,
    shadowOffset: {
      width: ws(0),
      height: hs(3),
    },
    shadowOpacity: ws(0.25),
    shadowRadius: ws(8),
  },

  loginButton: {
    height: hs(50),
    borderRadius: ws(30),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ws(10),
  },

  loginText: {
    color: COLORS.black,
    fontSize: ms(14),
    fontWeight: '700',
    letterSpacing: ws(0.3),
  },

  // Divider

  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hs(18),
    gap: ws(12),
  },

  line: {
    flex: ws(1),
    height: 1,
    backgroundColor: COLORS.primaryButtonBorder,
  },

  orText: {
    fontSize: ms(11),
    fontFamily: FONTS.semiBold,
    color: COLORS.rememberText,
    letterSpacing: ws(0.5),
  },

  // SSO

  ssoButton: {
    height: hs(50),
    borderRadius: ms(30),
    borderWidth: 1,
    borderColor: COLORS.primaryButtonBorder,
    backgroundColor: COLORS.ssoText,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ws(10),
  },

  googleButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ws(10),
  },

  googleIcon: {
    width: ws(18),
    height: ws(18),
  },

  ssoText: {
    fontSize: ms(14),
    fontFamily: FONTS.bold,
    color: COLORS.white,
    paddingHorizontal: ws(3)
  },

  // Footer

  footer: {
    alignItems: 'center',
    paddingTop: hs(35),
  },
  icon: {
    width: hs(25),
    height: hs(25)
  },

  footerSecurity: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ws(3),
  },

  footerText: {
    fontSize: ms(10),
    color: COLORS.secondaryText,
  },

  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hs(25),
    gap: ws(5),
  },

  accountText: {
    fontSize: ms(11),
    color: COLORS.accountText,
  },

  createAccount: {
    fontSize: ms(11),
    color: COLORS.orange,
    fontWeight: '700',
  },
  safeContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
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
    width: ws(60),
    height: ws(60),
    borderRadius: ws(18),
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
  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: ms(24),
    padding: ms(22),
    borderWidth: ws(1),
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
    borderWidth: ws(1),
    borderColor: COLORS.greyBorder,
    borderRadius: ws(12),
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
  primaryButtonGradient: {
    height: hs(52),
    width: '100%',
    borderRadius: ms(30),
    borderWidth: 1,
    borderColor: COLORS.primaryButtonBorder,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.black,
    shadowOffset: {
      width: ws(0),
      height: hs(4),
    },
    shadowOpacity: 0.3,
    shadowRadius: ms(8),
    elevation: 5,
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
  forgotRow: {
    alignSelf: 'flex-end',
    marginTop: hs(-4),
    marginBottom: hs(18),
  },
  forgotText: {
    fontSize: ms(13),
    fontFamily: FONTS.semiBold,
    color: COLORS.accent,
  },
  primaryButton: {
    flex: 1,
    width: '100%',
    borderRadius: ms(30),
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: COLORS.transparent,
  },
  primaryButtonDisabled: {
    opacity: 0.65,
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: ms(15),
    fontFamily: FONTS.bold,
    letterSpacing: 0.3,
  },
  registerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: hs(5),
    marginTop: hs(10)
  },
  registerPromptText: {
    fontSize: ms(14),
    fontFamily: FONTS.regular,
    color: COLORS.white,
  },
  registerLinkText: {
    fontSize: ms(14),
    fontFamily: FONTS.bold,
    color: COLORS.accent,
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
  },
  cardWrapper: {
    borderRadius: ws(20),
    overflow: 'hidden',
    // backgroundColor: COLORS.loginBackground,

    ...Platform.select({
      ios: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: hs(12) },
        shadowOpacity: 0.16,
        shadowRadius: ws(20),
      },
      android: {
        elevation: ws(8),
      },
    }),
  },

  cardGlassHighlight: {
    position: 'absolute',
    top: hs(0),
    left: ws(0),
    right: ws(0),
    height: hs(100),
    backgroundColor: COLORS.loginBackground,
    borderTopLeftRadius: ws(24),
    borderTopRightRadius: ws(24),
  },
  optionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: hs(20),
  },

  rememberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  checkbox: {
    width: ws(20),
    height: ws(20),
    borderRadius: ws(6),
    borderWidth: ws(1),
    borderColor: COLORS.greyBorder,
    backgroundColor: COLORS.loginBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: ws(8),
  },

  checkboxChecked: {
    backgroundColor: COLORS.customOrange,
    borderColor: COLORS.customOrange,
  },

  checkmark: {
    color: COLORS.checkMark,
    fontSize: ms(13),
    fontFamily: FONTS.bold,
    lineHeight: ws(15),
  },

  rememberText: {
    fontSize: ms(13),
    fontFamily: FONTS.regular,
    color: COLORS.rememberText,
  },

});

export default styles;
