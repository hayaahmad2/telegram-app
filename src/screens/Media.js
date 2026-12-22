// شاشة 10: الوسائط المشتركة
import React, { useState } from 'react';
import { View, Pressable, ScrollView, Image } from 'react-native';
import { PHOTOS } from '../data';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Avatar from '../components/Avatar';
import Icon from '../components/Icon';
import Header from '../components/Header';
import Row from '../components/Row';

const Media = ({ id }) => {
  const { go, accent } = useApp();
  const [tab, setTab] = useState('Media');
  return (
    <>
      <Header title="Shared Media" />
      <View style={{ flexDirection: 'row' }}>
        {['Media', 'Files', 'Links'].map(t => <Pressable key={t} onPress={() => setTab(t)} style={{ flex: 1, alignItems: 'center', padding: 12, borderBottomWidth: tab === t ? 3 : 0, borderColor: accent }}><AppText b>{t}</AppText></Pressable>)}
      </View>
      <ScrollView>
        {tab === 'Media' && <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {[0, 1, 2, 3, 4, 5].map(i => <Pressable key={i} style={{ width: '33.33%', padding: 1 }} onPress={() => go('Viewer', { id, index: i })}><Image source={PHOTOS[i]} style={{ width: '100%', height: undefined, aspectRatio: 1 }} /></Pressable>)}
        </View>}
        {tab === 'Files' && ['Report.pdf', 'Design.fig', 'Notes.docx'].map(f => <Row key={f} title={f} sub="1.2 MB" left={<Icon name="document" color={accent} size={36} />} />)}
        {tab === 'Links' && [['React Native', 'reactnative.dev'], ['Expo Docs', 'docs.expo.dev']].map(([a, b]) => <Row key={b} title={a} sub={b} left={<Avatar name={a} />} />)}
      </ScrollView>
    </>
  );
};

export default Media;
