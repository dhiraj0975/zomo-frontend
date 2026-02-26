import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Button from '@/components/Button';
import { BUTTON_TYPE } from '@common/constants/defaults';
import { FormikProps } from 'formik';
import CardStyled from '@/components/Card';
import CircularChart from '@/components/CircularChart';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { DeleteSvg, EditSvg } from '@/images/module';
import { useTranslation } from '@/contexts/LangContext';
import CustomTable from '@/components/Table';
import TabsWrapper from '@/components/Tabs';
import {
  ChatSvg,
  Globalsvg,
  NotificationSvg,
  SpouseSvg,
} from '@/images/header';
import _noop from 'lodash/noop';

const PreviewContainer = ({
  activeTab,
  formik,
}: {
  activeTab: number;
  formik: FormikProps<any>;
}) => {
  const { t } = useTranslation();

  return (
    <CardStyled>
      <Box display={'flex'} flexDirection={'column'} gap={{ xs: 2, md: 3 }}>
        <Typography
          variant='h2'
          fontWeight={500}
          color={formik.values.theme_color || 'var(--progress-bar-color)'}
        >
          {t('Preview')}
        </Typography>
        {/* slider theme */}
        <Box display={'flex'} flexDirection={'column'} gap={'12px'}>
          <Typography variant='body2' fontWeight={500}>
            {t('Progress Color')} :
          </Typography>
          <LinearProgress
            variant='determinate'
            sx={{
              height: '8px',
              borderRadius: '5px',
              '&.MuiLinearProgress-colorPrimary': {
                backgroundColor: '#eee',
              },
              '& .MuiLinearProgress-bar': {
                borderRadius: '5px',
                backgroundColor:
                  (activeTab === 0
                    ? formik.values.theme_color
                    : formik.values.progress_color) ||
                  'var(--progress-bar-color)',
              },
            }}
            value={60}
            aria-valuemax={100}
          />
          <Typography variant='body2' fontWeight={500}>
            {t('Dashboard Progress Color')} :
          </Typography>
          <CircularChart
            value={20}
            strokeDasharray={`${20}, 100`}
            strokeColor={
              (activeTab === 0
                ? formik.values.theme_color
                : formik.values.progress_color) || 'var(--progress-bar-color)'
            }
            width='95px'
            height='95px'
            margin='0'
          />
        </Box>
        {/* link theme */}
        <Box display={'flex'} flexDirection={'column'} gap={1.5}>
          <Typography variant='body2' fontWeight={500}>
            {t('Link Color')} :
          </Typography>
          <Typography variant='caption' fontWeight={400}>
            {t(
              'Reduced absenteeism from work, and a greater overall productivity.'
            )}{' '}
            <Typography
              variant='caption'
              sx={{
                color:
                  (activeTab === 0
                    ? formik.values.theme_color
                    : formik.values.link_color) || 'var(--link-color)',
              }}
              component={'span'}
            >
              {t('www.zomohealth.com')}
            </Typography>{' '}
            {t(
              'Moreover, fitness can promote a sense of community as people come together in group activities like sports, fitness classes.'
            )}
          </Typography>
          <Stack direction='row' alignItems='center' spacing={1}>
            <Typography
              variant='caption'
              sx={{
                color:
                  (activeTab === 0
                    ? formik.values.theme_color
                    : formik.values.link_color) || 'var(--link-color)',
              }}
            >
              {t('View All')}
            </Typography>
            <ArrowForwardIcon
              sx={{
                color:
                  (activeTab === 0
                    ? formik.values.theme_color
                    : formik.values.link_color) || 'var(--link-color)',
              }}
              fontSize='small'
            />
          </Stack>
        </Box>
        {/* button theme */}
        <Box display={'flex'} flexDirection={'column'} gap={'12px'}>
          <Typography variant='body2' fontWeight={500}>
            {t('Button Color')} :
          </Typography>
          <Box display={'flex'} flexWrap={'wrap'} gap={'10px'}>
            <Button
              text={'Save'}
              type={BUTTON_TYPE.PRIMARY}
              textColor={'#ffffff'}
              backgroundColor={
                (activeTab === 0
                  ? formik.values.theme_color
                  : formik.values.button_color) ||
                'var(--primary-button-background-color)'
              }
              borderColor={
                (activeTab === 0
                  ? formik.values.theme_color
                  : formik.values.button_color) ||
                'var(--primary-button-background-color)'
              }
              HoverbgColor={
                (activeTab === 0
                  ? formik.values.theme_color
                  : formik.values.button_color) ||
                'var(--primary-button-back-opacity)'
              }
              HoverColor={'#ffffff'}
            />
            <Button
              text={'Cancel'}
              className='outline-primary'
              textColor={
                (activeTab === 0
                  ? formik.values.theme_color
                  : formik.values.button_color) ||
                'var(--primary-button-background-color)'
              }
              borderColor={
                (activeTab === 0
                  ? formik.values.theme_color
                  : formik.values.button_color) ||
                'var(--primary-button-background-color)'
              }
              HoverbgColor={
                (activeTab === 0
                  ? `${formik.values.theme_color}1A`
                  : `${formik.values.button_color}1A`) ||
                'var(--primary-button-back-opacity)'
              }
              HoverColor={
                (activeTab === 0
                  ? formik.values.theme_color
                  : formik.values.button_color) ||
                'var(--primary-button-background-color)'
              }
            />
            <Button
              className='selected'
              textColor={
                (activeTab === 0
                  ? `${formik.values.theme_color}`
                  : `${formik.values.button_color}`) ||
                'var(--primary-button-background-color)'
              }
              HoverbgColor={'transparent'}
              HoverBorder={'transparent'}
              borderColor={'transparent'}
              backgroundColor={'#ffffff33'}
              text={'Organization'}
            />
          </Box>
          <TabsWrapper
            list={['Tab1', 'Tab 2']}
            activeTab={0}
            alignItems='flex-start'
            fullBorderBottom='1px solid var(--input-border-color)'
            orientation='horizontal'
            handleTabChange={_noop}
            borderBottom={`3px solid ${
              (activeTab === 0
                ? `${formik.values.theme_color}`
                : `${formik.values.button_color}`) ||
              'var(--primary-button-background-color)'
            }`}
            minheight={0}
            minWidth={'70px'}
            Justifycontent={'center'}
            labelColor={
              (activeTab === 0
                ? `${formik.values.theme_color}`
                : `${formik.values.button_color}`) ||
              'var(--primary-button-background-color)'
            }
          />
        </Box>
        {/* heading theme */}
        <Box display={'flex'} flexDirection={'column'} gap={1.5}>
          <Typography variant='body2' fontWeight={500}>
            {t('Heading Color')} :
          </Typography>
          <Box
            sx={{
              display: 'flex',
              gap: 1.5,
              textTransform: 'capitalize',
            }}
          >
            <Box
              sx={{
                width: '8px',
                height: 'auto',
                backgroundColor:
                  (activeTab === 0
                    ? `${formik.values.theme_color}33`
                    : `${formik.values.header_color}33`) ||
                  'var(--heading-opacity)',
                borderRadius: '40px',
              }}
            ></Box>
            <Typography variant='body2' fontWeight={500}>
              {t('Reward for Fitness Engagement Summary - Activity Details')}
            </Typography>
          </Box>
        </Box>
        {/* icon theme */}
        <Box display={'flex'} flexDirection={'column'} gap={1.5}>
          <Typography variant='body2' fontWeight={500}>
            {t('Icon Color')} :
          </Typography>
          <Box display={'flex'} gap={1}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '6px',
                padding: '6px',
                color:
                  (activeTab === 0
                    ? formik.values.theme_color
                    : formik.values.icons_color) || 'var(--icon-color)',
                '&:hover': {
                  backgroundColor:
                    (activeTab === 0
                      ? formik.values.theme_color
                      : formik.values.icons_color) || 'var(--icon-color)',
                  svg: {
                    color: '#fff',
                  },
                },
              }}
            >
              <DeleteSvg />
            </Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: '6px',
                padding: '6px',
                color:
                  (activeTab === 0
                    ? formik.values.theme_color
                    : formik.values.icons_color) || 'var(--icon-color)',
                '&:hover': {
                  backgroundColor:
                    (activeTab === 0
                      ? formik.values.theme_color
                      : formik.values.icons_color) || 'var(--icon-color)',
                  svg: {
                    color: '#fff',
                  },
                },
              }}
            >
              <EditSvg />
            </Box>
            <Box
              display={'flex'}
              width={'32px'}
              height={'32px'}
              alignItems={'center'}
              justifyContent={'center'}
            >
              <Globalsvg
                fillColor={
                  (activeTab === 0
                    ? formik.values.theme_color
                    : formik.values.icons_color) || 'var(--icon-color)'
                }
              />
            </Box>
            <Box
              display={'flex'}
              width={'32px'}
              height={'32px'}
              alignItems={'center'}
              justifyContent={'center'}
            >
              <SpouseSvg
                fillColor={
                  (activeTab === 0
                    ? formik.values.theme_color
                    : formik.values.icons_color) || 'var(--icon-color)'
                }
              />
            </Box>
            <Box
              display={'flex'}
              width={'32px'}
              height={'32px'}
              alignItems={'center'}
              justifyContent={'center'}
            >
              <ChatSvg
                fillColor={
                  (activeTab === 0
                    ? formik.values.theme_color
                    : formik.values.icons_color) || 'var(--icon-color)'
                }
              />
            </Box>
            <Box
              display={'flex'}
              width={'32px'}
              height={'32px'}
              alignItems={'center'}
              justifyContent={'center'}
            >
              <NotificationSvg
                fillColor={
                  (activeTab === 0
                    ? formik.values.theme_color
                    : formik.values.icons_color) || 'var(--icon-color)'
                }
              />
            </Box>
          </Box>
        </Box>
        {/* table theme */}
        <Box display={'flex'} flexDirection={'column'} gap={'12px'}>
          <Typography variant='body2' fontWeight={500}>
            {t('Table Color')} :
          </Typography>

          <CustomTable
            col={['Column 1', 'Column 2']}
            pagination={true}
            columnBackgroundColor={
              (activeTab === 0
                ? `${formik.values.theme_color}0a`
                : `${formik.values.table_color}0a`) ||
              'var(--table-background-color)'
            }
            minWidth={'200px'}
          >
            <TableRow>
              <TableCell>Row 1</TableCell>
              <TableCell>Row 1</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Row 2</TableCell>
              <TableCell>Row 2</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Row 3</TableCell>
              <TableCell>Row 3</TableCell>
            </TableRow>
          </CustomTable>
        </Box>
      </Box>
    </CardStyled>
  );
};

export default PreviewContainer;
