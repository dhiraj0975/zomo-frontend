// Libraries
import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import IconButton from '@mui/material/IconButton';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _size from 'lodash/size';
import _filter from 'lodash/filter';
import _includes from 'lodash/includes';
import _isEqual from 'lodash/isEqual';

// Common Components
import Modal from '@/components/Modal';
import RadioButton from '@/components/RadioButton';
import SingleButton from '@/components/CheckBox/singleButton';
import Button from '@/components/Button';
import HTMLText from '@/components/HTMLText';
import ActivePluginsSkeleton from '@/components/Skeleton/ActivePluginsSkeleton';
import { useServerToast, useErrorToast } from '@/utils/serverError';

// Utils
import {
  BUTTON_VARIANT_TYPE,
  EMPTY_ARRAY,
  NO_CHANGES_FOUND,
  DATA_PACKAGE_ACTIVATE,
  PLUGIN_ACTIVATE,
  NULL,
  EMPTY_STRING,
} from '@common/constants/defaults';

// Redux
import { useDispatch, useSelector, RootState } from '@/redux/store';
import {
  setDataPackagesList,
  setPluginsList,
} from '@/redux/slices/commonSlice';

// API
import { useApiQueries } from '@/api';

// Icons
import { CheckBoxIcon, UnCheckBoxIcon } from '@/images/icons';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const AccordionStyled: any = styled(Accordion)`
  &&.MuiPaper-root.MuiAccordion-root {
    background-color: var(--color-white);
    border-radius: 12px;
  }

  .MuiButtonBase-root.MuiAccordionSummary-root.Mui-focusVisible {
    background-color: var(--color-transparent);
  }

  &&.MuiPaper-root.MuiAccordion-root {
    margin-bottom: 22px;
    box-shadow: none;

    &:last-child {
      margin-bottom: 0;
    }

    &::before {
      background-color: var(--color-transparent);
    }

    .MuiAccordionSummary-content {
      margin: 0;
    }

    .MuiButtonBase-root.MuiAccordionSummary-root {
      font-family: unset;
    }

    .MuiButtonBase-root.MuiAccordionSummary-root,
    .expand-icon.MuiButtonBase-root {
      padding: 20px 30px;
    }

    .MuiAccordionDetails-root {
      padding: 0 30px;
      padding-bottom: 22px;
    }
  }
`;

const ActivePluginsModal = ({
  openModal,
  toggle,
  recordId,
  setRecordId,
  setDataPackage,
  setDiseaseManagement,
}: any) => {
  const { getListQuery, getOneQuery, addUpdateQuery } = useApiQueries();
  const serverErrorToast = useServerToast();
  const successToast = useErrorToast('success');
  const errorToast = useErrorToast('error');

  const dispatch = useDispatch();
  const { isLoading, dataPackagesList, pluginsList } = useSelector(
    (state: RootState) => state.commonReducer
  );

  const [loading, setLoading] = useState(false);

  const [expandedDataPackage, setExpandedDataPackage] = useState<
    string | boolean
  >(false);
  const [selectedDataPackage, setSelectedDataPackage] = useState<any>(NULL);
  const [selectedPlugins, setSelectedPlugins] = useState<any>(EMPTY_ARRAY);
  const [defaultSelectedPlugins, setDefaultSelectedPlugins] =
    useState<any>(EMPTY_ARRAY);

  const handleChange = (panel: string) => (event: any, isExpanded: boolean) => {
    setExpandedDataPackage(isExpanded ? panel : false);
  };

  const setDefaultValue = async () => {
    setLoading(true);
    try {
      const response: any = await getOneQuery('/activeplugin/get', {
        company_id: recordId?.id,
      });
      if (response?.data?.success) {
        setDefaultSelectedPlugins(response?.data?.data);
        setSelectedPlugins(response?.data?.data);
        return setLoading(false);
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  useEffect(() => {
    if (openModal) {
      setSelectedDataPackage(recordId?.membershipPlanId || NULL);
      setDefaultValue();
      if (_size(dataPackagesList) === 0)
        dispatch(setDataPackagesList(getListQuery));
      if (_size(pluginsList) === 0) dispatch(setPluginsList(getListQuery));
    }
  }, [openModal]);

  const handleDataPackage = (
    event: any,
    dataPackageId: number,
    defaultPlugins: any
  ) => {
    event.stopPropagation();
    setSelectedDataPackage(dataPackageId);
    setSelectedPlugins([...selectedPlugins, ...defaultPlugins]);
  };

  const handlePlugins = (plugin: string) => {
    setSelectedPlugins((prev: string[]) => {
      if (prev.includes(plugin)) {
        return _filter(prev, (plug) => plug !== plugin);
      }
      return [...prev, plugin];
    });
  };

  const closeModel = () => {
    setExpandedDataPackage(false);
    setSelectedDataPackage(NULL);
    setSelectedPlugins(EMPTY_ARRAY);
    setRecordId(NULL);
    toggle();
  };

  const changeDataPackage = () => {
    setDataPackage(recordId?.id, selectedDataPackage);
  };

  const handleDiseaseManagement = () => {
    const isDefaultSelected = _includes(
      defaultSelectedPlugins,
      'Diseasemanagement'
    );
    const isCurrentlySelected = _includes(selectedPlugins, 'Diseasemanagement');
    if (isDefaultSelected !== isCurrentlySelected) {
      setDiseaseManagement(recordId?.id, isCurrentlySelected ? 1 : 0);
    }
  };

  const handleSubmit = async () => {
    if (
      _isEqual(defaultSelectedPlugins, selectedPlugins) &&
      _size(selectedPlugins) !== 0
    )
      return errorToast(NO_CHANGES_FOUND);
    if (!selectedDataPackage) return errorToast(DATA_PACKAGE_ACTIVATE);
    if (_size(selectedPlugins) === 0) return errorToast(PLUGIN_ACTIVATE);
    setLoading(true);
    try {
      const pluginsObject: any = {
        company_id: recordId?.id,
        membership_plan_id: selectedDataPackage,
        plugin_name: selectedPlugins,
      };
      const response: any = await addUpdateQuery(
        '/activeplugin/set',
        pluginsObject
      );
      if (response?.data?.success) {
        let findCurrentDataPackage = _filter(
          dataPackagesList,
          (item) => item?.id === selectedDataPackage
        );
        changeDataPackage();
        handleDiseaseManagement();
        successToast(
          `${findCurrentDataPackage[0]?.name} plugins has been activated successfully.`
        );
        setLoading(false);
        closeModel();
        return;
      }
      setLoading(false);
      serverErrorToast(response);
    } catch (error) {
      setLoading(false);
      return serverErrorToast(error);
    }
  };

  const customTitle = (
    <Box
      className='flex-justify-space-between-align'
      marginBottom={3.75}
      marginRight={5}
      flexDirection={{ xs: 'column', sm: 'row' }}
      alignItems={{ xs: 'flex-start', sm: 'center' }}
      gap={2}
    >
      <Typography
        fontSize={22}
        fontWeight={600}
        color='var(--color-button-background-alt)'
        textAlign='left'
      >
        Active Plugin
      </Typography>
      <Box
        className='flex-align-center'
        gap={{ xs: 2, sm: 3.75 }}
        flexDirection={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
      >
        <Box className='flex-align-center' gap={1}>
          <CheckBoxIcon />
          <Typography>Default</Typography>
        </Box>
        <Box className='flex-align-center' gap={1}>
          <CheckBoxIcon color='var(--color-blue)' />
          <Typography>Add-ons</Typography>
        </Box>
        <Box className='flex-align-center' gap={1}>
          <UnCheckBoxIcon color='var(--color-dark-gray)' />
          <Typography>Default Deactivated</Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Modal
      open={openModal}
      width={810}
      onClose={closeModel}
      onSave={handleSubmit}
      customTitle={customTitle}
      yesButtonText='Activate Plugin'
      yesButtonTextWidth={145}
      yesButtonLoading={loading}
      showCloseIcon
      hideCancelButtons
      content={
        <Box>
          {_includes(['dataPackages', 'plugins'], isLoading) ? (
            <ActivePluginsSkeleton />
          ) : (
            _map(dataPackagesList, (item: any, index: number) => {
              return (
                <AccordionStyled
                  key={index}
                  expanded={expandedDataPackage === item.id}
                  onChange={handleChange(item.id)}
                >
                  <AccordionSummary
                    aria-controls='panel-content'
                    id={item.id}
                    expandIcon={
                      <IconButton aria-label='collapse'>
                        <KeyboardArrowDownIcon />
                      </IconButton>
                    }
                  >
                    <Stack
                      direction='row'
                      alignItems='center'
                      spacing={1.3}
                      onClick={(event: any) =>
                        handleDataPackage(event, item?.id, item?.plugins)
                      }
                      className='cursor-pointer user-select'
                    >
                      <RadioButton checked={selectedDataPackage === item?.id} />
                      <Typography color='var(--color-title)'>
                        {item?.name}
                      </Typography>
                    </Stack>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Box
                      display='flex'
                      flexWrap='wrap'
                      rowGap={2.5}
                      marginBottom={2.75}
                    >
                      {_map(pluginsList, (plugs, index) => {
                        const isInItem = _includes(
                          item?.plugins,
                          plugs?.plugin_name
                        );
                        const isSelected = _includes(
                          selectedPlugins,
                          plugs?.plugin_name
                        );
                        const checkBoxColor = !isInItem
                          ? 'var(--color-blue)'
                          : !isSelected
                          ? 'var(--color-dark-gray)'
                          : EMPTY_STRING;
                        return (
                          <Box key={index} width={225}>
                            <SingleButton
                              checkBoxColor={checkBoxColor}
                              title={plugs?.display_name}
                              checked={
                                selectedDataPackage === item?.id &&
                                _includes(selectedPlugins, plugs?.plugin_name)
                              }
                              onClick={() => handlePlugins(plugs?.plugin_name)}
                              infoButtonContent={
                                plugs?.id === 51 ? (
                                  <HTMLText text={plugs?.description} />
                                ) : (
                                  plugs?.description
                                )
                              }
                            />
                          </Box>
                        );
                      })}
                    </Box>
                    <Stack
                      direction='row'
                      alignItems='center'
                      flexWrap='wrap'
                      gap={1.3}
                    >
                      <Box>
                        <Button
                          variant={BUTTON_VARIANT_TYPE.CONTAINED}
                          text='Activate Plugin'
                          backgroundColor='var(--color-button-background-alt)'
                          borderColor='var(--color-button-background-alt)'
                          onClick={handleSubmit}
                          loading={loading}
                          width={145}
                        />
                      </Box>
                      <Box>
                        <Button
                          variant={BUTTON_VARIANT_TYPE.CONTAINED}
                          text='Cancel'
                          backgroundColor='var(--color-button-background-secondary)'
                          textColor='var(--color-button-text-secondary)'
                          borderColor='var(--color-button-background-secondary)'
                          onClick={() => setExpandedDataPackage(false)}
                          width={85}
                        />
                      </Box>
                    </Stack>
                  </AccordionDetails>
                </AccordionStyled>
              );
            })
          )}
        </Box>
      }
    />
  );
};

export default ActivePluginsModal;
