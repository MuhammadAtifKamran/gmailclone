// components/EmailCard.js

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Avatar from './Avatar';

const EmailCard = ({ email, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.container, !email.isRead && styles.unread]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Left Avatar */}
      <Avatar
        initials={email.avatar}
        color={email.avatarColor}
        size={42}
      />

      {/* Middle Content */}
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text
            style={[styles.sender, !email.isRead && styles.boldText]}
            numberOfLines={1}
          >
            {email.sender}
          </Text>
          <Text style={[styles.time, !email.isRead && styles.boldTime]}>
            {email.time}
          </Text>
        </View>

        <Text
          style={[styles.subject, !email.isRead && styles.boldText]}
          numberOfLines={1}
        >
          {email.subject}
        </Text>

        <View style={styles.bottomRow}>
          <Text style={styles.preview} numberOfLines={1}>
            {email.preview}
          </Text>
          {email.isStarred && (
            <MaterialIcons name="star" size={18} color="#F4B942" />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'flex-start',
    borderBottomWidth: 0.3,
    borderBottomColor: '#E0E0E0',
  },
  unread: {
    backgroundColor: '#EAF0FB',
  },
  content: {
    flex: 1,
    marginLeft: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  sender: {
    fontSize: 15,
    color: '#202124',
    flex: 1,
    marginRight: 8,
  },
  boldText: {
    fontWeight: '700',
    color: '#000000',
  },
  time: {
    fontSize: 12,
    color: '#5F6368',
  },
  boldTime: {
    fontWeight: '700',
    color: '#000000',
  },
  subject: {
    fontSize: 13,
    color: '#202124',
    marginBottom: 3,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  preview: {
    fontSize: 13,
    color: '#5F6368',
    flex: 1,
    marginRight: 6,
  },
});

export default EmailCard;