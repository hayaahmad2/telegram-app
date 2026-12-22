// شاشة 8 و12: المحادثة الخاصة والمجموعة
import React from 'react';
import { View, ScrollView } from 'react-native';
import { useApp } from '../context';
import AppText from '../components/AppText';
import Avatar from '../components/Avatar';
import Header from '../components/Header';
import Bubble from '../components/Bubble';
import Composer from '../components/Composer';

const Conversation = ({ id }) => {
  const { chats, go, theme } = useApp();
  const c = chats.find(x => x.id === id);
  const group = c.type === 'group';
  return (
    <>
      <Header title={c.name} avatar={c.name} sub={group ? `${c.members.length + 1} members` : c.status} onTitle={() => go(group ? 'GroupInfo' : 'Profile', { id })} />
      <ScrollView ref={r => r?.scrollToEnd()} style={{ backgroundColor: theme.chat }}>
        <AppText s={12} c={theme.sub} style={{ alignSelf: 'center', margin: 8 }}>Today</AppText>
        {c.msgs.map((m, i) => (
          <View key={i} style={{ flexDirection: 'row', alignItems: 'flex-end', paddingLeft: group && !m.out ? 6 : 0 }}>
            {group && !m.out && <Avatar name={m.from} size={32} />}
            <View style={{ flex: 1 }}><Bubble m={m} showName={group} /></View>
          </View>
        ))}
      </ScrollView>
      <Composer id={id} />
    </>
  );
};

export default Conversation;
