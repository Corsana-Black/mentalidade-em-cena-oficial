export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      articles: {
        Row: {
          id: string
          title: string
          content: string
          category: string
          image_url: string
          views: number
          amazon_url: string | null
          streaming_url: string | null
          ebook_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          content: string
          category: string
          image_url: string
          views?: number
          amazon_url?: string | null
          streaming_url?: string | null
          ebook_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          title?: string
          content?: string
          category?: string
          image_url?: string
          views?: number
          amazon_url?: string | null
          streaming_url?: string | null
          ebook_url?: string | null
          created_at?: string
        }
      }
      profiles: {
        Row: {
          id: string
          nickname: string
          created_at: string
          favorites: string[] | null
          reading_progress: Json | null
        }
        Insert: {
          id: string
          nickname: string
          created_at?: string
          favorites?: string[] | null
          reading_progress?: Json | null
        }
        Update: {
          id?: string
          nickname?: string
          created_at?: string
          favorites?: string[] | null
          reading_progress?: Json | null
        }
      }
      comments: {
        Row: {
          id: string
          article_id: string
          user_id: string
          content: string
          created_at: string
          profiles?: { nickname: string } | null
        }
        Insert: {
          id?: string
          article_id: string
          user_id: string
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          article_id?: string
          user_id?: string
          content?: string
          created_at?: string
        }
      }
    }
    Views: {
      [key: string]: any
    }
    Functions: {
      [key: string]: any
    }
    Enums: {
      [key: string]: any
    }
  }
}
