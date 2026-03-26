export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string | null;
          avatar_url: string | null;
          points: number;
          is_admin: boolean;
          created_at: string;
        };
        Insert: { id: string; username?: string | null; avatar_url?: string | null; points?: number; is_admin?: boolean };
        Update: { username?: string | null; avatar_url?: string | null; points?: number; is_admin?: boolean };
      };
      boloes: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          prize: string;
          prize_amount: number;
          type: 'public' | 'private';
          status: 'draft' | 'active' | 'finished';
          starts_at: string;
          ends_at: string;
          max_participants: number | null;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          name: string; description?: string | null; prize: string; prize_amount: number;
          type?: 'public' | 'private'; status?: 'draft' | 'active' | 'finished';
          starts_at: string; ends_at: string; max_participants?: number | null; created_by?: string | null;
        };
        Update: {
          name?: string; description?: string | null; prize?: string; prize_amount?: number;
          type?: 'public' | 'private'; status?: 'draft' | 'active' | 'finished';
          starts_at?: string; ends_at?: string; max_participants?: number | null;
        };
      };
      jogos: {
        Row: {
          id: string;
          bolao_id: string;
          home_team: string;
          away_team: string;
          match_date: string;
          result_home: number | null;
          result_away: number | null;
          status: 'scheduled' | 'live' | 'finished';
          created_at: string;
        };
        Insert: {
          bolao_id: string; home_team: string; away_team: string; match_date: string;
          result_home?: number | null; result_away?: number | null; status?: 'scheduled' | 'live' | 'finished';
        };
        Update: {
          home_team?: string; away_team?: string; match_date?: string;
          result_home?: number | null; result_away?: number | null; status?: 'scheduled' | 'live' | 'finished';
        };
      };
      palpites: {
        Row: {
          id: string;
          user_id: string;
          jogo_id: string;
          bolao_id: string;
          prediction: 'home' | 'draw' | 'away';
          is_correct: boolean | null;
          points_earned: number;
          created_at: string;
        };
        Insert: {
          user_id: string; jogo_id: string; bolao_id: string; prediction: 'home' | 'draw' | 'away';
        };
        Update: { is_correct?: boolean | null; points_earned?: number };
      };
      bolao_participants: {
        Row: { id: string; bolao_id: string; user_id: string; joined_at: string; rank: number | null };
        Insert: { bolao_id: string; user_id: string };
        Update: { rank?: number | null };
      };
      ofertas: {
        Row: {
          id: string;
          title: string;
          description: string;
          prize_text: string;
          badge_text: string;
          cta_text: string;
          url: string;
          is_main: boolean;
          is_active: boolean;
          order_index: number;
          created_at: string;
        };
        Insert: {
          title: string; description: string; prize_text: string; badge_text: string;
          cta_text: string; url: string; is_main?: boolean; is_active?: boolean; order_index?: number;
        };
        Update: {
          title?: string; description?: string; prize_text?: string; badge_text?: string;
          cta_text?: string; url?: string; is_main?: boolean; is_active?: boolean; order_index?: number;
        };
      };
    };
  };
}
