// 墨の円相（筆のかすれ付き）
let __bi=0;
function brushEnso(ink='#1d1c19',w=1){const id='bf'+(__bi++);
 return `<svg viewBox="0 0 120 120" aria-hidden="true" class="bz"><defs><filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${__bi*7}"/><feDisplacementMap in="SourceGraphic" scale="${4.5*w}"/></filter></defs>
 <g filter="url(#${id})" fill="none" stroke="${ink}" stroke-linecap="round">
 <path d="M86 16 C62 2 24 10 12 40 C1 70 22 108 60 110 C94 112 114 84 108 54 C106 42 100 32 92 25" stroke-width="${7.5*w}" opacity=".88"/>
 <path d="M86 16 C62 2 24 10 12 40 C5 58 9 76 20 89" stroke-width="${11*w}" opacity=".55"/>
 <path d="M60 110 C94 112 114 84 108 54" stroke-width="${2.2*w}" stroke-dasharray="14 3 6 2 20 4" opacity=".6" transform="translate(-2 -3)"/>
 <path d="M92 25 C96 29 99 33 101 38" stroke-width="${2*w}" opacity=".45"/></g></svg>`}
