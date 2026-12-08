import type { Note } from '@/types/note';
import type { User } from '@/types/user';
import { api } from './api';

export interface FetchNotesParams {
  page: number;
  perPage?: number;
  search?: string;
  tag?: string;
}
export interface AuthRequest {
  email: string;
  password: string;
}
export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export async function fetchNotes({
  page,
  perPage = 12,
  search,
  tag,
}: FetchNotesParams) {
  const { data } = await api.get<FetchNotesResponse>('/notes', {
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
  return (await api.get<Note>(`/notes/${id}`)).data;
}
export async function createNote(
  note: Pick<Note, 'title' | 'content' | 'tag'>,
) {
  return (await api.post<Note>('/notes', note)).data;
}
export async function deleteNote(id: string) {
  return (await api.delete<Note>(`/notes/${id}`)).data;
}
export async function register(body: AuthRequest) {
  return (await api.post<User>('/auth/register', body)).data;
}
export async function login(body: AuthRequest) {
  return (await api.post<User>('/auth/login', body)).data;
}
export async function logout() {
  await api.post('/auth/logout');
}
export async function checkSession() {
  return (await api.get<{ success: boolean }>('/auth/session')).data.success;
}
export async function getMe() {
  return (await api.get<User>('/users/me')).data;
}
export async function updateMe(body: { username: string }) {
  return (await api.patch<User>('/users/me', body)).data;
}
