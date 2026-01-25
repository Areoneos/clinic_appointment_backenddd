// export interface APIResponse<T> {
//   statusCode: number;
//   message: string;
//   data: T;
// }

export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data: T | null;
  errorCode?: string | null;
  errors?: any;
}
