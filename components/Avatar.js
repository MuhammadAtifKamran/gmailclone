// components/Avatar.js

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Avatar = ({ initials, color, size = 42 }) => {
  return (
    <View
      style={[
        styles.avatar,
        {
          backgroundColor: color || '#888',
          width: size,
          height: size,
          borderRadius: size / 2,
        },
      ]}
    >
      <Text style={[styles.initials, { fontSize: size * 0.38 }]}>
        {initials}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  initials: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default Avatar;