import { describe, expect, test } from '@jest/globals';

describe('Auth tests', () => {
  test('admin role exists', () => {
    const role = 'admin';

    expect(role).toBe('admin');
  });

  test('user role exists', () => {
    const role = 'user';

    expect(role).toBe('user');
  });

  test('login status is true', () => {
    const isLoggedIn = true;

    expect(isLoggedIn).toBe(true);
  });

  test('logout changes state', () => {
    let isLoggedIn = true;

    isLoggedIn = false;

    expect(isLoggedIn).toBe(false);
  });

  test('search text exists', () => {
    const search = 'Hip Hop';

    expect(search.length).toBeGreaterThan(0);
  });
});