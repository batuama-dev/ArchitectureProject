import React from 'react';
import { SidebarTrigger } from '../ui/sidebar';
import { Separator } from '../ui/separator';

export default function Header() {
  return (
    <header className='bg-background/60 sticky top-0 z-20 flex h-16 shrink-0 items-center gap-2 backdrop-blur-md md:h-14 px-4 border-b'>
        <SidebarTrigger className='-ml-1 cursor-pointer' />
        <Separator orientation='vertical' className='mr-2 h-4' />
        <h2 className='font-semibold'>Tableau de bord</h2>
    </header>
  );
}
