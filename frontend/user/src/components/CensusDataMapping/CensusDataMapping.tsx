import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import React, { Fragment } from 'react';
import styled from '@emotion/styled';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useDraggable, useDroppable, DragOverlay } from '@dnd-kit/core';
import { createPortal } from 'react-dom';
import { CSS } from '@dnd-kit/utilities';
import CloseIcon from '@mui/icons-material/Close';
import ActionButton from '@/components/Table/actionButton';
import CardStyled from '@/components/Card';
import { useRouter, useSearchParams } from 'next/navigation';
import _map from 'lodash/map';
import _find from 'lodash/find';
import { NoDataFoundSvg } from '@/images/common/comminSvgFile';
import CustomTooltip from '@/components/Tooltip';
import { useTranslation } from '@/contexts/LangContext';
import Button from '@/components/Button';
import { BUTTON_TYPE } from '@common/constants/defaults';

const StyledContainer: any = styled(CardStyled, {
  shouldForwardProp: (prop) => !['gap'].includes(prop),
})`
  display: flex;
  flex-direction: column;
  gap: ${({ gap }: any) => gap};
`;

const DropContainer = styled(Stack)`
  width: 100%;
  height: 50px;
  padding: 8px;
  border: 1px Solid var(--placeholder-text-color);
  border-radius: 8px;
  max-width: 230px;
  justify-content: center;
  align-items: center;

  &&.mapped {
    justify-content: space-between;
    border-left: 5px solid var(--heading-color);
    background-color: var(--card-background-color);
  }
`;

const DragContainer = styled(Stack)`
  width: 100%;
  padding: 8px;
  border: 1px Solid var(--placeholder-text-color);
  border-radius: 8px;
  position: relative;
  cursor: grab; // Changed to grab for draggable items
  justify-content: center;
  border-left: 5px solid var(--heading-color);
  background-color: var(--card-background-color);
`;

const StyledAccordion = styled(Accordion)`
  padding: 12px 24px;
  color: var(--card-text-color) !important;
  box-shadow: none !important;
  border-radius: 8px !important;

  &:before {
    display: none;
  }

  &.Mui-expanded {
    margin: 0 !important;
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
    backgroundColor: isOver ? 'var(--card-background-color)' : 'transparent',
    transition: 'opacity 0.2s ease-in-out',
    borderColor: props.error
      ? 'var(--error-text-color)'
      : 'var(--placeholder-text-color)',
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
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const type: any = searchParams.get('type');
  const view_mapping = type === 'view_mapping_data';
  const router = useRouter();

  const renderFieldDropZone = (data: any, error?: string) => {
    return _map(data, (fieldLabel, fieldKey) => {
      const currentDropZoneId = fieldKey;
      const mappedItemValue = mappedData[currentDropZoneId];
      return (
        <Grid size={{ xs: 12, md: 6, lg: 4 }} key={fieldKey}>
          <Stack
            direction={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
            gap={'14px'}
            height={'100%'}
          >
            <Typography variant='caption' fontWeight={500}>
              {fieldLabel}
            </Typography>
            {mappedItemValue ? (
              <DropContainer className='mapped' direction={'row'} gap={'8px'}>
                <CustomTooltip
                  title={
                    _find(dragItems, (item) => item.id === mappedItemValue)
                      ?.label
                  }
                  placement='top'
                  bgColor='var(--theme-color)'
                  textColor='var(--theme-text-color)'
                  arrow
                >
                  <Typography
                    fontWeight={500}
                    color='var(--placeholder-text-color)'
                    noWrap
                  >
                    {
                      _find(dragItems, (item) => item.id === mappedItemValue)
                        ?.label
                    }
                  </Typography>
                </CustomTooltip>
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
                  variant='caption'
                  fontWeight={500}
                  color={
                    error
                      ? 'var(--error-text-color)'
                      : 'var(--placeholder-text-color)'
                  }
                >
                  {t('Drop Here')}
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
        size={view_mapping ? { xs: 12 } : { xs: 12, sm: 8, md: 10 }}
        height={'100%'}
      >
        <StyledContainer
          ModelTitle={title}
          height={'100%'}
          maxHeight={{ xs: '100%', sm: 'calc(100vh - 245px)' }}
          overflow={'auto'}
          mb={'0'}
          scrollbar={'auto'}
          gap={'24px'}
        >
          {loading ? (
            <Fragment>
              <Skeleton variant='rounded' height={'80px'} width={'100%'} />
              <Skeleton variant='rounded' height={'80px'} width={'100%'} />
              <Skeleton variant='rounded' height={'80px'} width={'100%'} />
              <Stack direction={'row'} gap={'8px'}>
                <Skeleton variant='rounded' height={'40px'} width={'100px'} />
                <Skeleton variant='rounded' height={'40px'} width={'100px'} />
              </Stack>
            </Fragment>
          ) : error ? (
            <Stack width={'100%'} alignItems={'center'}>
              <NoDataFoundSvg line1='No Data' line2='Found' />
            </Stack>
          ) : (
            <Fragment>
              {_map(list, (zone, zoneIndex) => {
                let showActivityError =
                  zone?.type === 'activity' && mappingError?.['allEmpty'];
                return (
                  <StyledAccordion
                    key={zone?.title}
                    defaultExpanded={zoneIndex === 0}
                    sx={{
                      backgroundColor: `${
                        showActivityError
                          ? '#ff000020'
                          : 'var(--theme-opacity-4)'
                      } !important`,
                    }}
                  >
                    <AccordionSummary
                      sx={{ padding: '0px' }}
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls={`panel${zoneIndex + 1}-content`}
                      id={`panel${zoneIndex + 1}-header`}
                    >
                      <Typography fontWeight={500}>{t(zone?.title)}</Typography>
                    </AccordionSummary>
                    {showActivityError && (
                      <Typography
                        variant='caption'
                        color='var(--error-text-color)'
                      >
                        {t(mappingError?.['allEmpty'])}
                      </Typography>
                    )}
                    <AccordionDetails
                      sx={{
                        padding: '16px 0px 0px 0px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                      }}
                    >
                      <Grid container spacing={'14px'}>
                        {zone?.type === 'activity'
                          ? _map(zone?.fields, (subZone, fieldKey) => (
                              <StyledContainer
                                height={'100%'}
                                mb={'0'}
                                gap={'24px'}
                                key={fieldKey}
                              >
                                <Stack
                                  direction={'row'}
                                  justifyContent={'space-between'}
                                  alignItems={'center'}
                                >
                                  <Typography
                                    color='var(--theme-color)'
                                    fontWeight={500}
                                  >
                                    {fieldKey}
                                  </Typography>
                                  {mappingError?.[fieldKey] && (
                                    <Typography
                                      variant='caption'
                                      color='var(--error-text-color)'
                                    >
                                      {mappingError?.[fieldKey]}
                                    </Typography>
                                  )}
                                </Stack>
                                <Grid container spacing={'20px'}>
                                  {renderFieldDropZone(
                                    subZone,
                                    mappingError?.[fieldKey]
                                  )}
                                </Grid>
                              </StyledContainer>
                            ))
                          : renderFieldDropZone(zone.fields)}
                      </Grid>
                    </AccordionDetails>
                  </StyledAccordion>
                );
              })}
              {view_mapping ? (
                <Button
                  className='outline-primary'
                  text='Go Back'
                  onClick={() => {
                    router.push(navigateRoute);
                  }}
                />
              ) : (
                <Stack
                  direction={'row'}
                  mt={'8px'}
                  gap={'14px'}
                  flexWrap={'wrap'}
                >
                  <Button
                    type={BUTTON_TYPE.SUBMIT}
                    onClick={handleNext}
                    loading={nextLoading}
                    effect='progress'
                    text='Next'
                    width={119}
                  />
                  <Button
                    className='outline-primary'
                    text='Cancel'
                    onClick={handleCancel}
                  />
                </Stack>
              )}
            </Fragment>
          )}
        </StyledContainer>
      </Grid>
      <Grid
        size={{ xs: 12, sm: 4, md: 2 }}
        display={view_mapping ? 'none' : 'block'}
        height={'100%'}
      >
        <StyledContainer
          ModelTitle={'Drag From Here'}
          height={'100%'}
          maxHeight={{ xs: '100%', sm: 'calc(100vh - 245px)' }}
          overflow={'auto'}
          mb={'0'}
          scrollbar={'auto'}
          gap={'8px'}
        >
          {availableDragItems.length === 0 ? (
            <Typography
              textAlign={'center'}
              color='var(--placeholder-text-color)'
            >
              {t('All items mapped.')}
            </Typography>
          ) : (
            _map(availableDragItems, (item) => (
              <DraggableItem
                id={item?.id}
                key={item?.id}
                isActive={activeDragId == item?.id}
              >
                <Typography
                  fontWeight={500}
                  color='var(--placeholder-text-color)'
                  textAlign={'center'}
                  sx={{ width: '100%' }}
                >
                  {item?.label}
                </Typography>
              </DraggableItem>
            ))
          )}
        </StyledContainer>
      </Grid>

      {typeof document !== 'undefined' &&
        createPortal(
          <DragOverlay dropAnimation={null}>
            {activeDragId ? (
              <DragContainer
                direction={'row'}
                style={{
                  cursor: 'grabbing',
                  boxShadow: '0px 6px 12px rgba(0,0,0,0.2)',
                  width: '200px',
                }}
              >
                <Typography
                  fontWeight={500}
                  textAlign={'center'}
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
