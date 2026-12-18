
import { StyleSheet } from 'react-native';
import { hs, ms, ws } from '../utills/measurements.design';
import { COLORS } from '../utills/color/color';



const styles = StyleSheet.create({

    // Main Header
    header: {
        height: ms(60),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(20),
        backgroundColor: COLORS.white,
        borderBottomWidth: 0,
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.04,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
        zIndex: 1,
    },

    backButton: {
        width: ms(42),
        height: ms(42),
        borderRadius: ms(13),
        backgroundColor: '#F0F1FF',
        alignItems: 'center',
        justifyContent: 'center',
    },

    headerTitle: {
        fontSize: ms(19),
        fontWeight: '800',
        color: COLORS.textPrimary,
    },

    // Scroll Content
    scrollContent: {
        paddingHorizontal: ms(18),
        paddingTop: ms(18),
        paddingBottom: ms(40),
        backgroundColor: COLORS.background,
    },

    // Profile Section
    profileSection: {
        alignItems: 'center',
        marginTop: ms(8),
        marginBottom: ms(28),
        backgroundColor: COLORS.cardBackground,
        borderRadius: ms(22),
        paddingVertical: ms(25),
        elevation: 3,
        shadowColor: COLORS.textSecondary,
        shadowOpacity: 0.07,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 4 },
    },

    avatarContainer: {
        width: ms(112),
        height: ms(112),
        position: 'relative',
        marginBottom: ms(15),
    },

    initialAvatar: {
        width: '100%',
        height: '100%',
        borderRadius: ms(60),
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: ms(4),
        borderColor: '#E8E9FF',
    },

    initialText: {
        color: COLORS.white,
        fontSize: ms(36),
        fontWeight: '800',
    },

    profileImage: {
        width: '100%',
        height: '100%',
        borderRadius: ms(60),
        borderWidth: ms(4),
        borderColor: COLORS.borderColor,
    },

    cameraButton: {
        position: 'absolute',
        right: ws(-3),
        bottom: hs(0),
        width: ms(37),
        height: ms(37),
        borderRadius: ms(22),
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: ms(3),
        borderColor: COLORS.white,
        elevation: 4,
    },

    profileName: {
        fontSize: ms(22),
        fontWeight: '800',
        color: COLORS.white,
        marginTop: ms(3),
    },

    profileEmail: {
        fontSize: ms(13),
        color: COLORS.white,
        marginTop: ms(6),
    },

    // Section Titles
    sectionTitle: {
        fontSize: ms(17),
        fontWeight: '800',
        color: COLORS.textPrimary,
        marginBottom: ms(13),
        marginTop: ms(8),
    },

    // Account Details Card
    inputCard: {
        backgroundColor: COLORS.white,
        borderRadius: ms(18),
        padding: ms(17),
        marginBottom: ms(23),
        borderWidth: 1,
        borderColor: COLORS.border,
        elevation: 2,
        shadowColor: '#64748B',
        shadowOpacity: 0.04,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
    },

    inputLabel: {
        fontSize: ms(12),
        color: COLORS.textSecondary,
        fontWeight: '600',
        marginBottom: ms(7),
    },

    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(12),
        minHeight: ms(42),
        backgroundColor: '#F7F8FC',
        borderRadius: ms(11),
        paddingHorizontal: ms(12),
        borderWidth: 1,
        borderColor: '#F0F1F6',
    },

    input: {
        flex: 1,
        color: COLORS.textPrimary,
        fontSize: ms(14),
        paddingVertical: ms(9),
        fontWeight: '500',
    },

    readOnlyText: {
        flex: 1,
        color: COLORS.textSecondary,
        fontSize: ms(14),
        fontWeight: '500',
    },

    separator: {
        height: hs(1),
        backgroundColor: COLORS.background,
        marginVertical: ms(16),
    },

    // Status Card
    statusCard: {
        backgroundColor: COLORS.white,
        borderRadius: ms(18),
        padding: ms(14),
        marginBottom: ms(25),
        borderWidth: 1,
        borderColor: COLORS.border,
        elevation: 2,
        shadowColor: '#64748B',
        shadowOpacity: 0.04,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
    },

    statusOption: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: ms(14),
        paddingVertical: ms(14),
        borderRadius: ms(12),
        marginVertical: ms(4),
        backgroundColor: '#F8F9FC',
        borderWidth: 1,
        borderColor: 'transparent',
    },

    selectedStatus: {
        backgroundColor: '#EEEEFF',
        borderColor: '#C9CBFF',
    },

    statusLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: ms(12),
    },

    statusDot: {
        width: ms(11),
        height: ms(11),
        borderRadius: ms(6),
    },

    statusText: {
        fontSize: ms(14),
        color: COLORS.textPrimary,
        fontWeight: '600',
    },

    // Save Button
    saveButton: {
        height: ms(54),
        borderRadius: ms(15),
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: COLORS.primary,
        shadowOpacity: 0.25,
        shadowRadius: 9,
        shadowOffset: { width: 0, height: 4 },
        marginBottom: ms(15),
    },

    saveButtonText: {
        color: COLORS.white,
        fontSize: ms(16),
        fontWeight: '800',
        letterSpacing: 0.3,
    },
});

export default styles;
