// screens/SearchScreen.js

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { emails } from '../data/dummyEmails';
import Avatar from '../components/Avatar';

const recentSearches = ['COMSATS', 'Daraz sale', 'GitHub', 'Assignment'];

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = (text) => {
    setQuery(text);
    if (text.trim() === '') {
      setResults([]);
      setSearched(false);
      return;
    }
    setSearched(true);
    const filtered = emails.filter(
      (e) =>
        e.sender.toLowerCase().includes(text.toLowerCase()) ||
        e.subject.toLowerCase().includes(text.toLowerCase()) ||
        e.preview.toLowerCase().includes(text.toLowerCase())
    );
    setResults(filtered);
  };

  const renderResult = ({ item }) => (
    <TouchableOpacity
      style={styles.resultItem}
      onPress={() => navigation.navigate('EmailDetail', { email: item })}
      activeOpacity={0.7}
    >
      <Avatar initials={item.avatar} color={item.avatarColor} size={40} />
      <View style={styles.resultContent}>
        <Text style={styles.resultSender}>{item.sender}</Text>
        <Text style={styles.resultSubject} numberOfLines={1}>
          {item.subject}
        </Text>
        <Text style={styles.resultPreview} numberOfLines={1}>
          {item.preview}
        </Text>
      </View>
      <Text style={styles.resultTime}>{item.time}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Search Input Bar */}
      <View style={styles.searchBarContainer}>
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={22} color="#5F6368" style={styles.searchIcon} />
          <TextInput
            style={styles.input}
            placeholder="Search in mail"
            placeholderTextColor="#9AA0A6"
            value={query}
            onChangeText={handleSearch}
            autoFocus={false}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')}>
              <MaterialIcons name="close" size={20} color="#5F6368" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Recent Searches (shown when no query) */}
      {!searched && (
        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Recent searches</Text>
          {recentSearches.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.recentItem}
              onPress={() => handleSearch(item)}
            >
              <MaterialIcons name="history" size={20} color="#5F6368" />
              <Text style={styles.recentText}>{item}</Text>
            </TouchableOpacity>
          ))}

          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>
            Search by category
          </Text>
          {['Social', 'Updates', 'Promotions', 'Forums'].map((cat, i) => (
            <TouchableOpacity key={i} style={styles.recentItem}>
              <MaterialIcons name="label" size={20} color="#5F6368" />
              <Text style={styles.recentText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Search Results */}
      {searched && results.length > 0 && (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={renderResult}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* No Results */}
      {searched && results.length === 0 && (
        <View style={styles.noResults}>
          <MaterialIcons name="search-off" size={64} color="#DADCE0" />
          <Text style={styles.noResultsText}>No results for "{query}"</Text>
          <Text style={styles.noResultsSub}>
            Try different keywords or check spelling
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  searchBarContainer: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#E0E0E0',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F3F4',
    borderRadius: 28,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#202124',
  },
  recentSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5F6368',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.3,
    borderBottomColor: '#F1F3F4',
  },
  recentText: {
    fontSize: 15,
    color: '#202124',
    marginLeft: 14,
  },
  resultItem: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 0.3,
    borderBottomColor: '#E0E0E0',
    alignItems: 'flex-start',
  },
  resultContent: {
    flex: 1,
    marginLeft: 14,
  },
  resultSender: {
    fontSize: 14,
    fontWeight: '700',
    color: '#202124',
    marginBottom: 2,
  },
  resultSubject: {
    fontSize: 13,
    color: '#202124',
    marginBottom: 2,
  },
  resultPreview: {
    fontSize: 13,
    color: '#5F6368',
  },
  resultTime: {
    fontSize: 12,
    color: '#5F6368',
    marginLeft: 8,
  },
  noResults: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 60,
  },
  noResultsText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#202124',
    marginTop: 16,
  },
  noResultsSub: {
    fontSize: 13,
    color: '#5F6368',
    marginTop: 6,
    textAlign: 'center',
  },
});

export default SearchScreen;