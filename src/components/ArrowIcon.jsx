import React from 'react';

// Google Material Symbols Outlined at 24 px. See /material-symbols-license.txt.
export const arrowPaths = {
 ArrowUpRight: 'm256-240-56-56 384-384H240v-80h480v480h-80v-344L256-240Z',
 ArrowDownRight: 'M360-200v-80h264L160-744l56-56 464 464v-264h80v400H360Z',
 ArrowDown: 'M440-800v487L216-537l-56 57 320 320 320-320-56-57-224 224v-487h-80Z',
 ArrowLeft: 'm313-440 224 224-57 56-320-320 320-320 57 56-224 224h487v80H313Z',
 ArrowRight: 'M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z',
 ArrowSeparate: 'M280-160 80-360l200-200 56 57-103 103h287v80H233l103 103-56 57Zm400-240-56-57 103-103H440v-80h287L624-743l56-57 200 200-200 200Z',
 NavArrowDown: 'M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z',
};

export default function ArrowIcon({name, className = 'content-icon'}) {
 return <svg className={className} width="1em" height="1em" viewBox="0 -960 960 960"
  fill="currentColor" aria-hidden="true" focusable="false">
  <path d={arrowPaths[name]} />
 </svg>;
}
