// Libraries
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import styled from '@emotion/styled';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import _map from 'lodash/map';
import _replace from 'lodash/replace';
import clsx from 'clsx';
import _includes from 'lodash/includes';

// Common Components
import CheckBox from '@/components/CheckBox';

// Icons
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const BoxStyled: any = styled(Box)`
  width: 100%;
  height: 100%;
  border: 1px solid var(--color-table-border);
  opacity: ${({ loading }: any) => (loading ? 0.625 : 1)};
  pointer-events: ${({ loading }: any) => (loading ? 'none' : 'auto')};

  .title {
    padding: 14px 32px;
    background-color: var(--color-transparent);
    border-bottom: 1px solid var(--color-table-border);
  }
`;

const AccordionStyled = styled(Accordion)`
  &&.MuiPaper-root.MuiAccordion-root:nth-of-type(even) {
    background-color: var(--color-transparent);
  }

  &&.MuiPaper-root.MuiAccordion-root.Mui-expanded {
    margin: 0;
  }

  &&.MuiPaper-root.MuiAccordion-root {
    margin-bottom: 0;
    box-shadow: none;
    border-radius: 0;

    &::before {
      background-color: var(--color-transparent);
    }

    .MuiButtonBase-root.MuiAccordionSummary-root {
      font-family: unset;
    }

    .MuiButtonBase-root {
      padding: 20px 32px;
      padding-right: 20px;
    }

    .MuiAccordionSummary-content {
      margin: 0;
    }
  }

  &&.MuiPaper-root.MuiAccordion-root.nested-accordion {
    background-color: var(--color-transparent);

    &::before {
      background-color: var(--color-transparent);
    }

    .MuiButtonBase-root {
      padding-left: 60px;
    }

    .MuiAccordionDetails-root {
      padding-left: 60px;
      padding-right: 25px;
      display: flex;
      flex-wrap: wrap;
      grid-gap: 20px;
    }
  }
`;

const NestedAccordion = ({
  expanded,
  handleChange,
  data,
  roleId,
  save,
  selectedActionId,
  addRolePage,
}: any) => {
  return _map({ data }, (item: any, index: number) => {
    return (
      <AccordionStyled
        key={index}
        expanded={expanded === item.controller}
        onChange={handleChange(item.controller)}
        className='nested-accordion'
      >
        <AccordionSummary
          aria-controls='panel-content'
          id={item.controller}
          expandIcon={
            <IconButton aria-label='collapse' className='expand-icon'>
              <KeyboardArrowDownIcon />
            </IconButton>
          }
        >
          <Typography
            fontSize={16}
            color={
              expanded === item.controller
                ? 'var(--color-button-background-alt)'
                : 'var(--color-button-text-secondary)'
            }
          >
            {_replace(
              _replace(item.controller, /Controller/g, ''),
              /([A-Z])/g,
              ' $1'
            )}
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          {_map(item?.actions, (list, index) => (
            <Stack
              direction='row'
              alignItems='center'
              spacing={1.3}
              onClick={() =>
                !_includes([1], roleId) && save(list?.id, list?.permission)
              }
              className={clsx(
                'user-select',
                !_includes([1], roleId) && 'cursor-pointer'
              )}
              key={index}
              width={150}
            >
              {addRolePage ? (
                <CheckBox checked={_includes(selectedActionId, list?.id)} />
              ) : (
                <CheckBox checked={list?.permission} />
              )}
              <Typography color='var(--color-title)'>{list.action}</Typography>
            </Stack>
          ))}
        </AccordionDetails>
      </AccordionStyled>
    );
  });
};

const Permissions = ({
  roleId,
  loading,
  modulesList,
  save,
  expanded,
  expandedSub,
  setExpanded,
  setExpandedSub,
  selectedActionId,
  addRolePage,
}: any) => {
  const handleChange = (panel: string) => (event: any, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const handleChangeSub =
    (panel: string) => (event: any, isExpanded: boolean) => {
      setExpandedSub(isExpanded ? panel : false);
    };

  return (
    <BoxStyled loading={loading}>
      <Typography
        className='title'
        fontSize={16}
        color='var(--color-button-background-alt)'
      >
        Alias
      </Typography>
      {_map(modulesList, (item: any, index: number) => {
        return (
          <AccordionStyled
            key={index}
            expanded={expanded === item.module}
            onChange={handleChange(item.module)}
          >
            <AccordionSummary
              aria-controls='panel-content'
              id={item.module}
              expandIcon={
                <IconButton aria-label='collapse' className='expand-icon'>
                  <KeyboardArrowDownIcon />
                </IconButton>
              }
            >
              <Typography
                fontSize={16}
                color={
                  expanded === item.module
                    ? 'var(--color-button-background-alt)'
                    : 'var(--color-button-text-secondary)'
                }
              >
                {_replace(
                  _replace(item.module, /Module/g, ''),
                  /([A-Z])/g,
                  ' $1'
                )}
              </Typography>
            </AccordionSummary>
            {_map(item?.controllers, (list: any, key: number) => {
              return (
                <NestedAccordion
                  key={key}
                  expanded={expandedSub}
                  handleChange={handleChangeSub}
                  data={list}
                  roleId={roleId}
                  save={save}
                  selectedActionId={selectedActionId}
                  addRolePage={addRolePage}
                />
              );
            })}
          </AccordionStyled>
        );
      })}
    </BoxStyled>
  );
};

export default Permissions;
