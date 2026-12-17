import { StyleSheet } from "react-native";
import { ThemeColors } from "../common/ThemeContext";

export const createBackgroundStyles = (
    width: number,
    height: number,
    colors: ThemeColors,
) =>
    StyleSheet.create({

        container: {
            flex: 1,
            backgroundColor: colors.backgroundWhite,
            overflow: 'hidden',
        },

        orangeBackground: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: height * 0.53,
        },

        circleOne: {
            position: 'absolute',
            width: width * 0.75,
            height: width * 0.75,
            borderRadius: width,
            backgroundColor: 'rgba(255,255,255,0.08)',
            top: -width * 0.35,
            right: -width * 0.2,
        },

        circleTwo: {
            position: 'absolute',
            width: 180,
            height: 180,
            borderRadius: 90,
            borderWidth: 30,
            borderColor: 'rgba(255,255,255,0.09)',
            top: height * 0.22,
            left: -100,
        },

        circleThree: {
            position: 'absolute',
            width: 90,
            height: 90,
            borderRadius: 45,
            backgroundColor: 'rgba(255,255,255,0.12)',
            top: height * 0.1,
            right: 30,
        },

        whiteBackground: {
            position: 'absolute',
            width: '100%',
            height: height * 0.53,
            bottom: 0,
            backgroundColor: colors.backgroundWhite,
        },

        curve: {
            position: 'absolute',
            width: width * 1.4,
            height: 100,
            top: -50,
            left: -width * 0.2,
            borderRadius: width,
            backgroundColor: colors.backgroundWhite,
        },

        watermark: {
            position: 'absolute',
            top: height * 0.42,
            alignSelf: 'center',
            width: 130,
            height: 130,
            borderRadius: 65,
            backgroundColor: colors.watermark,
            borderWidth: 2,
            borderColor: colors.watermark,
            justifyContent: 'center',
            alignItems: 'center',
        },

        watermarkText: {
            fontSize: 95,
            fontWeight: '900',
        },

        content: {
            flex: 1,
            zIndex: 2,
        },

    });