export interface Sorting {
  order: string;
  order_by: string;
}

export interface Paginate {
  total: number;
  pages: number;
  page: number;
  limit: number;
}

export interface ApiPaginateResponse {
  statusCode: number;
  success: number;
  error: number;
  message: string;
}

export interface ApiCrudResponse {
  statusCode: number;
  success: number;
  error: number;
  data: null;
  message: string;
}

export interface ApiGetOneResponse {
  statusCode: number;
  success: number;
  error: number;
  message: string;
}
