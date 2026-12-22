// صورة رمزية بأول حروف الاسم
import React from 'react';
import { View, Text } from 'react-native';

const Avatar = ({ name, size = 50 }) => {
  const colors = ['#e17076', '#7bc862', '#65aadd', '#a695e7', '#ee7aae', '#6ec9cb'];
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors[(name.charCodeAt(0) + name.length) % 6], alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontSize: size * 0.38, fontWeight: '600' }}>{name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}</Text>
    </View>
  );
};

export default Avatar;
