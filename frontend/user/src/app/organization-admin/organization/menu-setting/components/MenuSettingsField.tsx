import CustomTable from '@/components/Table';
import EmptyTable from '@/components/Table/EmptyTable';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import { menuSettingsColumns } from '@/utils/tableColumns';
import { FormikProps } from 'formik';
import { Fragment } from 'react';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import _size from 'lodash/size';
import _some from 'lodash/some';
import _includes from 'lodash/includes';
import _intersection from 'lodash/intersection';
import _flatMap from 'lodash/flatMap';

import IconButton from '@mui/material/IconButton';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Input from '@/components/Input';
import { EMPTY_FIELD } from '@common/constants/defaults';
import CustomizedSwitch from '@/components/Switch/Switch';
import { Sidemenuplugin } from './MockData';
import { RootState, useSelector } from '@/redux/store';
import InfoRoundedIcon from '@mui/icons-material/InfoRounded';
import CustomTooltip from '@/components/Tooltip';
import { useTranslation } from '@/contexts/LangContext';

const MenuSettingsField = ({
  formik,
  activeMenus,
  pageLoading,
}: {
  formik: FormikProps<any>;
  activeMenus: any;
  pageLoading: any;
}) => {
  const { t } = useTranslation();
  const { pluginData: activePlugins } = useSelector(
    (state: RootState) => state.UserPlugin
  );

  return (
    <CustomTable col={menuSettingsColumns} pagination={false}>
      {pageLoading ? (
        <TableRowsLoader columnNum={_size(menuSettingsColumns)} rowsNum={5} />
      ) : _isEmpty(activeMenus) ? (
        <EmptyTable colNum={_size(menuSettingsColumns)} />
      ) : (
        _map(activeMenus, (menu: any, key: any) => {
          const containsActivePlugin = _some(
            (Sidemenuplugin?.[`plu_${key}`] || '').split(','),
            (plugin) => _includes(activePlugins, plugin.trim())
          );

          return (
            <Fragment key={key}>
              {(_includes(['Dashboard', 'Agreement', 'Support'], key) ||
                containsActivePlugin) &&
                !_includes(
                  ['Internalmail_Email', 'Trackers_Fitbit_Sync'],
                  key
                ) && (
                  <TableRow>
                    <TableCell scope='row' color='var(--theme-color)'>
                      {t(menu)}{' '}
                      {key === 'Media' && (
                        <CustomTooltip
                          title={t(
                            'Media Tooltip',
                            'If the name field of the media is blank and no categories are found, the header menu will default to display “Fitness Videos”'
                          )}
                          placement={'right'}
                          bgColor='var(--card-background-color)'
                        >
                          <IconButton>
                            <InfoRoundedIcon
                              sx={{
                                fontSize: '1.5rem',
                                color: 'var(--light-icon-color)',
                              }}
                            />
                          </IconButton>
                        </CustomTooltip>
                      )}
                    </TableCell>
                    <TableCell scope='row'>
                      {key !== 'Activities' ? (
                        <Input
                          formik={formik}
                          name={`Order_${key}`}
                          type='number'
                          value={formik.values?.[`Order_${key}`]}
                          label={'Order'}
                          disabled={key === 'Activities'}
                          fieldError={formik.errors?.[`Order_${key}`]}
                          minValue={1}
                          required
                        />
                      ) : (
                        EMPTY_FIELD
                      )}
                    </TableCell>
                    <TableCell>
                      <Input
                        formik={formik}
                        name={key}
                        value={formik.values?.[key]?.Mainmenucustomname}
                        label={menu}
                        maxWidth={'500px'}
                        maxLength={25}
                      />
                    </TableCell>

                    <TableCell>
                      {key !== 'Dashboard' ? (
                        <CustomizedSwitch
                          defaultChecked={
                            formik.values?.[`Enable_${key}`] === '1'
                              ? true
                              : false
                          }
                          onChange={() => {
                            formik.setFieldValue(
                              `Enable_${key}`,
                              formik.values?.[`Enable_${key}`] === '1'
                                ? '0'
                                : '1'
                            );
                          }}
                        />
                      ) : (
                        EMPTY_FIELD
                      )}
                    </TableCell>
                  </TableRow>
                )}
            </Fragment>
          );
        })
      )}
    </CustomTable>
  );
};

export default MenuSettingsField;
