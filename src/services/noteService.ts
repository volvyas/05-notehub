import axios from "axios";
import type { BaseNote, Note } from "../types/notes";

const baseUrl = import.meta.env.VITE_BASE_URL;
const apiKey = import.meta.env.VITE_TOKEN;

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

export async function fetchNotes(
  query: string,
  page: number,
  perPage: number,
  tag: string,
  sortBy: string,
): Promise<FetchNotesResponse> {
  const response = await axios.get<FetchNotesResponse>(`${baseUrl}/notes`, {
    params: {
      query,
      page,
      perPage: perPage,
      tag,
      sortBy,
    },
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });
  return response.data;
}

export async function createNote(note: BaseNote): Promise<Note> {
  const response = await axios.post<Note>(`${baseUrl}/notes`, {
    params: { ...note },
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });
  return response.data;
}

export async function updateNote(note: Note): Promise<Note> {
  const response = await axios.put<Note>(`${baseUrl}/notes/${note.id}`, {
    params: { ...note },
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });
  return response.data;
}

export async function patchNote(note: Note): Promise<Note> {
  const response = await axios.patch<Note>(`${baseUrl}/notes/${note.id}`, {
    params: { ...note },
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });
  return response.data;
}

export async function deleteNote(note: Note): Promise<Note> {
  const response = await axios.delete<Note>(`${baseUrl}/notes/${note.id}`, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
    },
  });
  return response.data;
}
