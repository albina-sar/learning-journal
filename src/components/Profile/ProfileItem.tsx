import type { Note } from "./type";
import Profile from "./Profile";

export type ProfileItemProps = {
    note: Note
    onDelete: (id: number) => void
}

function ProfileItem ({note, onDelete}: ProfileItemProps) {

    return(
        <div>
            <li>{note.text}
            <button onClick={() => onDelete(note.id)}>❌</button></li>
        </div>
    )
}

export default ProfileItem