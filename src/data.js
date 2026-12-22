// البيانات الوهمية
import React from 'react';

export const DEMO_CODE = '12345';

export const PHOTOS = [
  require('../assets/1.jpg'),
  require('../assets/2.jpg'),
  require('../assets/3.jpg'),
  require('../assets/4.jpg'),
  require('../assets/5.jpg'),
  require('../assets/6.jpg'),
];

export const now = () => new Date().toTimeString().slice(0, 5);

export const msg = (text, out, from, time = '10:30') => ({ text, out, from, time });

export const CONTACTS = [
  ['ali', 'Ali Hassan', 'online'], ['dana', 'Dana Saleh', 'last seen recently'],
  ['lina', 'Lina Omar', 'online'], ['omar', 'Omar Khaled', 'last seen 1h ago'], ['sara', 'Sara Nasser', 'last seen yesterday'],
].map(([id, name, status]) => ({ id, name, status, type: 'private' }));

export const START = [
  ...CONTACTS.map(c => ({ ...c, msgs: [] })),
  { id: 'team', name: 'Project Team', type: 'group', desc: 'React Native course project', members: ['ali', 'lina', 'omar'], pinned: true,
    msgs: [msg('Did everyone finish their screens?', false, 'Ali Hassan'), msg('Almost done!', true), msg('Testing navigation now', false, 'Lina Omar')] },
  { id: 'news', name: 'Tech News', type: 'channel', desc: 'Daily tech updates', subs: 1250, muted: true,
    msgs: [{ text: 'A new framework release is out today.', time: '09:00', views: 830 }, { text: 'Photo of the day', image: 'daily', time: '12:15', views: 512 }] },
];
START[0].msgs = [msg('Hi! How are you?', false), msg('Great, thanks 😊', true), msg('See you tomorrow', false)];
START[0].unread = 2;
START[2].msgs = [msg('Can you send the file?', false)];

