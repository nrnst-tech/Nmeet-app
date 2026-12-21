import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import styles from '../styles/LoginStyles';
import { COLORS } from '../utills/color/color';

const CommonBackground = () => {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {/* Background Gradient */}
      <LinearGradient
        colors={[...COLORS.backgroundGradient]}
        locations={[...COLORS.backgroundLocations]}
        style={styles.background}
      />

      {/* Background Color Effects */}
      <View style={styles.backgroundEffects}>
        <LinearGradient
          colors={[...COLORS.blueGlow]}
          style={styles.blueGlow}
        />

        <LinearGradient
          colors={[...COLORS.warmGlow]}
          style={styles.warmGlow}
        />
      </View>
    </View>
  );
};

export default CommonBackground;
