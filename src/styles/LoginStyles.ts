
import { StyleSheet, Dimensions, Platform } from 'react-native';
import { hs, ms, ws } from '../utills/measurements.design';
import { COLORS } from '../utills/color/color';
import { FONTS } from './fonts';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({

  flex: {
    flex: 1,
  },

  container: {
    flex: 1,
    backgroundColor: '#000000',
  },

  background: {
    ...StyleSheet.absoluteFill,
    width: width,
    height: height,
  },

  backgroundEffects: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },

  blueGlow: {
    position: 'absolute',
    width: width * 0.9,
    height: height * 0.42,
    top: -height * 0.05,
    left: -width * 0.25,
    borderRadius: 250,
  },

  warmGlow: {
    position: 'absolute',
    width: width * 0.85,
    height: height * 0.45,
    top: height * 0.05,
    right: -width * 0.35,
    borderRadius: 250,
  },

  // Header

  header: {
    alignItems: 'center',
    paddingTop: height * 0.035,
    paddingBottom: 35,
  },

  logoOuter: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
  },

  brand: {
    fontSize: 23,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },

  // Login Section

  loginSection: {
    width: '100%',
    marginTop: 5,
  },

  heading: {
    fontSize: 27,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: -0.5,
  },

  headingItalic: {
    fontSize: 27,
    fontWeight: '500',
    fontStyle: 'italic',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: -0.5,
    marginTop: 2,
  },

  description: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    marginTop: 13,
    marginBottom: 30,
  },

  // Input Fields

  inputContainer: {
    height: 53,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    backgroundColor: 'rgba(255,255,255,0.09)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 21,
  },

  input: {
    flex: 1,
    height: '100%',
    fontSize: 13,
    color: '#FFFFFF',
    marginLeft: 11,
    paddingVertical: 0,
  },

  // Options

  options: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: -3,
    marginBottom: 23,
  },

  remember: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  optionText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 11,
  },

  forgot: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '500',
  },

  // Login Button

  loginButtonWrapper: {
    borderRadius: 30,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#FFFFFF',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },

  loginButton: {
    height: 53,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },

  loginText: {
    color: '#242424',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  // Divider

  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
    gap: 12,
  },

  line: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },

  orText: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '500',
    letterSpacing: 0.5,
  },

  // SSO

  ssoButton: {
    height: 52,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    backgroundColor: 'rgba(255,255,255,0.09)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  ssoText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },

  // Footer

  footer: {
    alignItems: 'center',
    paddingTop: 35,
  },

  footerSecurity: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },

  footerText: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.75)',
  },

  accountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
    gap: 5,
  },

  accountText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
  },

  createAccount: {
    fontSize: 11,
    color: '#E7A18C',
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
    width: ws(72),
    height: ws(72),
    borderRadius: ms(22),
    backgroundColor: COLORS.white,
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
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: ws(4),
  },
  chatBubbleDot: {
    width: ws(5),
    height: ws(5),
    borderRadius: ms(2.5),
    backgroundColor: COLORS.white,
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
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: ms(24),
    padding: ms(22),
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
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
    borderColor: 'rgba(255, 255, 255, 0.20)',
    borderRadius: ms(12),
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    height: hs(50),
    paddingHorizontal: ws(14),
  },
  inputRowFocused: {
    borderColor: COLORS.white,
    backgroundColor: 'rgba(255, 255, 255, 0.13)',
  },
  inputRowError: {
    borderColor: COLORS.error,
    backgroundColor: 'rgba(255, 70, 70, 0.10)',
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
    padding: ms(2),
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#FFFFFF',
    shadowOffset: {
      width: 0,
      height: hs(4),
    },
    shadowOpacity: 0.4,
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
    color: COLORS.accent,
  },
  primaryButton: {
    flex: 1,
    width: '100%',
    borderRadius: ms(30),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  primaryButtonDisabled: {
    opacity: 0.6,
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: ms(15),
    fontWeight: '600',
    letterSpacing: 0.3,
    textShadowColor: 'rgba(255,255,255,0.4)',
    textShadowOffset: {
      width: 0,
      height: 1,
    },
    textShadowRadius: 2,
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
    borderRadius: ms(24),
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.28)',

    ...Platform.select({
      ios: {
        shadowColor: '#000000',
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
    backgroundColor: 'rgba(255, 255, 255, 0.07)',
    borderTopLeftRadius: ms(24),
    borderTopRightRadius: ms(24),
  },

});

export default styles;
