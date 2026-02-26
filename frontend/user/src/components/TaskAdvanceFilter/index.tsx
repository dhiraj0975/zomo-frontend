import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import React, { Fragment } from 'react';
import Menu from '@mui/material/Menu';
import ActionButton from '@/components/Table/actionButton';
import { Grid, Typography } from '@mui/material';
import { useTranslation } from '@/contexts/LangContext';
import CloseIcon from '@mui/icons-material/Close';
const TaskAdvanceFilter = ({
  icon,
  button,
  children,
  menuAnchor = 'left', // left | right | center
  menuProps = {},
  showHeader = true,
  title,
}: any) => {
  const { t } = useTranslation();
  // Calculate anchorOrigin & transformOrigin based on menuAnchor
  const getMenuPosition = () => {
    switch (menuAnchor) {
      case 'right':
        return {
          anchorOrigin: { vertical: 'bottom', horizontal: 'right' },
          transformOrigin: { vertical: 'top', horizontal: 'right' },
        };
      case 'center':
        return {
          anchorOrigin: { vertical: 'bottom', horizontal: 'center' },
          transformOrigin: { vertical: 'top', horizontal: 'center' },
        };
      case 'left':
      default:
        return {
          anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
          transformOrigin: { vertical: 'top', horizontal: 'left' },
        };
    }
  };

  const menuPosition = getMenuPosition();

  return (
    <PopupState variant='popover' popupId='dynamic-popup-menu'>
      {(popupState: any) => (
        <Fragment>
          {/* Trigger */}
          {icon
            ? React.cloneElement(icon, { ...bindTrigger(popupState) })
            : button &&
              React.cloneElement(button, { ...bindTrigger(popupState) })}

          {/* Menu */}

          {children && (
            <Menu
              anchorEl={popupState.anchorEl}
              {...bindMenu(popupState)}
              {...menuPosition}
              slotProps={{
                paper: {
                  sx: {
                    borderRadius: '10px',
                    padding: '1rem',
                    ...(menuProps?.slotProps?.paper?.sx || {}),
                  },
                  ...menuProps?.slotProps?.paper,
                },
                list: {
                  sx: {
                    paddingTop: 0,
                    paddingBottom: 0, // optional
                    ...(menuProps?.slotProps?.list?.sx || {}),
                  },
                },
              }}
              {...menuProps}
            >
              {showHeader && (
                <Grid container spacing={2} alignItems='center' mb={2}>
                  <Grid size={8}>
                    <Typography variant='h6' fontWeight={600}>
                      {t(title || 'Filter')}
                    </Typography>
                  </Grid>
                  <Grid size={4} textAlign='right'>
                    <ActionButton
                      icon={<CloseIcon />}
                      title={t('Close')}
                      onClick={popupState.close}
                    />
                  </Grid>
                </Grid>
              )}
              {React.cloneElement(children, { popupState })}
            </Menu>
          )}
        </Fragment>
      )}
    </PopupState>
  );
};

export default TaskAdvanceFilter;
