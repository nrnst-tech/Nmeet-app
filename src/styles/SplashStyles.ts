import { StyleSheet, Platform } from 'react-native';
import { hs, ms, ws } from '../utills/measurements.design';
import { COLORS } from '../utills/color/color';
import { FONTS } from './fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: ws(28),
  },

  centerBlock: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoWrapper: {
    width: ws(96),
    height: ws(96),
    borderRadius: ms(28),
    backgroundColor: COLORS.primaryButton,
    borderWidth: 1.5,
    borderColor: COLORS.primaryButtonBorder,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: hs(22),
    ...Platform.select({
      ios: {
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: hs(12) },
        shadowOpacity: 0.3,
        shadowRadius: ms(18),
      },
      android: {
        elevation: 8,
      },
    }),
  },

  chatBubbleOuter: {
    width: ws(48),
    height: hs(36),
    borderRadius: ms(13),
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: ws(6),
  },

  chatBubbleDot: {
    width: ws(6.5),
    height: ws(6.5),
    borderRadius: ms(3.25),
    backgroundColor: COLORS.accent,
  },

  chatBubbleTail: {
    position: 'absolute',
    bottom: hs(22),
    left: ws(26),
    width: ws(13),
    height: ws(13),
    backgroundColor: COLORS.white,
    transform: [{ rotate: '45deg' }],
    borderRadius: ms(3),
  },

  onlineBadge: {
    position: 'absolute',
    top: hs(-3),
    right: ws(-3),
    width: ws(20),
    height: ws(20),
    borderRadius: ms(10),
    backgroundColor: COLORS.accent,
    borderWidth: 3,
    borderColor: COLORS.onlineBadgeBg,
  },

  appName: {
    fontSize: ms(34),
    fontFamily: FONTS.extraBold,
    color: COLORS.white,
    letterSpacing: ws(0.5),
  },

  tagline: {
    fontSize: ms(14),
    fontFamily: FONTS.regular,
    color: COLORS.white,
    marginTop: hs(8),
    textAlign: 'center',
  },

  footer: {
    alignItems: 'center',
    paddingBottom: hs(20),
  },

  footerText: {
    fontSize: ms(12),
    fontFamily: FONTS.regular,
    color: COLORS.footerNote,
    textAlign: 'center',
  },
});

export default styles;
