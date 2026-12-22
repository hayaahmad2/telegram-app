// شاشة 1: الترحيب
import React from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Button from '../components/Button';

const Welcome = () => {
  const { go, accent, theme } = useApp();
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30 }}>
      <View style={{ backgroundColor: accent, borderRadius: 70, padding: 34 }}><Ionicons name="paper-plane" size={68} color="#fff" /></View>
      <AppText b s={30} style={{ marginTop: 24 }}>Telegram</AppText>
      <AppText c={theme.sub} style={{ textAlign: 'center', marginVertical: 16 }}>A fast and simple messaging app.</AppText>
      <View style={{ alignSelf: 'stretch' }}><Button title="Start Messaging" onPress={() => go('Phone')} /></View>
    </View>
  );
};

export default Welcome;
