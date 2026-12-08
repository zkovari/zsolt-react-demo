import { Avatar } from "@mui/material";


export default function UserAvatar({ user }) {

    return (
        <Avatar src={user.photoURL} alt={user.displayName ?? user.email}>
            {(user.displayName?.[0] ?? user.email?.[0]).toUpperCase()}
        </Avatar>
    );

}