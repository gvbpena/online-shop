import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export interface User {
  id: string
  name: string
  email: string
}

interface StoredUser extends User {
  password: string
}

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
}

const USERS_KEY = 'vault-users'
const SESSION_KEY = 'vault-session'

const AuthContext = createContext<AuthContextValue | null>(null)

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? (JSON.parse(raw) as StoredUser[]) : []
  } catch {
    return []
  }
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function loadSession(): User | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

function saveSession(user: User | null) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(SESSION_KEY)
  }
}

function ensureDemoUser() {
  const users = loadUsers()
  const hasDemo = users.some((u) => u.email === 'demo@vault.com')
  if (!hasDemo) {
    users.push({
      id: 'demo-user',
      name: 'Demo User',
      email: 'demo@vault.com',
      password: 'demo123',
    })
    saveUsers(users)
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    ensureDemoUser()
    setUser(loadSession())
    setIsLoading(false)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const normalized = email.trim().toLowerCase()
    const found = loadUsers().find(
      (u) => u.email === normalized && u.password === password,
    )
    if (!found) {
      throw new Error('Invalid email or password')
    }
    const session: User = {
      id: found.id,
      name: found.name,
      email: found.email,
    }
    setUser(session)
    saveSession(session)
  }, [])

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const normalized = email.trim().toLowerCase()
      const users = loadUsers()
      if (users.some((u) => u.email === normalized)) {
        throw new Error('An account with this email already exists')
      }
      const newUser: StoredUser = {
        id: crypto.randomUUID(),
        name: name.trim(),
        email: normalized,
        password,
      }
      users.push(newUser)
      saveUsers(users)
      const session: User = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      }
      setUser(session)
      saveSession(session)
    },
    [],
  )

  const logout = useCallback(() => {
    setUser(null)
    saveSession(null)
  }, [])

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
