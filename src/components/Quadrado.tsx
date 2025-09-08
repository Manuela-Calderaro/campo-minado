import React from 'react';

export default function Quadrado({ data, onClick }: { data: any; onClick: () => void }) {
  const estiloBase = 'w-10 h-10 flex items-center justify-center font-bold rounded cursor-pointer';
  const estiloAberto = data.opened ? 'bg-green-100' : 'bg-green-300';

  return (
    <div className={`${estiloBase} ${estiloAberto}`} onClick={onClick}>
      {data.opened && (data.hasFlower ? '🌸' : data.nearFlowers || '')}
    </div>
  );
}
