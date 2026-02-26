// Libraries
import { Fragment } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, useSearchParams } from 'next/navigation';
import { useDraggable, useDroppable, DragOverlay } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import styled from '@emotion/styled';
import Typography from '@mui/material/Typography';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import CloseIcon from '@mui/icons-material/Close';
import _map from 'lodash/map';
import _find from 'lodash/find';

// Common Components
import Button from '@/components/Button';
import ActionButton from '@/components/Table/actionButton';

// Utils
import { BUTTON_TYPE, BUTTON_VARIANT_TYPE } from '@common/constants/defaults';

// Icons
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import { NoDataFoundSvg } from '@/images/common/comminSvgFile';

const DropContainer = styled(Stack)`
  width: 100%;
  height: 50px;
  padding: 8px;
  border: 1px Solid var(--color-table-border);
  border-radius: 8px;
  max-width: 230px;
  justify-content: center;
  align-items: center;

  &&.mapped {
    justify-content: space-between;
    border-left: 5px solid var(--color-button-background-alt);
    background-color: var(--color-white);
  }
`;

const DragContainer = styled(Stack)`
  width: 100%;
  padding: 8px;
  border: 1px solid var(--color-table-border);
  border-radius: 8px;
  position: relative;
  cursor: grab; // Changed to grab for draggable items
  justify-content: center;
  border-left: 5px solid var(--color-button-background-alt);
  background-color: var(--color-white);
`;

const AccordionStyled: any = styled(Accordion)`
  &&.MuiPaper-root.MuiAccordion-root.Mui-expanded {
    margin: 0;
  }

  .MuiButtonBase-root.MuiAccordionSummary-root {
    font-family: unset;
  }

  .MuiButtonBase-root.MuiAccordionSummary-root.Mui-expanded {
    min-height: 0;
  }

  .MuiButtonBase-root.MuiAccordionSummary-root.Mui-focusVisible {
    background-color: var(--color-transparent);
  }

  &&.MuiPaper-root.MuiAccordion-root {
    margin-bottom: 0;
    box-shadow: none;
    border-radius: 0;

    &::before {
      background-color: var(--color-transparent);
    }

    .MuiButtonBase-root.MuiAccordionSummary-root,
    .expand-icon.MuiButtonBase-root {
      padding: 10px 16px;
    }

    .MuiAccordionSummary-content {
      margin: 0;
    }
  }
`;

function Droppable(props: {
  id: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  const { isOver, setNodeRef } = useDroppable({
    id: props.id,
  });

  const style: React.CSSProperties = {
    opacity: isOver ? 1 : 0.5, // Slight change to indicate droppable, full opacity on hover
    backgroundColor: isOver
      ? 'var(--color-body-background)'
      : 'var(--color-transparent)',
    transition: 'opacity 0.2s ease-in-out',
    borderColor: props.error
      ? 'var(--color-text-error)'
      : 'var(--color-input-text-border)',
  };

  return (
    <DropContainer ref={setNodeRef} style={style}>
      {props.children}
    </DropContainer>
  );
}

function DraggableItem(props: {
  id: string | number;
  children: React.ReactNode;
  isActive?: boolean; // To style the original item when overlay is active
}) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: props.id,
  });
  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    visibility: props.isActive ? 'hidden' : 'visible', // Hide original when overlay is active
  };

  return (
    <DragContainer
      direction={'row'}
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
    >
      {props.children}
    </DragContainer>
  );
}

const CensusDataMapping = ({
  title,
  error,
  list,
  mappedData,
  dragItems,
  setMappedData,
  loading,
  availableDragItems,
  activeDragId,
  handleNext,
  nextLoading,
  handleCancel,
  navigateRoute,
  mappingError,
}: {
  title: string;
  error: boolean;
  list: any[];
  mappedData: any;
  dragItems: any[];
  setMappedData: any;
  loading: boolean;
  availableDragItems: any[];
  activeDragId: any;
  handleNext: any;
  nextLoading: boolean;
  handleCancel: any;
  navigateRoute: string;
  mappingError?: any;
}) => {
  const searchParams = useSearchParams();
  const type: any = searchParams.get('type');
  const view_mapping = type === 'view_mapping_data';
  const router = useRouter();

  const renderFieldDropZone = (data: any, error?: string) => {
    return _map(data, (fieldLabel, fieldKey) => {
      const currentDropZoneId = fieldKey;
      const mappedItemValue = mappedData[currentDropZoneId];
      return (
        <Grid size={{ xs: 12, md: 6, lg: 6 }} key={fieldKey}>
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            gap={'14px'}
            height={'100%'}
          >
            <Typography fontWeight={500}>{fieldLabel}</Typography>
            {mappedItemValue ? (
              <DropContainer className='mapped' direction='row' gap='8px'>
                <Tooltip
                  id='common-tooltip'
                  placement='top'
                  title={
                    _find(dragItems, (item) => item.id === mappedItemValue)
                      ?.label
                  }
                >
                  <Typography fontWeight={500} noWrap>
                    {
                      _find(dragItems, (item) => item.id === mappedItemValue)
                        ?.label
                    }
                  </Typography>
                </Tooltip>
                {!view_mapping && (
                  <ActionButton
                    icon={<CloseIcon fontSize='small' />}
                    title='Unmap'
                    onClick={() => {
                      setMappedData((prev: any) => {
                        const newData = { ...prev };
                        delete newData[currentDropZoneId];
                        return newData;
                      });
                    }}
                    mr='0'
                  />
                )}
              </DropContainer>
            ) : (
              <Droppable id={currentDropZoneId} error={error}>
                <Typography
                  fontWeight={500}
                  color={
                    error
                      ? 'var(--color-text-error)'
                      : 'var(--color-common-text)'
                  }
                >
                  Drop Here
                </Typography>
              </Droppable>
            )}
          </Stack>
        </Grid>
      );
    });
  };

  return (
    <Fragment>
      <Grid
        size={view_mapping ? { xs: 12 } : { xs: 12, sm: 8, md: 9 }}
        height='100%'
      >
        <Typography variant='h2' marginBottom={2.5}>
          {title}
        </Typography>
        <Box
          sx={{
            backgroundColor: 'var(--color-white)',
            padding: '16px',
            borderRadius: '8px',
          }}
        >
          {loading ? (
            <Box className='flex-column' gap='16px'>
              <Skeleton variant='rounded' height='80px' width='100%' />
              <Skeleton variant='rounded' height='80px' width='100%' />
              <Skeleton variant='rounded' height='80px' width='100%' />
              <Stack direction='row' gap='8px'>
                <Skeleton variant='rounded' height='40px' width='100px' />
                <Skeleton variant='rounded' height='40px' width='100px' />
              </Stack>
            </Box>
          ) : error ? (
            <Stack width='100%' alignItems='center'>
              {/* <NoDataFoundSvg line1='No Data' line2='Found' /> */}
              No Data Found
            </Stack>
          ) : (
            <Box>
              {_map(list, (zone, zoneIndex) => {
                let showActivityError =
                  zone?.type === 'activity' && mappingError?.['allEmpty'];
                return (
                  <AccordionStyled
                    key={zone?.title}
                    defaultExpanded={zoneIndex === 0}
                    sx={{
                      backgroundColor: `${
                        showActivityError
                          ? '#ff000020'
                          : 'var(--color-body-background)'
                      } !important`,
                      borderRadius: '8px !important',
                      marginBottom: '20px !important',
                    }}
                  >
                    <AccordionSummary
                      sx={{ padding: '0px' }}
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls={`panel${zoneIndex + 1}-content`}
                      id={`panel${zoneIndex + 1}-header`}
                    >
                      <Typography fontWeight={500}>{zone?.title}</Typography>
                    </AccordionSummary>
                    <AccordionDetails
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                      }}
                    >
                      {showActivityError && (
                        <Typography color='var(--color-text-error)'>
                          {mappingError?.['allEmpty']}
                        </Typography>
                      )}
                      <Grid container spacing='20px'>
                        {zone?.type === 'activity'
                          ? _map(zone?.fields, (subZone, fieldKey) => (
                              <Box
                                height='100%'
                                width='100%'
                                key={fieldKey}
                                sx={{
                                  backgroundColor: 'var(--color-white)',
                                  padding: '16px',
                                  borderRadius: '8px',
                                }}
                              >
                                <Stack
                                  direction='row'
                                  justifyContent='space-between'
                                  alignItems='center'
                                >
                                  <Typography
                                    color='var(--color-button-background-alt)'
                                    fontWeight={500}
                                  >
                                    {fieldKey}
                                  </Typography>
                                  {mappingError?.[fieldKey] && (
                                    <Typography
                                      color='var(--color-text-error)'
                                      marginBottom={1}
                                    >
                                      {mappingError?.[fieldKey]}
                                    </Typography>
                                  )}
                                </Stack>
                                <Grid container spacing='20px'>
                                  {renderFieldDropZone(
                                    subZone,
                                    mappingError?.[fieldKey]
                                  )}
                                </Grid>
                              </Box>
                            ))
                          : renderFieldDropZone(zone.fields)}
                      </Grid>
                    </AccordionDetails>
                  </AccordionStyled>
                );
              })}
              {view_mapping ? (
                <Button
                  variant={BUTTON_VARIANT_TYPE.CONTAINED}
                  text='Go Back'
                  backgroundColor='var(--color-button-background-secondary)'
                  textColor='var(--color-button-text-secondary)'
                  borderColor='var(--color-button-background-secondary)'
                  onClick={() => {
                    router.push(navigateRoute);
                  }}
                  width={85}
                />
              ) : (
                <Stack direction='row' mt='8px' gap='14px' flexWrap='wrap'>
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Next'
                    backgroundColor='var(--color-button-background-alt)'
                    borderColor='var(--color-button-background-alt)'
                    onClick={handleNext}
                    loading={nextLoading}
                    width={85}
                  />
                  <Button
                    variant={BUTTON_VARIANT_TYPE.CONTAINED}
                    text='Cancel'
                    backgroundColor='var(--color-button-background-secondary)'
                    textColor='var(--color-button-text-secondary)'
                    borderColor='var(--color-button-background-secondary)'
                    onClick={handleCancel}
                    width={85}
                  />
                </Stack>
              )}
            </Box>
          )}
        </Box>
      </Grid>
      <Grid
        size={{ xs: 12, sm: 4, md: 3 }}
        display={view_mapping ? 'none' : 'block'}
        height='100%'
      >
        <Typography variant='h2' marginBottom={2.5}>
          Drag From Here
        </Typography>
        <Box
          className='flex-column'
          height='100%'
          maxHeight={{ xs: '100%', sm: 'calc(100vh - 245px)' }}
          overflow='auto'
          gap='8px'
          sx={{
            backgroundColor: 'var(--color-white)',
            padding: '16px',
            borderRadius: '8px',
          }}
        >
          {availableDragItems.length === 0 ? (
            <Typography textAlign='center'>All items mapped.</Typography>
          ) : (
            _map(availableDragItems, (item) => (
              <DraggableItem
                id={item?.id}
                key={item?.id}
                isActive={activeDragId == item?.id}
              >
                <Typography
                  fontWeight={500}
                  textAlign='center'
                  sx={{ width: '100%' }}
                >
                  {item?.label}
                </Typography>
              </DraggableItem>
            ))
          )}
        </Box>
      </Grid>
      {typeof document !== 'undefined' &&
        createPortal(
          <DragOverlay dropAnimation={null}>
            {activeDragId ? (
              <DragContainer
                direction='row'
                style={{
                  cursor: 'grabbing',
                  boxShadow: '0px 6px 12px rgba(0,0,0,0.2)',
                  width: '200px',
                }}
              >
                <Typography
                  fontWeight={500}
                  textAlign='center'
                  sx={{ width: '100%' }}
                >
                  {_find(dragItems, (item) => item.id === activeDragId)?.label}
                </Typography>
              </DragContainer>
            ) : null}
          </DragOverlay>,
          document.body
        )}
    </Fragment>
  );
};

export default CensusDataMapping;
