interface Props {
  searchTerm: string
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>
}

function SearchBar({ searchTerm, setSearchTerm }: Props) {
  return (
    <div className="mb-8 flex justify-center">
      <input
        type="text"
        placeholder="Search by name, username, or city..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full max-w-xl p-3 rounded-xl bg-white/10 border border-white/20 focus:outline-none"
      />
    </div>
  )
}

export default SearchBar