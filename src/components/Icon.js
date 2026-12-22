// أيقونة قابلة للضغط
import React from 'react';
import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Icon = ({ name, onPress, color = '#fff', size = 24 }) => (
  <Pressable onPress={onPress} hitSlop={8}><Ionicons name={name} size={size} color={color} /></Pressable>
);

export default Icon;
