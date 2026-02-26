// Libraries
import { useQueryHandler } from '@/hooks/useQueryHandler';
import _includes from 'lodash/includes';

export const useApiQueries = () => {
  const { handleQuery } = useQueryHandler();

  return {
    getPaginationQuery: (url: string, data: any) =>
      handleQuery('post', url, data),

    getDetails: (url: string) => handleQuery('get', url),

    getDetailsWithPost: (url: string) => handleQuery('post', url),

    getListQuery: (url: string, data?: any) => handleQuery('post', url, data),

    getOneQuery: (url: string, data: any) => handleQuery('post', url, data),

    addUpdateQuery: (url: string, data: any, method: string = 'post') =>
      handleQuery(method, url, data),

    deleteQuery: (url: string, data: any) => handleQuery('post', url, data),
  };
};
