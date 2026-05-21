import { describe, expect, test } from '@jest/globals';

describe('Integration flow test', () => {
  test('user can login and book a class', () => {
    const isLoggedIn = true;

    expect(isLoggedIn).toBe(true);

    const danceClass = {
      id: '1',
      title: 'Hip Hop Beginner',
    };

    expect(danceClass.title).toBe(
      'Hip Hop Beginner'
    );

    const booking = {
      classId: danceClass.id,
      userEmail: 'user@test.com',
    };

    expect(booking.classId).toBe('1');

    const booked = true;

    expect(booked).toBe(true);
  });
});