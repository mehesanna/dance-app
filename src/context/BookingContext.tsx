import { createContext, useContext, useEffect, useState } from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { Booking } from '../types/Booking';

type BookingContextType = {
  bookings: Booking[];

  addBooking: (booking: Booking) => Promise<void>;

  removeBooking: (
    classId: string,
    userEmail: string
  ) => Promise<void>;

  isBooked: (classId: string, userEmail: string) => boolean;
};

const BookingContext = createContext<BookingContextType>({
  bookings: [],

  addBooking: async () => {},

  removeBooking: async () => {},

  isBooked: () => false,
});

export const BookingProvider = ({ children }: any) => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    const data = await AsyncStorage.getItem('bookings');

    if (data) {
      setBookings(JSON.parse(data));
    }
  };

  const saveBookings = async (newBookings: Booking[]) => {
    setBookings(newBookings);

    await AsyncStorage.setItem(
      'bookings',
      JSON.stringify(newBookings)
    );
  };

  const addBooking = async (booking: Booking) => {
    const newBookings = [...bookings, booking];

    await saveBookings(newBookings);
  };

  const removeBooking = async (
    classId: string,
    userEmail: string
  ) => {
    const filtered = bookings.filter(
      (booking) =>
        !(
          booking.classId === classId &&
          booking.userEmail === userEmail
        )
    );

    await saveBookings(filtered);
  };

  const isBooked = (classId: string, userEmail: string) => {
    return bookings.some(
      (booking) =>
        booking.classId === classId &&
        booking.userEmail === userEmail
    );
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        addBooking,
        removeBooking,
        isBooked,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBookings = () => useContext(BookingContext);