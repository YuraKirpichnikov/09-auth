import { cookies } from 'next/headers';
import type { Note } from '@/types/note';
import type { User } from '@/types/user';
import type { FetchNotesParams, FetchNotesResponse } from './clientApi';
import { api } from './api';

async function withCookies() {
  const cookieStore = await cookies();
  return { headers: { Cookie: cookieStore.toString() } };
}

export async function fetchNotes({
  page,
  perPage = 12,
  search,
  tag,
}: FetchNotesParams) {
  const { data } = await api.get<FetchNotesResponse>('/notes', {
    ...(await withCookies()),
    params: {
      page,
      perPage,
      search: search || undefined,
      tag: tag || undefined,
    },
  });
  return data;
}
export async function fetchNoteById(id: string) {
  return (await api.get<Note>(`/notes/${id}`, await withCookies())).data;
}
export async function getMe() {
  return (await api.get<User>('/users/me', await withCookies())).data;
}
export async function checkSession() {
  return api.get<{ success: boolean }>('/auth/session', await withCookies());
}
