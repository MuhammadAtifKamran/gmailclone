// components/Header.js

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const Header = ({ title, onMenuPress, onSearchPress, showBack, onBackPress }) => {
  return (
    <View style={styles.header}>
      {showBack ? (
        <TouchableOpacity onPress={onBackPress} style={styles.iconBtn}>
          <MaterialIcons name="arrow-back" size={24} color="#202124" />
        </TouchableOpacity>
      ) : (
        <TouchableOpacity onPress={onMenuPress} style={styles.iconBtn}>
          <MaterialIcons name="menu" size={24} color="#202124" />
        </TouchableOpacity>
      )}

      <Text style={styles.title}>{title}</Text>

      {!showBack && (
        <TouchableOpacity onPress={onSearchPress} style={styles.iconBtn}>
          <MaterialIcons name="search" size={24} color="#202124" />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  iconBtn: {
    padding: 8,
  },
  title: {
    flex: 1,
    fontSize: 20,
    fontWeight: '500',
    color: '#202124',
    marginLeft: 8,
  },
});

export default Header;