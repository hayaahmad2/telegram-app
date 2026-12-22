import React, { useState, useEffect } from 'react';
import { BackHandler, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { START } from './src/data';
import { AppContext } from './src/context';

import Welcome from './src/screens/Welcome';
import Phone from './src/screens/Phone';
import Code from './src/screens/Code';
import Chats from './src/screens/Chats';
import Search from './src/screens/Search';
import Contacts from './src/screens/Contacts';
import NewMessage from './src/screens/NewMessage';
import Conversation from './src/screens/Conversation';
import Profile from './src/screens/Profile';
import Media from './src/screens/Media';
import Viewer from './src/screens/Viewer';
import Info from './src/screens/Info';
import Select from './src/screens/Select';
import Create from './src/screens/Create';
import Channel from './src/screens/Channel';
import Settings from './src/screens/Settings';
import Appearance from './src/screens/Appearance';

const SCREENS = { Welcome, Phone, Code, Chats, Search, Contacts, NewMessage, Chat: Conversation, Profile, Media, Viewer, Group: Conversation, GroupInfo: Info, Select, Details: Create, Channel, ChannelInfo: Info, NewChannel: p => <Create {...p} channel />, Settings, Appearance };

export default function App() {
  const [stack, setStack] = useState([{ n: 'Welcome' }]);
  const [chats, setChats] = useState(START);
  const [phone, setPhone] = useState({ country: 'Palestine', code: '+970', number: '' });
  const [sel, setSel] = useState([]);
  const [dark, setDark] = useState(false);
  const [accent, setAccent] = useState('#517da2');
  const [size, setSize] = useState(16);
  const go = (n, p) => setStack(s => [...s, { n, p }]);
  const back = () => setStack(s => (s.length > 1 ? s.slice(0, -1) : s));
  const reset = (n, p, next) => setStack(next ? [{ n, p }, next] : [{ n, p }]);
  const theme = dark
    ? { bg: '#17212b', card: '#1f2c38', chat: '#0e1621', out: '#2b5278', text: '#fff', sub: '#8899a8' }
    : { bg: '#fff', card: '#fff', chat: '#d8e4d0', out: '#effdde', text: '#111', sub: '#777' };

  useEffect(() => {
    const h = BackHandler.addEventListener('hardwareBackPress', () => { if (stack.length < 2) return false; back(); return true; });
    return () => h.remove();
  }, [stack.length]);

  const { n, p } = stack[stack.length - 1];
  const Screen = SCREENS[n];
  return (
    <AppContext.Provider value={{ go, back, reset, chats, setChats, phone, setPhone, sel, setSel, dark, setDark, accent, setAccent, size, setSize, theme }}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
          <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <Screen key={stack.length + n} {...p} />
          </KeyboardAvoidingView>
        </SafeAreaView>
      </SafeAreaProvider>
    </AppContext.Provider>
  );
}
