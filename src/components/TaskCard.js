import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons, Octicons } from '@expo/vector-icons';
import { Colors } from '../theme/Colors';

const TaskCard = ({ item, onToggle, onDelete, onEdit }) => {

  const getPriorityColor = () => {
    if (item.priority === 'High') return Colors.danger;
    if (item.priority === 'Medium') return Colors.accent;
    return Colors.secondary;
  };

  return (
    <View style={[styles.cardContainer, { borderWidth: 0.5, borderColor: getPriorityColor()} ]}>
      <View style={[styles.priorityLine, { backgroundColor: getPriorityColor()}]} />
      
      <View style={styles.mainRow}>
        <TouchableOpacity onPress={onToggle} style={[styles.checkButton]} disabled={item.completed}>
          <Octicons
            name="checklist" 
            size={24} 
            color={item.completed ? Colors.secondary : Colors.textSecondary} 
            style={item.completed ? { opacity: 1 } : { opacity: 0.5 }}
          />
        </TouchableOpacity>

        <View style={styles.textContainer}>
          <Text 
    style={[styles.title, item.completed && styles.completedText]}
    numberOfLines={1}        
    ellipsizeMode="tail"  
  >
    {item.title}
  </Text>
  {item.description ? (
    <Text style={[styles.descText, item.completed && styles.completedText]} numberOfLines={2} ellipsizeMode="tail">
      {item.description}
    </Text>
  ) : null}
          <View style={styles.metaRow}>
            <Text style={[styles.categoryTag, item.completed && styles.completedText]}>{item.category}</Text>
            <Text style={styles.line}>|</Text>
            <Text style={[styles.priorityText, item.completed && styles.completedText, { color: getPriorityColor(),  }]}>{item.priority}</Text>
          </View>
        </View>
<View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, }}>
  {!item.completed && (
        <TouchableOpacity 
          onPress={() => onEdit(item)}
          style={styles.editButton}
        >
          <Octicons name="pencil" size={20} color={Colors.primary} />
        </TouchableOpacity>
)}
        <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteButton}>
          <Ionicons name="trash-bin-outline" size={20} color={Colors.danger} />
        </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: Colors.cardBg,
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: 'row',
    overflow: 'hidden', 
  },
  priorityLine: {
    width: 8,
  },
  mainRow: {
    flex: 1,
    flexDirection: 'row',
    padding: 16,
    alignItems: 'center',
  },
  checkButton: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textMain,
    letterSpacing: 0.3,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: Colors.textSecondary,
    opacity: 0.6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  categoryTag: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    textTransform: 'uppercase',
  },
  line: {
    marginHorizontal: 6,
    fontWeight: '900',
    color: Colors.textSecondary,
    fontSize: 16,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '600',
  },
  editButton: {
 padding: 8,
    backgroundColor: Colors.primary + '20',
    borderRadius: 10,
  },
  deleteButton: {
    padding: 8,
    backgroundColor: Colors.danger + '20',
    borderRadius: 10,
  },
});

export default TaskCard;