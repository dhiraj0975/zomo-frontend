import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import { TreeItem } from '@mui/x-tree-view/TreeItem';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import _includes from 'lodash/includes';
import _last from 'lodash/last';
import styled from '@emotion/styled';

const CustomTreeItem = styled(TreeItem)`
  & .MuiTreeItem-content {
    flex-direction: row-reverse;
    padding: 8px;
  }

  & .MuiCollapse-root {
    margin-left: 16px;
  }

  .Mui-focused,
  .Mui-selected,
  .Mui-expanded {
    .MuiTreeItem-label {
      font-weight: 500;
    }
    color: var(--primary-button-background-color);
    background-color: transparent !important;
    &:hover {
      color: var(--primary-button-background-color);
      background-color: transparent !important;
    }
  }
`;

export default function BorderedTreeView({
  list,
  onClick,
  expandedItems,
  selectedItems,
  handleExpandedItemsChange,
}: {
  list?: any;
  onClick?: any;
  expandedItems?: any[];
  selectedItems?: any;
  handleExpandedItemsChange?: any;
}) {
  const renderList = (list: any) => {
    return list.map((item: any) => {
      if (item.submenu && item.submenu.length > 0) {
        return (
          <CustomTreeItem key={item?.id} itemId={item.id} label={item?.title}>
            {renderList(item?.submenu)}
          </CustomTreeItem>
        );
      } else {
        return (
          <CustomTreeItem
            key={item.id}
            itemId={item.id}
            label={item.title}
            onClick={() => onClick(item)}
          />
        );
      }
    });
  };
  return (
    <SimpleTreeView
      expandedItems={expandedItems ?? []}
      onExpandedItemsChange={handleExpandedItemsChange}
      selectedItems={selectedItems}
      slots={{
        expandIcon: AddIcon,
        collapseIcon: RemoveIcon,
      }}
      //   sx={{ overflowX: 'hidden', minHeight: 270, flexGrow: 1, maxWidth: 300 }}
    >
      {renderList(list)}
    </SimpleTreeView>
  );
}
