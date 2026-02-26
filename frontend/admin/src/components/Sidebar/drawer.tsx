'use client';

// Libraries
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';

// Common Components
import Sidebar from '@/components/Sidebar';

const SidebarDrawer = ({ openDrawer, setOpenDrawer }: any) => {
  return (
    <Drawer open={openDrawer} onClose={() => setOpenDrawer(!openDrawer)}>
      <Box width={265} role='presentation'>
        <Sidebar closeSidebarDrawer={() => setOpenDrawer(!openDrawer)} />
      </Box>
    </Drawer>
  );
};

export default SidebarDrawer;
