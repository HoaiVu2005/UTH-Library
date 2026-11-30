import { describe, expect, it } from 'vitest';
import type { RouteObject } from 'react-router-dom';

import { router } from './Router';

const collectPaths = (routes: RouteObject[]): string[] => routes.flatMap((route) => [
  route.path,
  ...collectPaths(route.children || []),
].filter((path): path is string => Boolean(path)));

describe('application routes', () => {
  it('provides complete password recovery routes', () => {
    const paths = collectPaths(router.routes);

    expect(paths).toContain('/forgot-password');
    expect(paths).toContain('/reset-password');
  });

  it('registers every public, patron, and staff workspace', () => {
    const paths = collectPaths(router.routes);

    [
      '/', '/login', '/forgot-password', '/reset-password',
      'search', 'books/:id', 'digital-library', 'digital-library/:id',
      'dashboard', 'loans', 'reservations', 'fines', 'suggestions',
      'notifications', 'profile', 'digital-library/my-history',
      'admin', 'circulation', 'books', 'copies', 'categories', 'users',
      'reports', 'audit', 'settings',
    ].forEach((path) => expect(paths).toContain(path));
  });
});
