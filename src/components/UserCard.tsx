import type { User } from "../types/user"

interface Props {
  user: User
  expandedUserId: number | null
  setExpandedUserId: React.Dispatch<React.SetStateAction<number | null>>
}

function UserCard({ user, expandedUserId, setExpandedUserId }: Props) {
  const isExpanded = expandedUserId === user.id

  const handleClick = () => {
    setExpandedUserId(prev => (prev === user.id ? null : user.id))
  }

  return (
    <div
      onClick={handleClick}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col items-center text-center"
    >
      <img
        src={`https://i.pravatar.cc/150?u=${user.id}`}
        alt={user.name}
        className="w-20 h-20 rounded-full mb-4"
      />
      <h2 className="text-xl font-semibold">{user.name}</h2>
      <p className="text-gray-300">{user.email}</p>
      <p className="text-indigo-400 text-sm">{user.company.name}</p>

      {isExpanded && (
        <div className="mt-4 text-sm text-gray-300 space-y-1">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> {user.website}</p>
          <p>
            <strong>Address:</strong>{" "}
            {user.address.street}, {user.address.suite},{" "}
            {user.address.city}, {user.address.zipcode}
          </p>
          <p>
            <strong>Catch Phrase:</strong>{" "}
            {user.company.catchPhrase}
          </p>
        </div>
      )}
    </div>
  )
}

export default UserCard