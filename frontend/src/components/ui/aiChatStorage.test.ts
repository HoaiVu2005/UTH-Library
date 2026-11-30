import { describe, expect, it } from 'vitest';

import {
  consumeFreshChatOnLogin,
  getChatStorageKey,
  markFreshChatOnLogin,
  prepareSessionsForStorage,
  resolveChatSessionReload,
} from './aiChatStorage';

function createMemoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() { return values.size; },
    clear: () => values.clear(),
    getItem: (key) => values.get(key) ?? null,
    key: (index) => Array.from(values.keys())[index] ?? null,
    removeItem: (key) => { values.delete(key); },
    setItem: (key, value) => { values.set(key, value); },
  };
}

describe('getChatStorageKey', () => {
  it('isolates chat history by authenticated user and role', () => {
    expect(getChatStorageKey({ id: 12, role: 'student' })).toBe(
      'uthie_ai_chat_sessions_v2:student:12',
    );
    expect(getChatStorageKey({ id: 12, role: 'lecturer' })).toBe(
      'uthie_ai_chat_sessions_v2:lecturer:12',
    );
    expect(getChatStorageKey({ id: 99, role: 'admin' })).toBe(
      'uthie_ai_chat_sessions_v2:admin:99',
    );
  });

  it('uses an isolated anonymous key when authentication is unresolved', () => {
    expect(getChatStorageKey(null)).toBe('uthie_ai_chat_sessions_v2:anonymous');
  });
});

describe('fresh chat after login', () => {
  it('starts a new chat once for the account that has just logged in', () => {
    const storage = createMemoryStorage();
    const student = { id: 12, role: 'student' };
    const librarian = { id: 99, role: 'librarian' };

    markFreshChatOnLogin(student, storage);

    expect(consumeFreshChatOnLogin(librarian, storage)).toBe(false);
    expect(consumeFreshChatOnLogin(student, storage)).toBe(true);
    expect(consumeFreshChatOnLogin(student, storage)).toBe(false);
  });

  it('reloads a fresh session when the same account key becomes active again', () => {
    const storage = createMemoryStorage();
    const student = { id: 12, role: 'student' };
    const key = getChatStorageKey(student);
    markFreshChatOnLogin(student, storage);

    expect(resolveChatSessionReload(key, key, student, storage)).toEqual({
      shouldReload: true,
      shouldStartFresh: true,
    });
    expect(resolveChatSessionReload(key, key, student, storage)).toEqual({
      shouldReload: false,
      shouldStartFresh: false,
    });
  });
});

describe('prepareSessionsForStorage', () => {
  it('keeps the conversation while removing duplicated dashboard payloads', () => {
    const sessions = [
      {
        id: 'session-1',
        title: 'Thống kê quá hạn',
        createdAt: 1,
        messages: [
          {
            id: 'ai-1',
            sender: 'ai',
            text: 'Có 3 bạn đọc quá hạn.',
            timestamp: '10:00',
            admin_stats: { overdue_students: Array.from({ length: 200 }, (_, id) => ({ id })) },
            overdue_students: Array.from({ length: 200 }, (_, id) => ({ id })),
            suggested_books: [{ id: 1, title: 'Sách mẫu' }],
          },
        ],
      },
    ];

    const prepared = prepareSessionsForStorage(sessions);
    const storedMessage = prepared[0].messages[0];

    expect(storedMessage.text).toBe('Có 3 bạn đọc quá hạn.');
    expect(storedMessage.suggested_books).toEqual([{ id: 1, title: 'Sách mẫu' }]);
    expect(storedMessage).not.toHaveProperty('admin_stats');
    expect(storedMessage).not.toHaveProperty('overdue_students');
  });

  it('limits retained sessions and messages without dropping the newest conversation', () => {
    const sessions = Array.from({ length: 30 }, (_, sessionIndex) => ({
      id: `session-${sessionIndex}`,
      title: `Phiên ${sessionIndex}`,
      createdAt: 30 - sessionIndex,
      messages: Array.from({ length: 140 }, (_, messageIndex) => ({
        id: `message-${sessionIndex}-${messageIndex}`,
        sender: messageIndex % 2 ? 'ai' : 'user',
        text: `Tin nhắn ${messageIndex}`,
        timestamp: '10:00',
      })),
    }));

    const prepared = prepareSessionsForStorage(sessions);

    expect(prepared).toHaveLength(20);
    expect(prepared[0].id).toBe('session-0');
    expect(prepared[0].messages).toHaveLength(100);
    expect(prepared[0].messages[0].text).toBe('Tin nhắn 40');
    expect(prepared[0].messages[99].text).toBe('Tin nhắn 139');
  });
});
