import { StyleSheet } from 'react-native';
import { hs, ms, ws } from '../utills/measurements.design';
import { COLORS } from '../utills/color/color';
import { FONTS } from './fonts';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },

  flex: {
    flex: 1,
  },

  // Header (matching HomeScreen / LoginScreen)
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: ws(18),
    paddingTop: hs(8),
    paddingBottom: hs(12),
  },

  backButton: {
    width: ws(40),
    height: ws(40),
    borderRadius: ms(12),
    backgroundColor: COLORS.glassBg,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: ms(20),
    fontFamily: FONTS.extraBold,
    color: COLORS.white,
    letterSpacing: ws(-0.3),
  },

  headerSpacer: {
    width: ws(40),
  },

  // Scroll Content
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: ws(16),
    paddingTop: hs(8),
    paddingBottom: hs(28),
  },

  // Glass Card Container
  cardWrapper: {
    marginBottom: hs(16),
  },

  cardGlassHighlight: {
    position: 'absolute',
    top: 0,
    left: ws(20),
    right: ws(20),
    height: 1,
    backgroundColor: COLORS.glassHighlightLine,
    zIndex: 2,
  },

  card: {
    backgroundColor: COLORS.glassBg,
    borderRadius: ws(24),
    paddingHorizontal: ws(18),
    paddingVertical: hs(18),
    overflow: 'hidden',
  },

  // Profile Hero Section
  profileSection: {
    alignItems: 'center',
    paddingVertical: hs(22),
  },

  avatarContainer: {
    width: ws(104),
    height: ws(104),
    position: 'relative',
    marginBottom: hs(14),
  },

  initialAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: ms(52),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.glassBorder,
  },

  initialText: {
    color: COLORS.onGradient,
    fontSize: ms(34),
    fontFamily: FONTS.extraBold,
  },

  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: ms(52),
    borderWidth: 2,
    borderColor: COLORS.glassBorder,
  },

  cameraButton: {
    position: 'absolute',
    right: ws(-2),
    bottom: hs(0),
    width: ws(34),
    height: ws(34),
    borderRadius: ms(17),
    backgroundColor: COLORS.customOrange,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.black,
  },

  profileName: {
    fontSize: ms(21),
    fontFamily: FONTS.extraBold,
    color: COLORS.white,
    letterSpacing: ws(-0.3),
  },

  profileEmail: {
    fontSize: ms(13),
    fontFamily: FONTS.regular,
    color: COLORS.textMutedLight,
    marginTop: hs(4),
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ws(6),
    marginTop: hs(12),
    paddingHorizontal: ws(12),
    paddingVertical: hs(5),
    borderRadius: ms(20),
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.glassBorderSoft,
  },

  statusBadgeText: {
    fontSize: ms(12),
    fontFamily: FONTS.semiBold,
    color: COLORS.rememberText,
  },

  // Section Titles
  sectionTitle: {
    fontSize: ms(13),
    fontFamily: FONTS.semiBold,
    color: COLORS.accountText,
    marginBottom: hs(14),
  },

  // Account Details Inputs
  fieldGroup: {
    marginBottom: hs(14),
  },

  fieldGroupLast: {
    marginBottom: 0,
  },

  inputLabel: {
    fontSize: ms(12),
    fontFamily: FONTS.semiBold,
    color: COLORS.rememberText,
    marginBottom: hs(7),
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ws(10),
    height: hs(48),
    backgroundColor: COLORS.inputRowBg,
    borderRadius: ms(14),
    paddingHorizontal: ws(14),
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },

  inputRowFocused: {
    borderColor: COLORS.customOrange,
    backgroundColor: COLORS.inputRowFocused,
  },

  inputRowReadOnly: {
    backgroundColor: COLORS.watermark,
    borderColor: COLORS.glassBorderSoft,
  },

  input: {
    flex: 1,
    color: COLORS.white,
    fontSize: ms(14),
    fontFamily: FONTS.regular,
    paddingVertical: 0,
  },

  readOnlyText: {
    flex: 1,
    color: COLORS.textMutedLight,
    fontSize: ms(14),
    fontFamily: FONTS.regular,
  },

  // Status Options
  statusList: {
    gap: hs(8),
  },

  statusOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: ws(14),
    paddingVertical: hs(12),
    borderRadius: ms(14),
    backgroundColor: COLORS.cardBg,
    borderWidth: 1,
    borderColor: COLORS.glassBorderSoft,
  },

  selectedStatus: {
    backgroundColor: COLORS.statusSelectedBg,
    borderColor: COLORS.customOrange,
  },

  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ws(10),
  },

  statusDot: {
    width: ws(10),
    height: ws(10),
    borderRadius: ms(5),
  },

  statusText: {
    fontSize: ms(14),
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
  },

  // Save Button (matching Login / Home gradient CTA)
  saveButtonGradient: {
    borderRadius: ms(14),
    overflow: 'hidden',
    marginTop: hs(4),
    marginBottom: hs(16),
    marginLeft: ws(5),
    marginRight: ws(5)
  },

  saveButton: {
    height: hs(50),
    justifyContent: 'center',
    alignItems: 'center',
  },

  saveButtonText: {
    color: COLORS.onGradient,
    fontSize: ms(15),
    fontFamily: FONTS.bold,
    letterSpacing: 0.3,
  },

  // Footer (matching Login / Home)
  footer: {
    alignItems: 'center',
    paddingTop: hs(4),
    paddingBottom: hs(8),
  },

  encryptionNote: {
    fontSize: ms(11),
    fontFamily: FONTS.regular,
    color: COLORS.footerNote,
    textAlign: 'center',
  },

  // Profile Picture Picker Modal (matching HomeScreen Logout modal)
  modalBackdrop: {
    flex: 1,
    backgroundColor: COLORS.modalBackdropDark,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: ws(24),
  },

  modalCardWrapper: {
    width: '100%',
    backgroundColor: COLORS.black,
    borderRadius: ms(24),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },

  modalCardGradient: {
    width: '100%',
  },

  modalCard: {
    width: '100%',
    backgroundColor: COLORS.glassBg,
    paddingHorizontal: ws(22),
    paddingVertical: hs(24),
    alignItems: 'center',
  },

  modalIconCircle: {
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

  modalTitle: {
    fontSize: ms(19),
    fontFamily: FONTS.extraBold,
    color: COLORS.white,
    marginBottom: hs(6),
  },

  modalSubtitle: {
    fontSize: ms(14),
    fontFamily: FONTS.regular,
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: hs(20),
    marginBottom: hs(18),
  },

  modalOptionsList: {
    width: '100%',
    gap: hs(10),
  },

  modalOptionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: ws(14),
    height: hs(48),
    borderRadius: ms(14),
    backgroundColor: COLORS.primaryButton,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
  },

  modalOptionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ws(12),
  },

  modalOptionText: {
    fontSize: ms(14),
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
  },

  modalOptionDestructive: {
    backgroundColor: COLORS.inputRowError,
    borderColor: COLORS.destructiveBorder,
  },

  modalOptionDestructiveText: {
    fontSize: ms(14),
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
  },

  modalCancelGradient: {
    width: '100%',
    borderRadius: ms(14),
    overflow: 'hidden',
    marginTop: hs(18),
  },

  modalCancelButton: {
    width: '100%',
    height: hs(48),
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalCancelText: {
    fontSize: ms(14),
    fontFamily: FONTS.bold,
    color: COLORS.onGradient,
  },
});

export default styles;
