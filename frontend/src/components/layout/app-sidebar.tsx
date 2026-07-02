'use client';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';
import { LogOut, Home, FileText, Settings, Users, CreditCard, FileSpreadsheet, Search, BarChart3, UserCog, Bell, HelpCircle } from 'lucide-react';
import { authService } from '@/lib/auth';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { role } = useAuth();

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  const navItems = [
    { title: 'Tableau de bord', url: '/dashboard', icon: Home, roles: ['contribuable', 'inspecteur', 'admin'] },
    { title: 'Déclarations', url: '/declarations', icon: FileText, roles: ['contribuable', 'inspecteur', 'admin'] },
    { title: 'Contribuables', url: '/contribuables', icon: Users, roles: ['inspecteur', 'admin'] },
    { title: 'Paiements', url: '/paiements', icon: CreditCard, roles: ['contribuable', 'inspecteur', 'admin'] },
    { title: 'Bilans', url: '/bilans', icon: FileSpreadsheet, roles: ['contribuable', 'inspecteur', 'admin'] },
    { title: 'Inspections', url: '/inspections', icon: Search, roles: ['inspecteur', 'admin'] },
    { title: 'Rapports', url: '/rapports', icon: BarChart3, roles: ['inspecteur', 'admin'] },
    { title: 'Agents', url: '/agents', icon: UserCog, roles: ['admin'] },
    { title: 'Créer un compte', url: '/admin/creer-compte', icon: UserCog, roles: ['admin'] },
    { title: 'Alertes', url: '/alertes', icon: Bell, roles: ['contribuable', 'inspecteur', 'admin'] },
    { title: 'Aide', url: '/aide', icon: HelpCircle, roles: ['contribuable', 'inspecteur', 'admin'] },
    { title: 'Paramètres', url: '/settings', icon: Settings, roles: ['contribuable', 'inspecteur', 'admin'] },
  ];

  const filteredItems = navItems.filter(item => !role || item.roles.includes(role));

  return (
    <Sidebar collapsible='icon' className="min-w-[240px] flex-shrink-0">
      <SidebarHeader className='group-data-[collapsible=icon]:pt-4 p-4'>
        <Link href="/dashboard" className="flex items-center gap-2 overflow-hidden">
          <Image src="/image/DGI_logo.png" alt="DGI Logo" width={32} height={32} className="flex-shrink-0" />
          <span className='text-sm font-bold truncate group-data-[collapsible=icon]:hidden text-red-600'>D.GENERALE DES IMPOTS</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {filteredItems.map((item) => (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.title}
                  isActive={pathname === item.url}
                  className="flex items-center gap-3 w-full group-data-[collapsible=icon]:justify-center"
                >
                  <Link href={item.url} className="flex items-center gap-3 group-data-[collapsible=icon]:justify-center">
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    <span className="truncate group-data-[collapsible=icon]:hidden">{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} className="flex items-center gap-3 cursor-pointer">
              <LogOut className="h-5 w-5 flex-shrink-0" />
              <span className="truncate group-data-[collapsible=icon]:hidden">Déconnexion</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
