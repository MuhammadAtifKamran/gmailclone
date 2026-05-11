// screens/EmailDetailScreen.js

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Avatar from '../components/Avatar';

const EmailDetailScreen = ({ route, navigation }) => {
  const { email } = route.params;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconBtn}>
          <MaterialIcons name="arrow-back" size={24} color="#202124" />
        </TouchableOpacity>
        <View style={styles.topBarIcons}>
          <TouchableOpacity style={styles.iconBtn}>
            <MaterialIcons name="archive" size={24} color="#202124" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <MaterialIcons name="delete" size={24} color="#202124" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <MaterialIcons name="mail" size={24} color="#202124" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <MaterialIcons name="more-vert" size={24} color="#202124" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Subject */}
        <View style={styles.subjectRow}>
          <Text style={styles.subject}>{email.subject}</Text>
          {email.isStarred && (
            <MaterialIcons name="star" size={22} color="#F4B942" />
          )}
        </View>

        {/* Inbox Label */}
        <View style={styles.labelRow}>
          <View style={styles.label}>
            <Text style={styles.labelText}>Inbox</Text>
          </View>
        </View>

        {/* Sender Info Row */}
        <View style={styles.senderRow}>
          <Avatar
            initials={email.avatar}
            color={email.avatarColor}
            size={42}
          />
          <View style={styles.senderInfo}>
            <View style={styles.senderTop}>
              <Text style={styles.senderName}>{email.sender}</Text>
              <Text style={styles.time}>{email.time}</Text>
            </View>
            <Text style={styles.toMe}>to me ▾</Text>
          </View>
          <TouchableOpacity style={styles.iconBtn}>
            <MaterialIcons name="reply" size={22} color="#5F6368" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <MaterialIcons name="more-vert" size={22} color="#5F6368" />
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Email Body */}
        <View style={styles.bodyContainer}>
          <Text style={styles.bodyText}>{email.body}</Text>
        </View>

        {/* Reply / Forward Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.actionBtn}>
            <MaterialIcons name="reply" size={18} color="#1A73E8" />
            <Text style={styles.actionBtnText}>Reply</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <MaterialIcons name="forward" size={18} color="#1A73E8" />
            <Text style={styles.actionBtnText}>Forward</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },
  topBarIcons: {
    flexDirection: 'row',
  },
  iconBtn: {
    padding: 8,
  },
  scroll: {
    flex: 1,
  },
  subjectRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  subject: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: '#202124',
    marginRight: 8,
    lineHeight: 26,
  },
  labelRow: {
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  label: {
    alignSelf: 'flex-start',
    backgroundColor: '#E8F0FE',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 4,
  },
  labelText: {
    color: '#1A73E8',
    fontSize: 12,
    fontWeight: '500',
  },
  senderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  senderInfo: {
    flex: 1,
    marginLeft: 12,
  },
  senderTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  senderName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#202124',
  },
  time: {
    fontSize: 12,
    color: '#5F6368',
  },
  toMe: {
    fontSize: 13,
    color: '#5F6368',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 16,
    marginBottom: 16,
  },
  bodyContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  bodyText: {
    fontSize: 15,
    color: '#202124',
    lineHeight: 24,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderTopWidth: 0.5,
    borderTopColor: '#E0E0E0',
    marginBottom: 20,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DADCE0',
    paddingHorizontal: 28,
    paddingVertical: 10,
    borderRadius: 24,
    gap: 6,
  },
  actionBtnText: {
    color: '#1A73E8',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default EmailDetailScreen;