import { createContext, useContext, useEffect, useState } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { DanceClass } from '../types/DanceClass';

type DanceClassContextType = {
  classes: DanceClass[];

  addClass: (item: DanceClass) => Promise<void>;

  deleteClass: (id: string) => Promise<void>;

  updateClass: (updatedClass: DanceClass) => Promise<void>;
};

const DanceClassContext = createContext<DanceClassContextType>({
  classes: [],

  addClass: async () => {},

  deleteClass: async () => {},

  updateClass: async () => {},
});

export const DanceClassProvider = ({ children }: any) => {
  const [classes, setClasses] = useState<DanceClass[]>([
    {
      id: '1',

      title: 'Standard Beginner',

      instructor: {
        id: 'i1',
        name: 'Anna',
        style: 'Standard',
      },

      date: '2026.05.20.',

      location: {
        id: 'l1',
        name: 'Studio A',
        city: 'Szeged',
      },

      capacity: 15,
    },

    {
      id: '2',

      title: 'Latin Advanced',

      instructor: {
        id: 'i2',
        name: 'Ferenc',
        style: 'Latin',
      },

      date: '2026.05.22.',

      location: {
        id: 'l2',
        name: 'Studio B',
        city: 'Szeged',
      },

      capacity: 15,
    },
  ]);

  useEffect(() => {
    loadClasses();
  }, []);

  const loadClasses = async () => {
    const data = await AsyncStorage.getItem('classes');

    if (data) {
      setClasses(JSON.parse(data));
    }
  };

  const saveClasses = async (newClasses: DanceClass[]) => {
    setClasses(newClasses);

    await AsyncStorage.setItem(
      'classes',
      JSON.stringify(newClasses)
    );
  };

  const addClass = async (item: DanceClass) => {
    const newClasses = [...classes, item];

    await saveClasses(newClasses);
  };

  const deleteClass = async (id: string) => {
    const filtered = classes.filter((item) => item.id !== id);

    await saveClasses(filtered);
  };

  const updateClass = async (updatedClass: DanceClass) => {
    const updated = classes.map((item) =>
      item.id === updatedClass.id ? updatedClass : item
    );

    await saveClasses(updated);
  };

  return (
    <DanceClassContext.Provider
      value={{
        classes,
        addClass,
        deleteClass,
        updateClass,
      }}
    >
      {children}
    </DanceClassContext.Provider>
  );
};

export const useDanceClasses = () =>
  useContext(DanceClassContext);