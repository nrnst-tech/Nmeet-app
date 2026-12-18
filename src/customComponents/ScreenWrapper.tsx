
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { COLORS } from '../utills/color/color';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from '../styles/LoginStyles';

const CommonBackground = () => {
    return (
        <SafeAreaView style={StyleSheet.absoluteFill} pointerEvents="none">


            {/* Background Gradient */}
            <LinearGradient
                colors={[
                    '#07354B',
                    '#174052',
                    '#78645F',
                    '#403B3A',
                    '#101010',
                    '#000000',
                ]}
                locations={[0, 0.20, 0.43, 0.65, 0.85, 1]}
                style={styles.background}
            />

            {/* Background Color Effects */}
            <View style={styles.backgroundEffects}>
                <LinearGradient
                    colors={[
                        'rgba(14, 68, 91, 0.65)',
                        'rgba(14, 68, 91, 0)',
                    ]}
                    style={styles.blueGlow}
                />

                <LinearGradient
                    colors={[
                        'rgba(208, 159, 133, 0.45)',
                        'rgba(208, 159, 133, 0)',
                    ]}
                    style={styles.warmGlow}
                />
            </View>
        </SafeAreaView>
    );
};

export default CommonBackground;
