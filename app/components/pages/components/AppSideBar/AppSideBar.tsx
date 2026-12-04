//'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
} from '@/components/ui/sidebar';
import { ICategory } from '@/models';

import { CustomSidebarMenuItem } from './CustomSidebarMenuItem';

interface IProps {
  data: ICategory[];
}

export const AppSidebar = ({ data }: IProps) => {
  return (
    <Sidebar variant="inset">
      <SidebarHeader className="hidden md:block">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
          SM
        </span>
      </SidebarHeader>
      <SidebarContent className="pt-1">
        <ScrollArea className="h-[90vh]">
          <SidebarMenu>
            {data.map((item) => (
              <CustomSidebarMenuItem key={item.id} data={item} />
            ))}
          </SidebarMenu>
        </ScrollArea>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
};
