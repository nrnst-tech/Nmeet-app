import { StyleSheet } from 'react-native';
import { hs, ms, ws } from '../utills/measurements.design';
import { FONTS } from './fonts';
import { COLORS } from '../utills/color/color';

export const HOME_GRADIENT = ['#E5D8CE', '#A99A91', '#D5D8D9'];

const GLASS_BG = 'rgba(255,255,255,0.10)';
const GLASS_BG_SOFT = 'rgba(255,255,255,0.08)';
const GLASS_BORDER = 'rgba(255,255,255,0.22)';
const GLASS_BORDER_SOFT = 'rgba(255,255,255,0.16)';
const TEXT_MUTED = 'rgba(255,255,255,0.7)';
const ON_GRADIENT = '#3A302A';


export const createHomeStyles = () =>
  StyleSheet.create({
    /* Screen (background comes from <CommonBackground />) */
    container: {
      flex: 1,
      backgroundColor: '#000000',
    },

    /* Header */
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: ws(18),
      paddingTop: hs(8),
      paddingBottom: hs(12),
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      marginRight: ws(12),
    },
    headerLogo: {
      width: ws(42),
      height: ws(42),
      borderRadius: ms(14),
      backgroundColor: 'rgba(255,255,255,0.12)',
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.25)',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: ws(12),
    },
    headerChatBubble: {
      width: ws(22),
      height: hs(16),
      borderRadius: ms(6),
      backgroundColor: COLORS.white,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: ws(2.5),
    },
    headerChatDot: {
      width: ws(3),
      height: ws(3),
      borderRadius: ms(1.5),
      backgroundColor: COLORS.accent,
    },
    headerOnlineDot: {
      position: 'absolute',
      top: hs(-2),
      right: ws(-2),
      width: ws(11),
      height: ws(11),
      borderRadius: ms(5.5),
      backgroundColor: COLORS.accent,
      borderWidth: 2,
      borderColor: 'rgba(255,255,255,0.9)',
    },
    headerTitleBlock: {
      flex: 1,
    },
    headerTitle: {
      fontSize: ms(20),
      fontFamily: FONTS.extraBold,
      color: COLORS.white,
      letterSpacing: ws(-0.3),
    },
    headerSubtitle: {
      fontSize: ms(12),
      fontFamily: FONTS.regular,
      color: TEXT_MUTED,
      marginTop: hs(1),
    },
    logoutButton: {
      width: ws(40),
      height: ws(40),
      borderRadius: ms(12),
      backgroundColor: GLASS_BG,
      borderWidth: 1,
      borderColor: GLASS_BORDER,
      justifyContent: 'center',
      alignItems: 'center',
    },
    clearSearchBtn: {
      paddingLeft: ws(8),
      paddingVertical: hs(4),
    },

    /* Glass card */
    cardWrapper: {
      flex: ws(1),
      marginHorizontal: ws(16),
      marginTop: hs(8),
      marginBottom: hs(8),
    },
    // cardGlassHighlight: {
    //   position: 'absolute',
    //   top: 0,
    //   left: ws(20),
    //   right: ws(20),
    //   height: 1,
    //   backgroundColor: 'rgba(255,255,255,0.55)',
    //   zIndex: 2,
    // },
    card: {
      flex: ws(1),
      backgroundColor: GLASS_BG,
      borderRadius: ms(24),
      paddingHorizontal: ws(16),
      paddingTop: hs(16),
      overflow: 'hidden',
    },

    /* Search */
    searchBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: GLASS_BG_SOFT,
      borderWidth: 1,
      borderColor: GLASS_BORDER,
      borderRadius: ms(14),
      height: hs(48),
      paddingHorizontal: ws(14),
    },
    searchBoxFocused: {
      borderColor: '#E5D8CE',
      backgroundColor: 'rgba(255,255,255,0.14)',
    },
    searchInput: {
      flex: 1,
      marginLeft: ws(10),
      fontSize: ms(14),
      fontFamily: FONTS.regular,
      color: COLORS.white,
      paddingVertical: 0,
    },
    sectionLabel: {
      fontSize: ms(13),
      fontFamily: FONTS.semiBold,
      color: 'rgba(255,255,255,0.8)',
      marginTop: hs(16),
      marginBottom: hs(8),
    },

    /* List */
    list: {
      flex: 1,
    },
    listContent: {
      flexGrow: 1,
      paddingBottom: hs(16),
    },
    separator: {
      height: hs(10),
    },
    contactCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: GLASS_BG_SOFT,
      borderRadius: ms(16),
      paddingVertical: hs(12),
      paddingHorizontal: ws(12),
      borderWidth: ws(1),
      borderColor: GLASS_BORDER_SOFT,
    },
    avatarWrapper: {
      position: 'relative',
      marginRight: ws(12),
    },
    avatarCircle: {
      width: ws(46),
      height: ws(46),
      borderRadius: ms(23),
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    },
    avatarImage: {
      width: ws(46),
      height: ws(46),
      borderRadius: ms(23),
    },
    avatarText: {
      fontSize: ms(16),
      fontFamily: FONTS.bold,
      color: ON_GRADIENT,
    },
    onlineDot: {
      position: 'absolute',
      bottom: hs(-1),
      right: ws(-1),
      width: ws(12),
      height: ws(12),
      borderRadius: ms(6),
      backgroundColor: COLORS.accent,
      borderWidth: 2,
      borderColor: '#2B2B2B',
    },
    contactInfo: {
      flex: 1,
      marginRight: ws(8),
    },
    contactNameRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: ws(8),
      marginBottom: hs(3),
    },
    contactName: {
      fontSize: ms(15),
      fontFamily: FONTS.semiBold,
      color: COLORS.white,
      flexShrink: 1,
    },
    contactStatusText: {
      fontSize: ms(11),
      fontFamily: FONTS.semiBold,
      color: TEXT_MUTED,
    },
    contactPhone: {
      fontSize: ms(13),
      fontFamily: FONTS.regular,
      color: TEXT_MUTED,
    },
    emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: hs(48),
    },
    emptyStateText: {
      fontSize: ms(14),
      fontFamily: FONTS.regular,
      color: TEXT_MUTED,
      marginTop: hs(8),
    },

    /* Footer */
    footer: {
      alignItems: 'center',
      paddingVertical: hs(10),
    },
    encryptionNote: {
      fontSize: ms(11),
      fontFamily: FONTS.regular,
      color: 'rgba(255,255,255,0.6)',
    },

    /* Primary button (same as Login CTA) */
    primaryButtonGradient: {
      borderRadius: ms(14),
      overflow: 'hidden',
    },
    primaryButton: {
      height: hs(48),
      justifyContent: 'center',
      alignItems: 'center',
    },
    primaryButtonText: {
      fontSize: ms(15),
      fontFamily: FONTS.bold,
      color: ON_GRADIENT,
    },
    fullWidth: {
      alignSelf: 'stretch',
      marginTop: hs(20),
    },

    /* Modals (profile + logout) */
    alertBackdrop: {
      flex: 1,
      backgroundColor: COLORS.modalBackdropDark,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: ws(24),
    },
    alertCardWrapper: {
      width: '100%',
      backgroundColor: COLORS.black,
      borderRadius: ms(24),
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: COLORS.glassBorder,
    },
    alertGlassHighlight: {
      position: 'absolute',
      top: 0,
      left: ws(20),
      right: ws(20),
      height: 1,
      backgroundColor: COLORS.glassHighlightLine,
      zIndex: 2,
    },
    alertCardGradient: {
      width: '100%',
    },
    alertCard: {
      width: '100%',
      backgroundColor: COLORS.glassBg,
      paddingHorizontal: ws(22),
      paddingVertical: hs(24),
      alignItems: 'center',
    },
    alertIconCircle: {
      width: ws(56),
      height: ws(56),
      borderRadius: ms(28),
      backgroundColor: COLORS.primaryButton,
      borderWidth: 1,
      borderColor: COLORS.primaryButtonBorder,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: hs(14),
    },
    profileAvatar: {
      width: ws(72),
      height: ws(72),
      borderRadius: ms(36),
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: hs(14),
    },
    profileAvatarText: {
      fontSize: ms(26),
      fontFamily: FONTS.bold,
      color: COLORS.onGradient,
    },
    alertTitle: {
      fontSize: ms(19),
      fontFamily: FONTS.extraBold,
      color: COLORS.white,
      marginBottom: hs(6),
    },
    alertMessage: {
      fontSize: ms(14),
      fontFamily: FONTS.medium,
      color: COLORS.white,
      textAlign: 'center',
      lineHeight: hs(20),
    },
    alertActions: {
      flexDirection: 'row',
      width: '100%',
      gap: ws(12),
      marginTop: hs(24),
    },
    alertCancelButton: {
      flex: ws(1),
      height: hs(48),
      borderRadius: ms(30),
      borderWidth: ws(1.5),
      borderColor: COLORS.logoOuterBorder,
      backgroundColor: COLORS.logoOuter,
      justifyContent: 'center',
      alignItems: 'center',
    },
    alertCancelText: {
      fontSize: ms(15),
      fontFamily: FONTS.bold,
      color: COLORS.white,
      letterSpacing: ws(0.3),
    },
    alertConfirmGradient: {
      flex: ws(1),
      height: hs(48),
      borderRadius: ms(30),
      padding: ms(2),
      overflow: 'hidden',
      shadowColor: COLORS.white,
      shadowOffset: {
        width: ws(0),
        height: hs(3),
      },
      shadowOpacity: 0.25,
      shadowRadius: ms(8),
      elevation: ws(4),
    },
    alertConfirmButton: {
      flex: ws(1),
      width: '100%',
      borderRadius: ms(30),
      flexDirection: 'row',
      gap: ws(6),
      backgroundColor: COLORS.primaryButton,
      justifyContent: 'center',
      alignItems: 'center',
    },
    alertConfirmText: {
      fontSize: ms(15),
      fontFamily: FONTS.bold,
      color: COLORS.white,
      letterSpacing: ws(0.3),
    },
  });
