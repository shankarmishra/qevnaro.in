import React, { Suspense, lazy } from 'react';
import { LineArt, type LineArtKind } from './line-art/LineArt';
import type { ObjectKind } from '../three/objects';
import { useCanUse3D, useIdle } from '../../lib/service3d';

const ObjectView = lazy(() => import('../three/objects'));

const FALLBACK: Record<ObjectKind, LineArtKind> = { build: 'code', grow: 'growth', brand: 'brand', automate: 'ai' };

/**
 * A live 3D object for a service group. Server HTML and devices without WebGL get the
 * matching line drawing instead; the 3D version takes over once the page is idle.
 */
export const ServiceObject: React.FC<{ kind: ObjectKind; className?: string }> = ({ kind, className = '' }) => {
  const idle = useIdle();
  const ok = useCanUse3D();
  const live = idle && ok;

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <div className={`absolute inset-0 text-brand-navy transition-opacity duration-700 ${live ? 'opacity-0' : 'opacity-100'}`}>
        <LineArt kind={FALLBACK[kind]} className="h-full w-full" />
      </div>
      {live && (
        <Suspense fallback={null}>
          <ObjectView kind={kind} className="absolute inset-0" />
        </Suspense>
      )}
    </div>
  );
};

export default ServiceObject;
