import { Note } from "@/types/note";
import axios from "axios";

export interface NoteResponse {
  notes: Note[];
  total: number;
}

axios.defaults.baseURL = "https://notehub-public.goit.study/api";

export const getNotes = async () => {
  const { data } = await axios.get<NoteResponse>("/notes");
  return data.notes;
};

export const getSingleNote = async (id: string) => {
  const { data } = await axios.get<Note>(`/notes${id}`);
  return data;
};
