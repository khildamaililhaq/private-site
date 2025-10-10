import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ymdtxtoqywisllxixvig.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InltZHR4dG9xeXdpc2xseGl4dmlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc2NjExNjUsImV4cCI6MjA3MzIzNzE2NX0.IEg4TMI3J3K0qL7KCXzDctX9p1ZmiyB2-lU6SyAUhMI'

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey)

// Database table names
export const TABLES = {
  PROFILE: 'profile',
  CONTACT: 'contact',
  SKILLS: 'skills',
  EDUCATION: 'education',
  EXPERIENCES: 'experiences',
  PROJECTS: 'projects'
} as const

// Helper function to handle Supabase errors
export function handleSupabaseError(error: any) {
  console.error('Supabase error:', error)
  return {
    success: false,
    error: error.message || 'An error occurred'
  }
}

// Helper function to handle successful responses
export function handleSupabaseSuccess<T>(data: T) {
  return {
    success: true,
    data
  }
}

// Authentication utilities
export const auth = {
  // Sign up with email and password
  async signUp(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      })

      if (error) {
        return handleSupabaseError(error)
      }

      return handleSupabaseSuccess(data)
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Sign in with email and password
  async signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        return handleSupabaseError(error)
      }

      return handleSupabaseSuccess(data)
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Sign out
  async signOut() {
    try {
      const { error } = await supabase.auth.signOut()

      if (error) {
        return handleSupabaseError(error)
      }

      return handleSupabaseSuccess(null)
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Get current user
  async getCurrentUser() {
    try {
      const { data: { user }, error } = await supabase.auth.getUser()

      if (error) {
        return handleSupabaseError(error)
      }

      return handleSupabaseSuccess(user)
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Get session
  async getSession() {
    try {
      const { data: { session }, error } = await supabase.auth.getSession()

      if (error) {
        return handleSupabaseError(error)
      }

      return handleSupabaseSuccess(session)
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Reset password
  async resetPassword(email: string) {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })

      if (error) {
        return handleSupabaseError(error)
      }

      return handleSupabaseSuccess(null)
    } catch (error) {
      return handleSupabaseError(error)
    }
  },

  // Update password
  async updatePassword(password: string) {
    try {
      const { error } = await supabase.auth.updateUser({
        password
      })

      if (error) {
        return handleSupabaseError(error)
      }

      return handleSupabaseSuccess(null)
    } catch (error) {
      return handleSupabaseError(error)
    }
  }
}