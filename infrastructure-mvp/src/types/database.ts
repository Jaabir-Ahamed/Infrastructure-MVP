export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          role: 'admin' | 'viewer'
          created_at: string
        }
        Insert: {
          id: string
          email: string
          role?: 'admin' | 'viewer'
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          role?: 'admin' | 'viewer'
          created_at?: string
        }
      }
      infrastructure_issues: {
        Row: {
          id: string
          title: string
          description: string | null
          severity: 'Low' | 'Medium' | 'High'
          latitude: number
          longitude: number
          image_url: string
          status: 'Reported' | 'In Progress' | 'Resolved'
          reported_by: string | null
          created_at: string
          updated_at: string | null
        }
        Insert: {
          id?: string
          title: string
          description?: string | null
          severity: 'Low' | 'Medium' | 'High'
          latitude: number
          longitude: number
          image_url: string
          status?: 'Reported' | 'In Progress' | 'Resolved'
          reported_by?: string | null
          created_at?: string
          updated_at?: string | null
        }
        Update: {
          id?: string
          title?: string
          description?: string | null
          severity?: 'Low' | 'Medium' | 'High'
          latitude?: number
          longitude?: number
          image_url?: string
          status?: 'Reported' | 'In Progress' | 'Resolved'
          reported_by?: string | null
          created_at?: string
          updated_at?: string | null
        }
      }
    }
  }
}

export type Profile = Database['public']['Tables']['profiles']['Row']
export type InfrastructureIssue = Database['public']['Tables']['infrastructure_issues']['Row']

