import { getSingleNote } from "@/lib/api";

interface Props {
  params: Promise<{ id: string }>;
}

const Details = async ({ params }: Props) => {
  const { id } = await params;
  const note = await getSingleNote(id);

  return (
    note && (
      <div>
        <p>{note.content}</p>
      </div>
    )
  );
};

export default Details;
