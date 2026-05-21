import { useState } from 'react';

import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';

import { useDanceClasses } from '../context/DanceClassContext';

export default function CreateClassScreen() {
  const router = useRouter();

  const { addClass } = useDanceClasses();

  const [title, setTitle] = useState('');
  const [instructor, setInstructor] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');

  const handleCreate = async () => {
    if (!title || !instructor || !date || !location) {
      return;
    }

    await addClass({
      id: Date.now().toString(),

      title,

      instructor: {
        id: Date.now().toString(),
        name: instructor,
        style: 'Mixed',
      },

      date,

      location: {
        id: Date.now().toString(),
        name: location,
        city: 'Szeged',
      },

      capacity: 15,
    });

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Dance Class</Text>

      <TextInput
        placeholder="Class title"
        placeholderTextColor="#9CA3AF"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        accessibilityLabel="Class title input"
      />

      <TextInput
        placeholder="Instructor"
        placeholderTextColor="#9CA3AF"
        style={styles.input}
        value={instructor}
        onChangeText={setInstructor}
        accessibilityLabel="Instructor input"
      />

      <TextInput
        placeholder="Date"
        placeholderTextColor="#9CA3AF"
        style={styles.input}
        value={date}
        onChangeText={setDate}
        accessibilityLabel="Date input"
      />

      <TextInput
        placeholder="Location"
        placeholderTextColor="#9CA3AF"
        style={styles.input}
        value={location}
        onChangeText={setLocation}
        accessibilityLabel="Location input"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleCreate}
        accessibilityRole="button"
        accessibilityLabel="Create dance class"
      >
        <Text style={styles.buttonText}>Create</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    padding: 20,
    justifyContent: 'center',
  },

  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },

  input: {
    backgroundColor: '#1F2937',
    color: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },

  button: {
    backgroundColor: '#10B981',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});