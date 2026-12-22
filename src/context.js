// الحالة المشتركة بين الشاشات
import React, { createContext, useContext } from 'react';

export const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const openChat = (go, c) => go(c.type === 'group' ? 'Group' : c.type === 'channel' ? 'Channel' : 'Chat', { id: c.id });
