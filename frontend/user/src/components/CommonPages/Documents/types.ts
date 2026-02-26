// Utils
import {
  ApiPaginateResponse,
  Paginate,
  ApiGetOneResponse,
} from '@common/types/defaults';

export interface ViewFilesProps {
  organizationId?: number;
  pagePath: string;
  hideActions?: boolean;
}

export interface AddFileProps {
  organizationId?: number;
  pagePath: string;
}

export interface FileItem {
  id: number;
  title: string;
  description: string;
  file_name: string;
  is_global: number;
  status: number;
  created_by: number;
  modified_by: number;
  created: string;
  modified: string;
  broker: string | null;
  created_copy: string;
  modified_copy: string;
}

export interface FilesData extends Paginate {
  list: FileItem[];
  total: number;
  pages: number;
  limit: number;
  page: number;
}

export interface FilesResponse extends ApiPaginateResponse {
  data: FilesData;
}

export interface GetOneFileResponse extends ApiGetOneResponse {
  data: FileItem;
}

export interface BrokersItem {
  id: number;
  title: string;
  description: string;
  file_name: string;
  is_global: number;
  status: number;
  created_by: number;
  modified_by: number;
  created: string;
  modified: string;
  broker: string | null;
  created_copy: string;
  modified_copy: string;
}

export interface CompanyItem {
  id: number;
  name: string;
  selected: number;
}

export interface CompanyData {
  Company: CompanyItem[];
  assignedCompanyList: CompanyItem[];
}

export interface GetOneBrokersListResponse extends ApiGetOneResponse {
  data: CompanyData;
}
