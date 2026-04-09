import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/Colors';
import TaskCard from '../components/TaskCard';
import { StatusBar } from 'expo-status-bar';

const HomeScreen = ({ navigation, tasks, setTasks }) => {
  const [search, setSearch] = useState('');

const totalCount = tasks.length;

const completedCount = tasks.filter(item => item.completed).length;

const [activeTab, setActiveTab] = useState('Active');

const activeCount = totalCount - completedCount;

  const [isFocused, setIsFocused] = useState(false);

  const filteredTasks = tasks.filter((item) => {
  
  const matchSearch = item.title.toLowerCase().includes(search.toLowerCase());
  
  const matchTab = activeTab === 'Active' ? item.completed === false : item.completed === true;

  return matchSearch && matchTab;
});

const handleEdit = (task) => {
  navigation.navigate('AddTask', { 
    taskToEdit: task, 
    isEditMode: true 
  });
};

const toggleStatus = (selectedId) => {
  const taskToChange = tasks.find(item => item.id === selectedId);

  if (taskToChange.completed === false) {
    Alert.alert(
      "Complete Task", 
      "Do you want to mark this task as completed?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Confirm", 
          onPress: () => {
            const newList = tasks.map((t) => {
              if (t.id === selectedId) {
                return { ...t, completed: true };
              }
              return t;
            });
            setTasks(newList);
          }
        }
      ]
    );
  } else {
    const newList = tasks.map((t) => {
      if (t.id === selectedId) {
        return { ...t, completed: false };
      }
      return t;
    });
    setTasks(newList);
  }
};

const deleteTask = (selectedId) => {
  Alert.alert(
    "Delete Task", 
    "Are you sure you want to permanently delete this task?",
    [
      { 
        text: "Cancel", 
        style: "cancel" 
      },
      { 
        text: "Delete", 
        style: "destructive", 
        onPress: () => {
          const remainingTasks = tasks.filter((item) => {
            return item.id !== selectedId;
          });
          setTasks(remainingTasks);
        }
      }
    ]
  );
};
return (
  <View style={styles.container}>
    <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
    <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Your Tasks</Text>
    </View>
     <View style={styles.badgesWrapper}>
         <View style={[styles.statusBadge, { backgroundColor: Colors.total+ '20' }]}>
      <Text style={[styles.statusText, { color: Colors.total }]}>{totalCount} TOTAL</Text>
    </View>
    <View style={[styles.statusBadge, { backgroundColor: Colors.primary + '20' }]}>
      <Text style={[styles.statusText, { color: Colors.primary }]}>{activeCount} ACTIVE</Text>
    </View>
    
    <View style={[styles.statusBadge, { backgroundColor: Colors.secondary + '20', marginLeft: 8 }]}>
      <Text style={[styles.statusText, { color: Colors.secondary }]}>{completedCount} DONE</Text>
    </View>
  </View>

    <View style={styles.tabContainer}>
  <TouchableOpacity 
    style={[styles.tab, activeTab === 'Active' && styles.activeTab]} 
    onPress={() => setActiveTab('Active')}
  >
    <Text style={[styles.tabText, activeTab === 'Active' && styles.activeTabText]}>
      Active
    </Text>
  </TouchableOpacity>

  <TouchableOpacity 
    style={[styles.tab, activeTab === 'Archive' && styles.activeTab]} 
    onPress={() => setActiveTab('Archive')}
  >
    <Text style={[styles.tabText, activeTab === 'Archive' && styles.activeTabText]}>
     Completed
    </Text>
  </TouchableOpacity>
</View>

   <View style={[
    styles.searchWrapper, 
    isFocused && styles.searchWrapperFocused 
  ]}>
    <Ionicons 
      name="search-outline" 
      size={20} 
      color={isFocused ? Colors.primary : Colors.textSecondary} 
    />
    
    <TextInput 
      placeholder="Find your task..." 
      style={styles.searchInput}
      placeholderTextColor={Colors.textSecondary}
      value={search}
      onFocus={() => setIsFocused(true)} 
      onBlur={() => setIsFocused(false)}   
      onChangeText={(text) => setSearch(text)}
    />

    {search.length > 0 && (
      <TouchableOpacity onPress={() => setSearch('')}>
        <Ionicons name="close-circle" size={20} color={Colors.textSecondary} />
      </TouchableOpacity>
    )}
  </View>

      <FlatList 
        data={filteredTasks}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TaskCard item={item} onDelete={() => deleteTask(item.id)} onEdit={handleEdit} onToggle={() => toggleStatus(item.id)} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tasks yet. Add one!</Text>}
      />

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}
      >
        <Ionicons name="add" size={30} color={Colors.white} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
 container: { flex: 1, backgroundColor: Colors.background, paddingHorizontal: 16},
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'flex-center', 
    marginBottom: 10
  },
  welcomeText: { fontSize: 14, color: Colors.textSecondary, fontWeight: '500' },
  headerTitle: { fontSize: 32, fontWeight: '800', color: Colors.textMain },
  badgesWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-evenly',
     marginBottom: 16
  },
  statusBadge: { 
    backgroundColor: Colors.primary, 
    paddingHorizontal: 10, 
    paddingVertical: 6, 
    marginBottom: 5,
    borderRadius: 20 
  },
  statusText: { color: Colors.white, fontSize: 12, fontWeight: 'bold' },
  searchWrapper: { 
    flexDirection: 'row', 
    backgroundColor: Colors.white, 
    paddingHorizontal: 16,
    height: 55,             
    borderRadius: 18, 
    alignItems: 'center',
    marginBottom: 25,
    borderWidth: 1.5,        
    borderColor: 'transparent', 
    elevation: 5,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  searchWrapperFocused: {
    borderColor: Colors.primary, 
    backgroundColor: Colors.white,
    shadowOpacity: 0.2,    
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: Colors.white,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.textSecondary,
  },
  activeTabText: {
    color: Colors.primary, 
  },
  searchInput: { 
    flex: 1, 
    marginLeft: 12, 
    fontSize: 16, 
    fontWeight: '500',         
    color: Colors.textMain 
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: Colors.primary,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5
  },
  empty: { textAlign: 'center', marginTop: 50, color: Colors.textSecondary }
});

export default HomeScreen;