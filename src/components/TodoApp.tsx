import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useMemo, useState } from 'react';

interface Task {
  id: string;
  task: string;
  complete: boolean;
}

const TodoApp = () => {
  const [input, setInput] = useState<string>('');
  const [task, setTask] = useState<Task[]>([]);

  const renderItem = ({ item }: { item: Task }) => {
    return (
      <TouchableOpacity
        onPress={() => toggleComplete(item.id)}
        onLongPress={() => deleteTask(item.id)}
      >
        <View style={styles.item}>
          <Text
            style={[
              styles.taskTxt,
              { textDecorationLine: item.complete ? 'line-through' : 'none' },
            ]}
          >
            {item.task}
          </Text>
          <Text style={styles.taskTxt}>{item.complete ? 'completed' : ''}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const completedCount = useMemo(
    () => task.filter(item => item.complete === true).length,
    [task],
  );

  const toggleComplete = (id: string) => {
    setTask(prev =>
      prev.map(item =>
        item.id === id ? { ...item, complete: !item.complete } : item,
      ),
    );
  };

  const addTask = () => {
    const newTask = {
      id: Date.now().toString(),
      task: input,
      complete: false,
    };
    setTask(prevTask => [...prevTask, newTask]);
    setInput('');
    console.log(task);
  };

  const deleteTask = (id: string) => {
    setTask(prev => prev.filter(item => item.id !== id));
  };

  const deleteAll = () => {
    setTask([]);
  };

  return (
    <View style={styles.main}>
      <View style={styles.todoContainer}>
        <Text style={styles.heading}>Todo List</Text>
      </View>

      <View style={styles.inputView}>
        <TextInput
          placeholder="Enter tasks..."
          value={input}
          onChangeText={text => setInput(text)}
          style={styles.input}
        />

        <Pressable style={styles.bttn} onPress={addTask}>
          <Text style={styles.btntxt}>Add</Text>
        </Pressable>
      </View>
      <View style={styles.countHeader}>
        <Pressable style={styles.deleteBtn} onPress={deleteAll}>
          <Text style={styles.deleteTxt}>Delete All</Text>
        </Pressable>

        <Text style={styles.countTxt}>Total Task : {task.length}</Text>
        <Text style={styles.countTxt}>Completed Task : {completedCount}</Text>
      </View>

      <FlatList
        data={task}
        renderItem={renderItem}
        contentContainerStyle={{ flex: 1 }}
        ItemSeparatorComponent={<View style={styles.itemseparator} />}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default TodoApp;

const styles = StyleSheet.create({
  main: {
    flex: 1,
  },
  todoContainer: {
    alignItems: 'center',
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#118DFF',
  },
  input: {
    borderColor: 'gray',
    borderWidth: 2,
    borderRadius: 7,
    padding: 15,
    flex: 1,
  },
  inputView: {
    marginTop: 15,
    marginRight: 75,
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  bttn: {
    height: 60,
    width: 80,
    backgroundColor: 'blue',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  btntxt: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  itemseparator: {
    height: 1,
    backgroundColor: 'gray',
  },
  taskTxt: {
    fontWeight: 'bold',
      fontSize: 20,
    width: "50%"
  },
  item: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    height: 60,
    marginVertical: 8,
    borderRadius: 10,
      flexDirection: 'row',
    gap: 10
  },
  countHeader: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 20,
  },
  countTxt: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#C83D95',
  },
  deleteBtn: {
    height: 40,
    width: 80,
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  deleteTxt: {
    fontSize: 15,
    fontWeight: 'bold',
    color: 'white',
  },
});
