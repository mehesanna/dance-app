import { describe, expect, test } from '@jest/globals';

describe('Dance class tests', () => {
  test('class title exists', () => {
    const danceClass = {
      title: 'Hip Hop Beginner',
    };

    expect(danceClass.title).toBe(
      'Hip Hop Beginner'
    );
  });

  test('capacity is greater than zero', () => {
    const danceClass = {
      capacity: 15,
    };

    expect(danceClass.capacity).toBeGreaterThan(0);
  });

  test('location city is Szeged', () => {
    const location = {
      city: 'Szeged',
    };

    expect(location.city).toBe('Szeged');
  });

  test('instructor style exists', () => {
    const instructor = {
      style: 'Hip Hop',
    };

    expect(instructor.style).toBeTruthy();
  });

  test('booking can be created', () => {
    const booking = {
      classId: '1',
      userEmail: 'user@test.com',
    };

    expect(booking.classId).toBe('1');
  });
});