export interface BlogPost {
  id: string;
  title: string;
  description: string;
  slug: string;
  coverImage: string;
  contentPages: { subHeading: string; content: string }[];
  createdAt: string | Date;
}
