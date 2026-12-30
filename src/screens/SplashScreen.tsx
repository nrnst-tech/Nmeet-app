import React, { useEffect, useRef } from 'react';
import { Animated, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CommonBackground from '../customComponents/ScreenWrapper';
import styles from '../styles/SplashStyles';

export interface SplashScreenProps {
  onFinish: () => void;
  durationMs?: number;
}

const SplashScreen: React.FC<SplashScreenProps> = ({
  onFinish,
  durationMs = 2200,
}) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.88)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 650,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        tension: 45,
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      onFinish();
    }, durationMs);

    return () => clearTimeout(timer);
  }, [durationMs, onFinish, opacity, scale]);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <CommonBackground />

      <View style={styles.content}>
        <Animated.View
          style={[
            styles.centerBlock,
            {
              opacity,
              transform: [{ scale }],
            },
          ]}>
          <View style={styles.logoWrapper}>
            <View style={styles.chatBubbleTail} />
            <View style={styles.chatBubbleOuter}>
              <View style={styles.chatBubbleDot} />
              <View style={styles.chatBubbleDot} />
              <View style={styles.chatBubbleDot} />
            </View>
            <View style={styles.onlineBadge} />
          </View>

          <Text style={styles.appName}>NMeet</Text>
          <Text style={styles.tagline}>
            Fast, private messaging & instant meetings
          </Text>
        </Animated.View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          @2026 . NRNST Tech Pvt. Ltd. All rights reserved.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default SplashScreen;
