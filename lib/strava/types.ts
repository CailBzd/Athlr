// Strava API v3 types (subset used by Athlr)

export interface StravaAthlete {
  id: number;
  username: string;
  firstname: string;
  lastname: string;
  city: string;
  profile: string; // avatar URL
  profile_medium: string;
  follower_count: number;
  friend_count: number;
}

export interface StravaActivity {
  id: number;
  name: string;
  type: string;
  sport_type: string;
  distance: number; // metres
  moving_time: number; // seconds
  elapsed_time: number; // seconds
  total_elevation_gain: number;
  average_speed: number;
  max_speed: number;
  average_heartrate?: number;
  max_heartrate?: number;
  calories?: number;
  start_date: string; // ISO 8601
  start_latlng?: [number, number];
  end_latlng?: [number, number];
  map?: { summary_polyline: string };
  kudos_count: number;
  comment_count: number;
  athlete_count: number;
  visibility: "everyone" | "followers_only" | "only_me";
  flagged: boolean;
}

export interface StravaTokenResponse {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  expires_in: number;
  token_type: "Bearer";
  athlete: StravaAthlete;
}

export interface StravaWebhookEvent {
  object_type: "activity" | "athlete";
  object_id: number;
  aspect_type: "create" | "update" | "delete";
  owner_id: number;
  subscription_id: number;
  event_time: number;
  updates?: Record<string, string>;
}
