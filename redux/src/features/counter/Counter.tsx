import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { deleteUser } from './counterSlice'

export function Counter() {
  const users = useAppSelector((state) => state.users.users)
  const dispatch = useAppDispatch()
  const [search, setSearch] = useState('')

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div>
      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filteredUsers.map((u) => (
        <div key={u.id}>
          <span>
            {u.name} {u.age}
          </span>
          <button type="button" onClick={() => dispatch(deleteUser(u.id))}>
            delete
          </button>
        </div>
      ))}
    </div>
  )
}
