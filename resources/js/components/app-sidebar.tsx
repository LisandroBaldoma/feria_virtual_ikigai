import { Link, usePage } from '@inertiajs/react';
import { Crown, Store, Tags } from 'lucide-react';
import AppLogo from '@/components/branding/AppLogo';
import AppLogoIcon from '@/components/branding/AppLogoIcon';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import categories from '@/routes/categories';
import owner from '@/routes/owner';
import platformStores from '@/routes/platform-stores';
import vendor from '@/routes/vendor';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const { auth } = usePage().props;
    const mainNavItems: NavItem[] = [
        ...(auth.user?.is_platform_owner
            ? [
                  {
                      title: 'Panel de la plataforma',
                      href: owner.dashboard(),
                      icon: Crown,
                  },
                  {
                      title: 'Categorías',
                      href: categories.index(),
                      icon: Tags,
                  },
                  {
                      title: 'Tiendas',
                      href: platformStores.index(),
                      icon: Store,
                  },
              ]
            : []),
        ...(auth.is_provider
            ? [
                  {
                      title: 'Panel de proveedor',
                      href: vendor.dashboard(),
                      icon: Store,
                  },
              ]
            : []),
    ];
    const logoHref = auth.user?.is_platform_owner
        ? owner.dashboard()
        : auth.is_provider
          ? vendor.dashboard()
          : null;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            {logoHref ? (
                                <Link href={logoHref} prefetch>
                                    <span className="group-data-[collapsible=icon]:hidden">
                                        <AppLogo className="h-8 w-auto" />
                                    </span>
                                    <span className="hidden size-8 shrink-0 group-data-[collapsible=icon]:block">
                                        <AppLogoIcon className="size-full" />
                                    </span>
                                </Link>
                            ) : (
                                <span>
                                    <span className="group-data-[collapsible=icon]:hidden">
                                        <AppLogo className="h-8 w-auto" />
                                    </span>
                                    <span className="hidden size-8 shrink-0 group-data-[collapsible=icon]:block">
                                        <AppLogoIcon className="size-full" />
                                    </span>
                                </span>
                            )}
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
