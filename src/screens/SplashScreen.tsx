import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import { Colors, Fonts, Spacing } from '../theme';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
};

export default function SplashScreen({ navigation }: Props) {
  const glowAnim = new Animated.Value(0.4);
  const scaleAnim = new Animated.Value(0.8);

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
          Animated.timing(glowAnim, { toValue: 0.4, duration: 800, useNativeDriver: true }),
        ])
      ),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.logoContainer, { transform: [{ scale: scaleAnim }] }]}>
        <Animated.Text style={[styles.logo, { opacity: glowAnim }]}>Z</Animated.Text>
        <Text style={styles.logoSubtext}>AGGA</Text>
      </Animated.View>

      <Text style={styles.slogan}>Seu Palpite Vale Prêmio!</Text>

      <View style={styles.loadingBar}>
        <Animated.View style={[styles.loadingFill, { opacity: glowAnim }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgBlack,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xl,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  logo: {
    fontSize: 96,
    fontWeight: '900',
    color: Colors.neonGreen,
    textShadowColor: Colors.neonGreen,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
    lineHeight: 100,
  },
  logoSubtext: {
    fontSize: 48,
    fontWeight: '800',
    color: Colors.textWhite,
    marginBottom: 8,
    letterSpacing: 4,
  },
  slogan: {
    fontSize: Fonts.sizes.lg,
    color: Colors.textGray,
    letterSpacing: 1,
  },
  loadingBar: {
    width: 120,
    height: 3,
    backgroundColor: Colors.bgCard,
    borderRadius: 99,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 80,
  },
  loadingFill: {
    flex: 1,
    backgroundColor: Colors.neonGreen,
    borderRadius: 99,
    shadowColor: Colors.neonGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
  },
});
