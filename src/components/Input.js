// حقل إدخال
import React from 'react';
import { TextInput } from 'react-native';
import { useApp } from '../context';

const Input = props => {
  const { theme } = useApp();
  return <TextInput placeholderTextColor={theme.sub} {...props} style={[{ color: theme.text, borderBottomWidth: 1, borderColor: theme.sub, fontSize: 17, paddingVertical: 10, marginVertical: 8 }, props.style]} />;
};

export default Input;
