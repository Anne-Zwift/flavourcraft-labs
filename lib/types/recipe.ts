export interface RecipeImage {
  url: string;
  alt: string;
}

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface RecipeProfile {
  name: string;
  email: string;
  bio?: string | null;
  avatar?: RecipeImage | null;
  banner?: RecipeImage | null;
}

export interface RecipeComment {
  id: string;
  text: string;
  recipeId?: string;
  author: RecipeProfile;
  created: string;
  updated: string;
}

export interface RecipeCount {
  favorites: number;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  difficulty: string;
  category: string;
  ingredients: Ingredient[];
  instructions: string[];
  tags: string[];
  image: RecipeImage | null;
  owner: RecipeProfile;
  comments: RecipeComment[];
  _count: RecipeCount;
  created: string;
  updated: string;
}

export interface PaginationMeta {
  isFirstPage: boolean;
  isLastPage: boolean;
  currentPage: number;
  previousPage: number | null;
  nextPage: number | null;
  pageCount: number;
  totalCount: number;
}

export interface RecipeCollectionResponse {
  data: Recipe[];
  meta: PaginationMeta;
}

export interface RecipeResponse {
  data: Recipe;
  meta: Record<string, never>;
}

export interface ApiErrorDetail {
  message: string;
  code?: string;
  path?: string[];
}

export interface ApiErrorResponse {
  errors: ApiErrorDetail[];
  status: string;
  statusCode: number;
}
