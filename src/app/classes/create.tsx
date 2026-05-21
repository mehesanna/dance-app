import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, TextInput, View } from 'react-native';
import { useDanceClasses } from '../../context/DanceClassContext';

export default function CreateClassScreen() {
  const { addClass } = useDanceClasses();
  const router = useRouter();

  const [title, setTitle] = useState('');

  const handleAdd = async () => {
    await addClass({
      id: Date.now().toString(),
      title,
      instructor: {
        id: 'i1',
        name: 'Unknown',
        style: 'Mixed',
      },
      date: '2026-01-01',
      location: {
        id: 'l1',
        name: 'Studio',
        city: 'Szeged',
      },
      capacity: 10,
    });

    router.back();
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Class name"
        value={title}
        onChangeText={setTitle}
      />

      <Button title="Add" onPress={handleAdd} />
    </View>
  );
}