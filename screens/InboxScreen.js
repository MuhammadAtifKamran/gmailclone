// screens/InboxScreen.js

import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
  StatusBar,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import EmailCard from '../components/EmailCard';
import { emails } from '../data/dummyEmails';

const InboxScreen = ({ navigation }) => {
  const [emailList, setEmailList] = useState(emails);

  const handleEmailPress = (email) => {
    // Mark as read
    setEmailList((prev) =>
      prev.map((e) => (e.id === email.id ? { ...e, isRead: true } : e))
    );
    // Navigate to detail
    navigation.navigate('EmailDetail', { email: { ...email, isRead: true } });
  };

  const unreadCount = emailList.filter((e) => !e.isRead).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Gmail-style Search Bar Header */}
      <View style={styles.searchBar}>
        <MaterialIcons name="menu" size={24} color="#5F6368" style={styles.menuIcon} />
        <Text style={styles.searchText}>Search in mail</Text>
        <View style={styles.profileCircle}>
          <Text style={styles.profileInitial}>A</Text>
        </View>
      </View>

      {/* Category Chip */}
      <View style={styles.chipRow}>
        <View style={styles.chip}>
          <Text style={styles.chipText}>Primary</Text>
        </View>
        {unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{unreadCount} new</Text>
          </View>
        )}
      </View>

      {/* Email List */}
      <FlatList
        data={emailList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EmailCard email={item} onPress={() => handleEmailPress(item)} />
        )}
        showsVerticalScrollIndicator={false}
      />

      {/* Compose FAB Button */}
      <TouchableOpacity style={styles.fab}>
        <MaterialIcons name="edit" size={22} color="#202124" />
        <Text style={styles.fabText}>Compose</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F8FC',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  menuIcon: {
    marginRight: 12,
  },
  searchText: {
    flex: 1,
    fontSize: 16,
    color: '#5F6368',
  },
  profileCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#4285F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 6,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderBottomWidth: 3,
    borderBottomColor: '#1A73E8',
  },
  chipText: {
    color: '#1A73E8',
    fontWeight: '600',
    fontSize: 13,
  },
  badge: {
    marginLeft: 10,
    backgroundColor: '#E8F0FE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  badgeText: {
    color: '#1A73E8',
    fontSize: 12,
    fontWeight: '600',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 32,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  fabText: {
    marginLeft: 8,
    fontSize: 15,
    fontWeight: '600',
    color: '#202124',
  },
});

export default InboxScreen;