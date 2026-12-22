// شاشة 11: عارض الصور
import React, { useState } from 'react';
import { View, Image } from 'react-native';
import { PHOTOS } from '../data';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Icon from '../components/Icon';
import Header from '../components/Header';

const Viewer = ({ id, index }) => {
  const { chats } = useApp();
  const [i, setI] = useState(index);
  const name = chats.find(x => x.id === id).name;
  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      <Header title={name} sub="December 20, 10:30" />
      <Image source={PHOTOS[i]} style={{ flex: 1, width: '100%' }} resizeMode="contain" />
      <AppText c="#fff" style={{ textAlign: 'center' }}>Sample photo {i + 1} of 6</AppText>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', padding: 20 }}>
        <Icon name="chevron-back" size={34} onPress={() => setI((i + 5) % 6)} />
        <Icon name="chevron-forward" size={34} onPress={() => setI((i + 1) % 6)} />
      </View>
    </View>
  );
};

export default Viewer;
