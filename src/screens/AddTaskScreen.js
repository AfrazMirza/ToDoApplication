import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../theme/Colors';
import { StatusBar } from 'expo-status-bar';

const AddTaskScreen = ({ navigation, tasks, route, setTasks }) => {

  const { isEditMode, taskToEdit } = route.params || {};

  const [description, setDescription] = useState(isEditMode ? taskToEdit.description : '');

 const [title, setTitle] = useState(isEditMode ? taskToEdit.title : '');

  const [category, setCategory] = useState(isEditMode ? taskToEdit.category : 'Work');

  const [priority, setPriority] = useState(isEditMode ? taskToEdit.priority : 'Medium');

const [isTitleFocused, setIsTitleFocused] = useState(false);

const [isDescFocused, setIsDescFocused] = useState(false);

  // Save Tasks
const handleSave = () => {
    if (title.trim() === "") {
      alert("Please enter a task name!");
      return;
    }

    if (isEditMode) {
      // UPDATE LOGIC 
      const updatedTasks = tasks.map((t) => 
        t.id === taskToEdit.id ? { ...t, title, description, category, priority } : t
      );
      setTasks(updatedTasks);
    } else {
      // CREATE LOGIC
      const newTask = {
        id: Date.now().toString(),
        title: title,
        description: description,
        category: category,
        priority: priority,
        completed: false,
      };
      setTasks([newTask, ...tasks]);
    }

    navigation.goBack();
  };

 
  const getActivePriorityColor = (p) => {
    if (p === 'High') return Colors.danger;
    if (p === 'Medium') return Colors.accent;
    if (p === 'Low') return Colors.secondary;
    return Colors.border;
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.mainContainer}
    >
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
     
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={28} color={Colors.textMain} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{isEditMode ? "Edit Task" : "New Task"}</Text>
        </View>

        <Text style={styles.label}>WHAT IS TO BE DONE?</Text>
        <View style={[styles.inputWrapper, isTitleFocused && styles.inputFocused]}>
          <TextInput 
            style={styles.input}
            placeholder="finish your task..."
            placeholderTextColor={Colors.textSecondary}
            value={title}
            maxLength={25}       
            onFocus={() => setIsTitleFocused(true)}
            onBlur={() => setIsTitleFocused(false)}
            onChangeText={(text) => setTitle(text)}
          />
        </View>

<Text style={styles.label}>DESCRIPTION </Text>
    <View style={[styles.inputWrapper, { height: 100, alignItems: 'flex-start', paddingHorizontal: 0}, isDescFocused && styles.inputFocused]}>
      <TextInput 
        style={[styles.input, { flex: 1, 
        width: '100%', 
        textAlignVertical: 'top', 
        paddingTop: 15, 
        paddingHorizontal: 16 }]}
        placeholder="Add details (optional)..."
        placeholderTextColor={Colors.textSecondary}
        value={description}
        onChangeText={setDescription}
        onFocus={() => setIsDescFocused(true)}
    onBlur={() => setIsDescFocused(false)}
        multiline={true}        
        maxLength={50}        
      />
    </View>
    
        <Text style={styles.label}>CATEGORY</Text>
        <ScrollView 
  horizontal 
  showsHorizontalScrollIndicator={false} 
  contentContainerStyle={{ paddingVertical: 5 }}
>
        <View style={styles.selectorRow}>
          {['Work', 'Personal', 'Shopping','Health', 'Finance', 'Ideas', 'Home','Study', 'Travel', 'Social', 'Urgent'].map((cat) => (
            <TouchableOpacity 
              key={cat} 
              onPress={() => setCategory(cat)}
              style={[
                styles.chip, 
                category === cat && styles.activeChip
              ]}
            >
              <Text style={[styles.chipText, category === cat && styles.activeChipText]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        </ScrollView>

        <Text style={styles.label}>PRIORITY LEVEL</Text>
        <View style={styles.priorityRow}>
          {['Low', 'Medium', 'High'].map((p) => {
            const isActive = priority === p;
            const activeColor = getActivePriorityColor(p);
            
            return (
              <TouchableOpacity 
                key={p} 
                onPress={() => setPriority(p)}
                style={[
                  styles.priorityBtn, 
                  isActive && { borderColor: activeColor, backgroundColor: activeColor + '10' } 
                ]}
              >
                <View style={[styles.dot, { backgroundColor: isActive ? activeColor : Colors.border }]} />
                <Text style={[
                  styles.priorityBtnText, 
                  isActive && { color: activeColor, fontWeight: '700' }
                ]}>
                  {p}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
          <Text style={styles.saveBtnText}>{isEditMode ? "Save Changes" : "Create Your Task"}</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: Colors.white },
  scrollContent: { paddingHorizontal: 16},
  header: { flexDirection: 'row', alignItems: 'center'},
  backBtn: { padding: 8, marginLeft: -10 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: Colors.textMain, marginLeft: 10 },
  
  label: { fontSize: 12, fontWeight: '800', color: Colors.textSecondary, letterSpacing: 1, marginBottom: 12, marginTop: 25 },
  
  inputWrapper: {
    backgroundColor: Colors.background,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 60,
    justifyContent: 'center',
    borderWidth: 1.5,
   borderColor: Colors.border,
  },
  inputFocused: { borderColor: Colors.primary, backgroundColor: Colors.white },
  input: { fontSize: 18, color: Colors.textMain, fontWeight: '500' },

  selectorRow: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { 
    paddingHorizontal: 20, 
    paddingVertical: 10, 
    borderRadius: 12, 
    backgroundColor: Colors.background, 
    marginRight: 10, 
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border
  },
  activeChip: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { color: Colors.textSecondary, fontWeight: '600' },
  activeChipText: { color: Colors.white },

  priorityRow: { flexDirection: 'row', justifyContent: 'space-between' },
  priorityBtn: { 
    flex: 1, 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12, 
    borderRadius: 12, 
    borderWidth: 1.5, 
    borderColor: Colors.border,
    marginHorizontal: 4,
    backgroundColor: Colors.white
  },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  priorityBtnText: { color: Colors.textSecondary, fontSize: 14, fontWeight: '600' },

  saveBtn: { 
    backgroundColor: Colors.primary, 
    height: 60, 
    borderRadius: 18, 
    marginTop: 50, 
    flexDirection: 'row',
    justifyContent: 'center', 
    alignItems: 'center',
    elevation: 6,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  saveBtnText: { color: Colors.white, fontSize: 18, fontWeight: 'bold', marginRight: 10 }
});

export default AddTaskScreen;