import { useEffect, useState } from "react"
import axios from "axios"
import SearchBar from "./components/SearchBar"
import UserList from "./components/UserList"
import Navbar from "./components/Navbar"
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
        const response = await axios.get<User[]>("https://jsonplaceholder.typicode.com/users")
        setUsers(response.data)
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
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white">
      <Navbar />
      <div className="p-6">
        <h1 className="text-4xl font-bold text-center mb-8">
          User Directory
        </h1>

        <div>
          
          <ul className="list-disc list-inside space-y-1 text-sm text-gray-200">
           
          </ul>
        </div>

        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        <UserList
          users={filteredUsers}
          expandedUserId={expandedUserId}
          setExpandedUserId={setExpandedUserId}
        />
      </div>
    </div>
  )
}

export default App