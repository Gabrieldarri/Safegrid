export type Post = {
  id: string;
  profileId: string | null;
  isOwnPost: boolean;
  badge: string;
  timestamp: string;
  content: string;
  userFullName: string;
  tag: string;
};
