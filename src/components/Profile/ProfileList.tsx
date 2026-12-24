import ProfileItem from "./ProfileItem";
import type { Note } from "./type";

export type ProfileListProps = {
  notes: Note[];
  onDelete: (id: number) => void;
};
function ProfileList({ notes, onDelete }: ProfileListProps) {
  return (
    <div>
      <ul>
        {notes.map((note) => (
          <ProfileItem key={note.id} note={note} onDelete={onDelete} />
        ))}
      </ul>
    </div>
  );
}

export default ProfileList;
