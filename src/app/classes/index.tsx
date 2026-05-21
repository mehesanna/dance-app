import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDanceClasses } from '../../context/DanceClassContext';

export default function ClassesScreen() {
  const { classes, deleteClass } = useDanceClasses();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={classes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 15 }}>
            <Text>{item.title}</Text>
            <Text>{item.instructor.name}</Text>

            <TouchableOpacity onPress={() => deleteClass(item.id)}>
              <Text style={{ color: 'red' }}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}