import type { User } from "../types/user"
import UserCard from "./UserCard"

interface Props {
  users: User[]
  expandedUserId: number | null
  setExpandedUserId: React.Dispatch<React.SetStateAction<number | null>>
}

function UserList({ users, expandedUserId, setExpandedUserId }: Props) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map(user => (
        <UserCard
          key={user.id}
          user={user}
          expandedUserId={expandedUserId}
          setExpandedUserId={setExpandedUserId}
        />
      ))}
    </div>
  )
}

export default UserList