"use client"
import { useEffect, useState } from "react"

type User = {
  id: string
  name: string
  email: string
}

export default function Page() {
  const [query, setQuery] = useState("")
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    setIsLoading(true)

    fetch(`/api/users?q=${query}`)
      .then((response) => response.json())
      .then((data) => {
        setUsers(data)
      })
      .catch((error) => {
        setError(error.message)
      })
  })

  return (
    <div>
      <input
        placeholder="Search users"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      {isLoading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      <ul>
        {users.map((user, index) => (
          <li key={index}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  )
}
