import { useEffect, useState } from "react"
import SearchBar from "./components/SearchBar"
import UserList from "./components/UserList"
import type { User } from "./types/user"

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [expandedUserId, setExpandedUserId] = useState<number | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users")
        if (!res.ok) throw new Error("Failed to fetch users")
        const data: User[] = await res.json()
        setUsers(data)
      } catch (error) {
        console.error(error)
        setError("Something went wrong")
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const filteredUsers = users.filter(user => {
    const search = searchTerm.toLowerCase()
    return (
      user.name.toLowerCase().includes(search) ||
      user.username.toLowerCase().includes(search) ||
      user.address.city.toLowerCase().includes(search)
    )
  })

  if (loading) {
    return <div className="text-center mt-20">Loading...</div>
  }

  if (error) {
    return <div className="text-center mt-20 text-red-500">{error}</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-8">
        User Directory
      </h1>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <UserList
        users={filteredUsers}
        expandedUserId={expandedUserId}
        setExpandedUserId={setExpandedUserId}
      />
    </div>
  )
}

export default App