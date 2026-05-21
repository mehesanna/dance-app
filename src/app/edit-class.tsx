import { useLocalSearchParams, useRouter } from 'expo-router';

import { useDanceClasses } from '../context/DanceClassContext';

import { useEffect, useState } from 'react';

import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function EditClassScreen() {
  const { id } = useLocalSearchParams();

  const router = useRouter();

  const { classes, updateClass } = useDanceClasses();

  const danceClass = classes.find((item) => item.id === id);

  const [title, setTitle] = useState('');
  const [instructor, setInstructor] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');

  useEffect(() => {
    if (danceClass) {
      setTitle(danceClass.title);

      setInstructor(danceClass.instructor.name);

      setDate(danceClass.date);

      setLocation(danceClass.location.name);
    }
  }, [danceClass]);

  const handleSave = async () => {
    if (!danceClass) return;

    await updateClass({
      ...danceClass,

      title,

      instructor: {
        ...danceClass.instructor,
        name: instructor,
      },

      date,

      location: {
        ...danceClass.location,
        name: location,
      },
    });

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Dance Class</Text>

      <TextInput
        placeholder="Class title"
        placeholderTextColor="#9CA3AF"
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        accessibilityLabel="Edit class title"
      />

      <TextInput
        placeholder="Instructor"
        placeholderTextColor="#9CA3AF"
        style={styles.input}
        value={instructor}
        onChangeText={setInstructor}
        accessibilityLabel="Edit instructor"
      />

      <TextInput
        placeholder="Date"
        placeholderTextColor="#9CA3AF"
        style={styles.input}
        value={date}
        onChangeText={setDate}
        accessibilityLabel="Edit class date"
      />

      <TextInput
        placeholder="Location"
        placeholderTextColor="#9CA3AF"
        style={styles.input}
        value={location}
        onChangeText={setLocation}
        accessibilityLabel="Edit class location"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSave}
        accessibilityRole="button"
        accessibilityLabel="Save edited dance class"
      >
        <Text style={styles.buttonText}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    justifyContent: 'center',
    padding: 20,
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
    backgroundColor: '#3B82F6',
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