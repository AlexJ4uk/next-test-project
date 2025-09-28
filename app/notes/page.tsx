import NoteList from "@/components/NoteList/NoteList";
import { getNotes } from "@/lib/api";

const Notes = async () => {
  const notes = await getNotes();

  return <div>{notes?.length > 0 && <NoteList items={notes} />}</div>;
};

export default Notes;
