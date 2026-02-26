// Utils
import { ReactNode } from 'react';
import {
  ApiPaginateResponse,
  ApiGetOneResponse,
  Paginate,
} from '@common/types/defaults';

export interface UpcomingActivitiesProps {
  organizationId?: number;
  pagePath: string;
  isReadOnly?: boolean;
}

export interface Tab {
  label: string;
}

export interface ManualActivitiesProps {
  organizationId: number | undefined;
  pagePath: string;
  isReadOnly: boolean;
}

export interface DocumentsData {
  id: number;
  title: string;
  link: string;
  auto_remove_date: string;
}

export interface DocumentItem {
  id: number;
  org_id: number;
  title: string;
  description: string;
  link: string;
  displayoption: number;
  status: number;
  start_date: string;
  end_date: string;
  created_date: string;
  update_date: string;
  auto_remove_date: string;
  created_date_copy: string;
  update_date_copy: string;
  start_date_copy?: string;
  end_date_copy?: string;
  auto_remove_date_copy: string;
}

export interface ManualActivitiesData extends Paginate {
  list: DocumentItem[];
}

export interface ManualActivitiesPaginateResponse extends ApiPaginateResponse {
  data: ManualActivitiesData;
}

export interface UpcomingActivitiesSettingsProps {
  organizationId: number | undefined;
  isReadOnly: boolean;
}

export interface ViewListItem {
  id: number;
  activity: string;
  icon: ReactNode;
  description: string;
  status?: boolean | number;
}

export interface ViewListData {
  events?: boolean | number;
  challenges?: boolean | number;
  manual_entry?: boolean | number;
  incentive?: boolean | number;
}

export interface DashboardSettings {
  id: number;
  org_id: number;
  events: number;
  challenges: number;
  manual_entry: number;
  incentive: number;
  future_plan: number;
  timeline: number;
  status: number;
  created: string;
  created_copy: string;
}

export interface DashboardSettingsResponse {
  statusCode: number;
  success: number;
  error: number;
  data: DashboardSettings;
  message: string;
}

export interface AddManualActivitiesProps {
  organizationId?: number;
  pagePath: string;
}

export interface DisplayRadio {
  name: string;
  value: number;
}

export interface InitialValues {
  id?: number;
  title: string;
  link: string;
  description: string;
  displayoption: number;
  auto_remove_date: Date | null | any;
  start_date: Date | null | any;
  end_date: Date | null | any;
}

export interface ManualActivitiesResponse extends ApiGetOneResponse {
  data: InitialValues;
}

export interface DocumentsProps {
  title: string;
  orgId: number | null;
  open: boolean;
  close: () => void;
  setImportedDocument: (value: any) => void;
}

export interface DocumentListData {
  id?: number;
  title?: string;
  description?: string;
  link: string;
}
