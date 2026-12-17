export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          merchant_id: string | null
          read_at: string | null
          title: string
          type: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          merchant_id?: string | null
          read_at?: string | null
          title: string
          type: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          merchant_id?: string | null
          read_at?: string | null
          title?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_notifications_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
        ]
      }
      campaigns: {
        Row: {
          body: string
          channel: string
          created_at: string
          id: string
          merchant_id: string
          recipients: number
          segment_id: string | null
          segment_name: string
          sent: number
          status: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          body: string
          channel: string
          created_at?: string
          id?: string
          merchant_id: string
          recipients?: number
          segment_id?: string | null
          segment_name: string
          sent?: number
          status?: string
          subject?: string | null
        }
        Update: {
          body?: string
          channel?: string
          created_at?: string
          id?: string
          merchant_id?: string
          recipients?: number
          segment_id?: string | null
          segment_name?: string
          sent?: number
          status?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaigns_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaigns_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "crm_segments"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          consent_at: string | null
          consent_ip: string | null
          created_at: string
          email: string | null
          id: string
          marketing_consent: boolean
          merchant_id: string | null
          name: string | null
          phone: string | null
          terms_accepted: boolean
        }
        ComputedFields: never
        Insert: {
          consent_at?: string | null
          consent_ip?: string | null
          created_at?: string
          email?: string | null
          id?: string
          marketing_consent?: boolean
          merchant_id?: string | null
          name?: string | null
          phone?: string | null
          terms_accepted?: boolean
        }
        Update: {
          consent_at?: string | null
          consent_ip?: string | null
          created_at?: string
          email?: string | null
          id?: string
          marketing_consent?: boolean
          merchant_id?: string | null
          name?: string | null
          phone?: string | null
          terms_accepted?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "clients_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
        ]
      }
      crm_segments: {
        Row: {
          created_at: string
          filters: NonNullable<Json>
          id: string
          merchant_id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          filters?: NonNullable<Json>
          id?: string
          merchant_id: string
          name: string
        }
        Update: {
          created_at?: string
          filters?: NonNullable<Json>
          id?: string
          merchant_id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "crm_segments_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
        ]
      }
      merchants: {
        Row: {
          access_status: string
          always_win: boolean
          cgv_accepted_at: string | null
          code_validity_days: number
          company_name: string
          created_at: string
          email: string
          first_name: string | null
          goal_type: string
          goal_url: string | null
          id: string
          last_name: string | null
          logo_path: string | null
          onboarding_completed: boolean
          owner_id: string | null
          phone: string | null
          plan: string
          reward_mode: string
          slug: string
          status: string
          subscription_status: string | null
          trial_ends_at: string | null
        }
        ComputedFields: never
        Insert: {
          access_status?: string
          always_win?: boolean
          cgv_accepted_at?: string | null
          code_validity_days?: number
          company_name: string
          created_at?: string
          email: string
          first_name?: string | null
          goal_type?: string
          goal_url?: string | null
          id?: string
          last_name?: string | null
          logo_path?: string | null
          onboarding_completed?: boolean
          owner_id?: string | null
          phone?: string | null
          plan?: string
          reward_mode?: string
          slug: string
          status?: string
          subscription_status?: string | null
          trial_ends_at?: string | null
        }
        Update: {
          access_status?: string
          always_win?: boolean
          cgv_accepted_at?: string | null
          code_validity_days?: number
          company_name?: string
          created_at?: string
          email?: string
          first_name?: string | null
          goal_type?: string
          goal_url?: string | null
          id?: string
          last_name?: string | null
          logo_path?: string | null
          onboarding_completed?: boolean
          owner_id?: string | null
          phone?: string | null
          plan?: string
          reward_mode?: string
          slug?: string
          status?: string
          subscription_status?: string | null
          trial_ends_at?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          id: string
          is_super_admin: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          id: string
          is_super_admin?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          is_super_admin?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      rewards: {
        Row: {
          active: boolean
          created_at: string
          frequency: string
          id: string
          merchant_id: string | null
          name: string
          quota: number
          quota_afternoon: number | null
          quota_morning: number | null
          short_label: string | null
          win_percent: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          frequency: string
          id?: string
          merchant_id?: string | null
          name: string
          quota?: number
          quota_afternoon?: number | null
          quota_morning?: number | null
          short_label?: string | null
          win_percent?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          frequency?: string
          id?: string
          merchant_id?: string | null
          name?: string
          quota?: number
          quota_afternoon?: number | null
          quota_morning?: number | null
          short_label?: string | null
          win_percent?: number
        }
        Relationships: [
          {
            foreignKeyName: "rewards_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
        ]
      }
      settings: {
        Row: {
          key: string
          value: string | null
        }
        ComputedFields: never
        Insert: {
          key: string
          value?: string | null
        }
        Update: {
          key?: string
          value?: string | null
        }
        Relationships: []
      }
      spins: {
        Row: {
          client_id: string | null
          code: string | null
          code_expires_at: string | null
          code_used: boolean
          code_used_at: string | null
          created_at: string
          id: string
          merchant_id: string | null
          result: string
          reward_id: string | null
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          code?: string | null
          code_expires_at?: string | null
          code_used?: boolean
          code_used_at?: string | null
          created_at?: string
          id?: string
          merchant_id?: string | null
          result: string
          reward_id?: string | null
        }
        Update: {
          client_id?: string | null
          code?: string | null
          code_expires_at?: string | null
          code_used?: boolean
          code_used_at?: string | null
          created_at?: string
          id?: string
          merchant_id?: string | null
          result?: string
          reward_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "spins_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spins_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "spins_reward_id_fkey"
            columns: ["reward_id"]
            isOneToOne: false
            referencedRelation: "rewards"
            referencedColumns: ["id"]
          },
        ]
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          id: string
          merchant_id: string | null
          price_id: string
          product_id: string
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          merchant_id?: string | null
          price_id: string
          product_id: string
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          id?: string
          merchant_id?: string | null
          price_id?: string
          product_id?: string
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_merchant_id_fkey"
            columns: ["merchant_id"]
            isOneToOne: false
            referencedRelation: "merchants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_super_admin: { Args: { _user_id: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
