// الشريط العلوي مع زر الرجوع
import React from 'react';
import { View, Pressable } from 'react-native';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Avatar from '../components/Avatar';
import Icon from '../components/Icon';

const Header = ({ title, sub, avatar, onTitle, right }) => {
  const { accent, back } = useApp();
  return (
    <View style={{ backgroundColor: accent, flexDirection: 'row', alignItems: 'center', gap: 16, padding: 14 }}>
      <Icon name="arrow-back" onPress={back} />
      <Pressable onPress={onTitle} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        {avatar && <Avatar name={avatar} size={38} />}
        <View style={{ flex: 1 }}>
          <AppText b s={19} c="#fff" numberOfLines={1}>{title}</AppText>
          {sub && <AppText s={13} c="#ffffffcc">{sub}</AppText>}
        </View>
      </Pressable>
      {right}
    </View>
  );
};

export default Header;
