import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';

import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useDanceClasses } from '../context/DanceClassContext';

export default function HomeScreen() {
  const { isLoggedIn, loading, logout, role } = useAuth();

  const { classes, deleteClass } = useDanceClasses();

  const {
    addBooking,
    removeBooking,
    isBooked,
  } = useBookings();

  const router = useRouter();

  const [search, setSearch] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.replace('/auth/login');
    }
  }, [isLoggedIn, loading]);

  const filteredClasses = useMemo(() => {
    const filtered = classes.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );

    return filtered.sort((a, b) => {
      if (sortAsc) {
        return a.title.localeCompare(b.title);
      }

      return b.title.localeCompare(a.title);
    });
  }, [classes, search, sortAsc]);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={{ color: 'white' }}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text
        style={styles.title}
        accessibilityRole="header"
      >
        Dance Booking App
      </Text>

      <Text style={styles.subtitle}>
        Book your favourite dance classes easily
      </Text>

      <Text style={styles.roleText}>
        Logged in as: {role.toUpperCase()}
      </Text>

      <TextInput
        placeholder="Search classes..."
        placeholderTextColor="#9CA3AF"
        style={styles.searchInput}
        value={search}
        onChangeText={setSearch}
        accessibilityLabel="Search dance classes"
      />

      <TouchableOpacity
        style={styles.sortButton}
        onPress={() => setSortAsc(!sortAsc)}
        accessibilityRole="button"
        accessibilityLabel="Sort dance classes"
      >
        <Text style={styles.buttonText}>
          Sort: {sortAsc ? 'A-Z' : 'Z-A'}
        </Text>
      </TouchableOpacity>

      {role === 'admin' && (
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/create-class')}
          accessibilityRole="button"
          accessibilityLabel="Add new dance class"
        >
          <Text style={styles.buttonText}>+ Add Class</Text>
        </TouchableOpacity>
      )}

      <FlatList
        data={filteredClasses}
        keyExtractor={(item) => item.id}
        style={{ width: '100%', marginTop: 20 }}
        renderItem={({ item }) => (
          <View
            style={styles.card}
            accessible={true}
            accessibilityLabel={`Dance class ${item.title}`}
          >
            <Text style={styles.cardTitle}>
              {item.title}
            </Text>

            <Text style={styles.cardText}>
              Instructor: {item.instructor.name}
            </Text>

            <Text style={styles.cardText}>
              Date: {item.date}
            </Text>

            <Text style={styles.cardText}>
              Location: {item.location.name}, {item.location.city}
            </Text>

            <Text style={styles.cardText}>
              Capacity: {item.capacity}
            </Text>

            {role === 'admin' && (
              <>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() =>
                    router.push(`/edit-class?id=${item.id}`)
                  }
                  accessibilityRole="button"
                  accessibilityLabel={`Edit ${item.title}`}
                >
                  <Text style={styles.buttonText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteClass(item.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`Delete ${item.title}`}
                >
                  <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
              </>
            )}

            {role === 'user' && (
              <>
                {isBooked(item.id, 'user@test.com') ? (
                  <TouchableOpacity
                    style={styles.cancelButton}
                    onPress={() =>
                      removeBooking(
                        item.id,
                        'user@test.com'
                      )
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`Cancel booking for ${item.title}`}
                  >
                    <Text style={styles.buttonText}>
                      Cancel Booking
                    </Text>
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    style={styles.bookButton}
                    onPress={() =>
                      addBooking({
                        id: Date.now().toString(),
                        classId: item.id,
                        userEmail: 'user@test.com',
                      })
                    }
                    accessibilityRole="button"
                    accessibilityLabel={`Book ${item.title}`}
                  >
                    <Text style={styles.buttonText}>
                      Book Class
                    </Text>
                  </TouchableOpacity>
                )}
              </>
            )}
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={logout}
        accessibilityRole="button"
        accessibilityLabel="Logout"
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  title: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    color: '#9CA3AF',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },

  roleText: {
    color: '#FBBF24',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },

  searchInput: {
    backgroundColor: '#1F2937',
    color: 'white',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },

  sortButton: {
    backgroundColor: '#3B82F6',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },

  addButton: {
    backgroundColor: '#10B981',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },

  card: {
    backgroundColor: '#1F2937',
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
  },

  cardTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  cardText: {
    color: '#D1D5DB',
    marginBottom: 4,
  },

  editButton: {
    backgroundColor: '#3B82F6',
    marginTop: 12,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  deleteButton: {
    backgroundColor: '#EF4444',
    marginTop: 12,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  bookButton: {
    backgroundColor: '#8B5CF6',
    marginTop: 12,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  cancelButton: {
    backgroundColor: '#F59E0B',
    marginTop: 12,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  logoutButton: {
    backgroundColor: '#EC4899',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 30,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});