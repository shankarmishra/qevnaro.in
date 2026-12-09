import { useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';
import { useMedia } from './useVisible';

/**
 * A floating card that follows the pointer while it is over a list, showing a preview of the
 * hovered row. Rows call `show(id)` on enter; the container calls `hide()` on leave.
 */
export function useHoverPreview() {
  const [active, setActive] = useState<string | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.5 });
  const fine = useMedia('(hover: hover) and (pointer: fine)');

  const bind = {
    onPointerMove: (e: React.PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    },
    onPointerLeave: () => setActive(null),
  };
  return { active: fine ? active : null, show: setActive, bind, sx, sy };
}
