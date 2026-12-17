export type User = {
  id: number;
  name: string;
  email: string;
  created_at: string;
};

export type Post = {
  id: number;
  title: string;
  content: string;
  author_id: number;
  author: User;
  created_at: string;
};

export type Token = {
  access_token: string;
  token_type: string;
};
