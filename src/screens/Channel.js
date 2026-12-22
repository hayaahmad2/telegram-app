// شاشة 16: منشورات القناة
import React, { useState } from 'react';
import { View, Pressable, ScrollView, Image } from 'react-native';
import { PHOTOS } from '../data';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Header from '../components/Header';

const Channel = ({ id }) => {
  const { chats, go, theme, size, accent } = useApp();
  const c = chats.find(x => x.id === id);
  const [liked, setLiked] = useState({});
  return (
    <>
      <Header title={c.name} avatar={c.name} sub={`${c.subs} subscribers`} onTitle={() => go('ChannelInfo', { id })} />
      <ScrollView style={{ backgroundColor: theme.chat }}>
        {!c.msgs.length && <AppText style={{ textAlign: 'center', margin: 30 }}>Channel created. No posts yet.</AppText>}
        {c.msgs.map((m, i) => (
          <View key={i} style={{ backgroundColor: theme.card, margin: 8, borderRadius: 14, padding: 10 }}>
            {m.image && <Image source={PHOTOS[1]} style={{ width: '100%', height: 200, borderRadius: 8 }} />}
            <AppText s={size}>{m.text}</AppText>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
              <Pressable onPress={() => setLiked({ ...liked, [i]: !liked[i] })}><AppText c={accent}>👍 {liked[i] ? 25 : 24}</AppText></Pressable>
              <AppText s={12} c={theme.sub}>👁 {m.views}  {m.time}</AppText>
            </View>
          </View>
        ))}
      </ScrollView>
    </>
  );
};

export default Channel;
