// شاشة 4: قائمة المحادثات
import React from 'react';
import { View, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp, openChat } from '../context';
import AppText from '../components/AppText';
import Avatar from '../components/Avatar';
import Icon from '../components/Icon';
import Row from '../components/Row';

const Chats = () => {
  const { chats, setChats, go, accent, theme } = useApp();
  const list = chats.filter(c => c.msgs.length || c.type !== 'private').sort((a, b) => !!b.pinned - !!a.pinned);
  return (
    <>
      <View style={{ backgroundColor: accent, flexDirection: 'row', gap: 20, padding: 16, alignItems: 'center' }}>
        <Icon name="settings-outline" onPress={() => go('Settings')} />
        <AppText b s={20} c="#fff" style={{ flex: 1 }}>Telegram</AppText>
        <Icon name="people-outline" onPress={() => go('Contacts')} />
        <Icon name="search" onPress={() => go('Search')} />
      </View>
      <ScrollView>
        {list.map(c => {
          const last = c.msgs[c.msgs.length - 1];
          return <Row key={c.id} title={`${c.name}${c.muted ? ' 🔇' : ''}`} sub={last?.text || 'No messages yet'} left={<Avatar name={c.name} />}
            onPress={() => { setChats(cs => cs.map(x => x.id === c.id ? { ...x, unread: 0 } : x)); openChat(go, c); }}
            right={<View style={{ alignItems: 'flex-end' }}>
              <AppText s={12} c={theme.sub}>{last?.time}</AppText>
              {c.unread > 0 ? <AppText s={12} c="#fff" style={{ backgroundColor: accent, borderRadius: 10, paddingHorizontal: 7 }}>{c.unread}</AppText> : c.pinned && <AppText s={12}>📌</AppText>}
            </View>} />;
        })}
      </ScrollView>
      <Pressable onPress={() => go('NewMessage')} style={{ position: 'absolute', right: 20, bottom: 24, backgroundColor: accent, borderRadius: 30, padding: 16 }}><Ionicons name="pencil" size={24} color="#fff" /></Pressable>
    </>
  );
};

export default Chats;
