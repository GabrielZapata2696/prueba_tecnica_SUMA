export interface Post {
  id:                   number;
  external_id:          string;
  title:                string;
  link:                 string;
  category:             Category;
  created_at:           Date;
  updated_at:           Date;
  keywords:             string[];
  category_description: null;
}

export enum Category {
  Borrowing = "Borrowing",
  Planning = "Planning",
  Saving = "Saving",
  Spending = "Spending",
}
