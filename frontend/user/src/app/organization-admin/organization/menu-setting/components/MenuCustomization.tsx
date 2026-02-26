import Input from '@/components/Input';
import React, { Fragment, useState } from 'react';
import _map from 'lodash/map';
import _isEmpty from 'lodash/isEmpty';
import { useTranslation } from '@/contexts/LangContext';
import CustomizedSwitch from '@/components/Switch/Switch';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { DownIcon, UpIcon } from '@/images/table/table';
import ActionButton from '@/components/Table/actionButton';
import { menuSettingsColumns } from '@/utils/tableColumns';
import CustomTable from '@/components/Table';
import TableRowsLoader from '@/components/Table/tableRowsLoader';
import EmptyTable from '@/components/Table/EmptyTable';
import _size from 'lodash/size';
import _every from 'lodash/every';
import { FormikProps } from 'formik';
import { EMPTY_FIELD } from '@common/constants/defaults';

const MenuCustomization = ({
  formik,
  activeMenus,
  pageLoading,
}: {
  formik: FormikProps<any>;
  activeMenus: any;
  pageLoading: any;
}) => {
  const { t } = useTranslation();

  const [openCollapsibleRow, setOpenCollapsibleRow] = useState(false);
  const [subMenuOpenCollapsibleRow, setSubMenuOpenCollapsibleRow] =
    useState(false);

  const handleShowHide = (menu: any, key: any) => {
    // Toggle the main menu visibility
    formik.setFieldValue(
      `${key}.Mainmenuhideshow`,
      (menu.Mainmenuhideshow = menu.Mainmenuhideshow === '1' ? '0' : '1')
    );

    // If the main menu is being hidden, check and hide all submenus
    if (!_isEmpty(menu.Submenus)) {
      if (menu.Mainmenuhideshow === '0') {
        menu.Submenus?.forEach((submenu: any, index: any) => {
          if (!_isEmpty(submenu.Submenus)) {
            submenu.Submenus.forEach((subsubmenu: any, i: any) => {
              formik.setFieldValue(
                `${key}.Submenus.${index}.Submenus.${i}.Submenuhideshow`,
                '0'
              );
            });
          }
          formik.setFieldValue(`${key}.Submenus.${index}.Submenuhideshow`, '0');
        });
      }
      if (menu.Mainmenuhideshow === '1') {
        formik.setFieldValue(`${key}.Submenus.0.Submenuhideshow`, '1');
      }
    }
  };

  const handleSubMenuShowHide = (
    formikValue: any,
    subMenu: any,
    key: any,
    index: number
  ) => {
    const formikKey = `${key}.Submenus.${index}`;
    // Toggle the submenu visibility
    formik.setFieldValue(
      `${formikKey}.Submenuhideshow`,
      (subMenu.Submenuhideshow = subMenu.Submenuhideshow === '1' ? '0' : '1')
    );

    if (!_isEmpty(subMenu?.Submenus)) {
      if (subMenu?.Submenuhideshow === '0') {
        subMenu?.Submenus?.forEach((submenu: any, i: any) => {
          formik.setFieldValue(
            `${formikKey}.Submenus.${i}.Submenuhideshow`,
            '0'
          );
        });
      }
      if (subMenu?.Submenuhideshow === '1') {
        formik.setFieldValue(`${formikKey}.Submenus.0.Submenuhideshow`, '1');
      }
    }

    const allSubmenuHidden = _every(formikValue, (submenu: any) => {
      return submenu.Submenuhideshow === '0';
    });

    const splitedKey = key.split('.');

    if (_size(splitedKey) === 1) {
      // for enable menu menu
      formik.setFieldValue(
        `${key}.Mainmenuhideshow`,
        allSubmenuHidden ? '0' : '1'
      );
    } else {
      if (formik.values?.[splitedKey[0]]) {
        const allSubmenuHidden = _every(
          formik.values?.[splitedKey[0]]?.Submenus,
          (submenu: any) => {
            return submenu.Submenuhideshow === '0';
          }
        );

        // for enable submenu
        formik.setFieldValue(
          `${splitedKey[0]}.Mainmenuhideshow`,
          allSubmenuHidden ? '0' : '1'
        );
      }

      formik.setFieldValue(
        `${key}.Submenuhideshow`,
        allSubmenuHidden ? '0' : '1'
      );
    }
  };

  const renderMenus = (
    subMenuPlugins: any,
    label: any,
    key: any,
    formikValue: any,
    formikError: any,
    formikTouched: any,
    paddingLeft?: string
  ) => {
    if (key === 'Internalmail' || key === 'Media') {
      return;
    }

    return _map(subMenuPlugins, (subMenu: any, index: number) => {
      const subMenuCondition =
        subMenu?.Submenus && !_isEmpty(subMenu?.Submenus);

      if (key === 'Trackers' && subMenu?.Submenuname === 'Fitbit Sync') {
        return;
      }
      return (
        <Fragment key={subMenu.Submenuname}>
          <TableRow
            sx={{
              backgroundColor: 'inherit !important',
              border:
                formikTouched?.[index]?.Submenus &&
                !_isEmpty(formikError?.[index]?.Submenus)
                  ? '1px solid var(--error-text-color)'
                  : 'none',
            }}
          >
            <TableCell
              scope='row'
              color='var(--theme-color)'
              sx={{
                paddingLeft: ` ${paddingLeft || '48px'} !important`,
              }}
            >
              {`${t(label)} > ${t(subMenu.Submenuname)}`}
            </TableCell>
            <TableCell scope='row'>
              <Input
                formik={formik}
                name={`${key}.Submenus.${index}.SubmenuOrder`}
                type='number'
                value={formikValue?.[index]?.SubmenuOrder}
                fieldTouched={formikTouched?.[index]?.SubmenuOrder}
                fieldError={formikError?.[index]?.SubmenuOrder}
                label={`Order`}
                minValue={1}
                required
              />
            </TableCell>
            <TableCell>
              <Input
                formik={formik}
                name={`${key}.Submenus.${index}.Submenucustomname`}
                value={formikValue?.[index]?.Submenucustomname}
                label={`${t(label)} > ${t(subMenu.Submenuname)}`}
                maxWidth={'500px'}
                maxLength={30}
              />
            </TableCell>

            <TableCell>
              <CustomizedSwitch
                defaultChecked={
                  formikValue?.[index]?.Submenuhideshow === '1' ? true : false
                }
                onChange={() => {
                  handleSubMenuShowHide(
                    formikValue,
                    formikValue?.[index],
                    key,
                    index
                  );
                }}
              />
            </TableCell>
            <TableCell>
              {subMenuCondition && (
                <ActionButton
                  icon={
                    subMenu.Submenuname === subMenuOpenCollapsibleRow ? (
                      <UpIcon />
                    ) : (
                      <DownIcon />
                    )
                  }
                  title={
                    subMenu.Submenuname === subMenuOpenCollapsibleRow
                      ? 'Collapse'
                      : 'Expand'
                  }
                  onClick={() =>
                    setSubMenuOpenCollapsibleRow(
                      subMenuOpenCollapsibleRow === subMenu.Submenuname
                        ? false
                        : subMenu.Submenuname
                    )
                  }
                />
              )}
            </TableCell>
          </TableRow>
          {subMenu.Submenuname === subMenuOpenCollapsibleRow &&
            subMenu.Submenus &&
            !_isEmpty(subMenu.Submenus) &&
            renderMenus(
              subMenu.Submenus,
              `${t(label)} > ${t(subMenu.Submenuname)}`,
              `${key}.Submenus[${index}]`,
              formikValue?.[index]?.Submenus,
              formikError?.[index]?.Submenus,
              formikTouched?.[index]?.Submenus,
              '72px'
            )}
        </Fragment>
      );
    });
  };

  return (
    <CustomTable col={menuSettingsColumns} pagination={false}>
      {pageLoading ? (
        <TableRowsLoader columnNum={_size(menuSettingsColumns)} rowsNum={5} />
      ) : _isEmpty(activeMenus) ? (
        <EmptyTable colNum={_size(menuSettingsColumns)} />
      ) : (
        _map(activeMenus, (menu: any, key: any, index: any) => {
          const subMenuCondition =
            key !== 'Internalmail' &&
            key !== 'Media' &&
            menu.Submenus &&
            !_isEmpty(menu?.Submenus);
          if (key === 'Covid_Passport') {
            return;
          }
          const touched = formik.touched as any;
          const error = formik.errors as any;

          return (
            <Fragment key={menu.Mainmenuname}>
              <TableRow
                className={subMenuCondition ? 'cursor-pointer' : ''}
                sx={{
                  border:
                    touched[key] && !_isEmpty(error[key])
                      ? '1px solid var(--error-text-color)'
                      : 'none',
                }}
              >
                <TableCell scope='row' color='var(--theme-color)'>
                  {menu.Mainmenuname}
                </TableCell>
                <TableCell scope='row'>
                  {key !== 'Activities' ? (
                    <Input
                      formik={formik}
                      name={`${key}.MainmenuOrder`}
                      type='number'
                      value={formik.values?.[key]?.MainmenuOrder}
                      label={'Order'}
                      disabled={key === 'Activities'}
                      fieldTouched={touched[key]?.MainmenuOrder}
                      fieldError={error[key]?.MainmenuOrder}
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
                    name={`${key}.Mainmenucustomname`}
                    value={formik.values?.[key]?.Mainmenucustomname}
                    label={menu.Mainmenuname}
                    maxWidth={'500px'}
                    maxLength={25}
                  />
                </TableCell>

                <TableCell>
                  <CustomizedSwitch
                    defaultChecked={
                      formik.values?.[key]?.Mainmenuhideshow == 1 ? true : false
                    }
                    onChange={() => {
                      handleShowHide(formik.values?.[key], key);
                    }}
                  />
                </TableCell>
                <TableCell>
                  {subMenuCondition && (
                    <ActionButton
                      icon={
                        key === openCollapsibleRow ? <UpIcon /> : <DownIcon />
                      }
                      title={key === openCollapsibleRow ? 'Collapse' : 'Expand'}
                      onClick={() =>
                        setOpenCollapsibleRow(
                          openCollapsibleRow === key ? false : key
                        )
                      }
                    />
                  )}
                </TableCell>
              </TableRow>

              {key === openCollapsibleRow &&
                menu.Submenus &&
                !_isEmpty(menu.Submenus) &&
                renderMenus(
                  menu.Submenus,
                  `${menu.Mainmenuname}`,
                  key,
                  formik.values?.[key]?.Submenus,
                  error[key]?.Submenus,
                  touched[key]?.Submenus
                )}
            </Fragment>
          );
        })
      )}
    </CustomTable>
  );
};

export default MenuCustomization;
