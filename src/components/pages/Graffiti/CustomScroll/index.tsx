import React from 'react';
import { animated, config } from 'react-spring';
import { useGesture } from 'react-use-gesture';
// @ts-ignore
import useDimensions from 'react-use-dimensions';

import getCenterCoordinates from '../getCenterCoordinates';
import { useInertia } from './inertia';
import styles from './CustomScroll.module.scss';

const getInitialCoordinates = () => {
  const { x, y } = getCenterCoordinates()

  return {
    x: -x,
    y: -y,
  };
};

const CustomScroll: React.FC<any> = ({ children }) => {
  const [{ y, x }, set] = useInertia(getInitialCoordinates());
  const [ref, { height, width }] = useDimensions();
  const wHeight = window.innerHeight;
  const wWidth = window.innerWidth;

  const bounds = {
    y: [-height + wHeight, 0],
    x: [-width + wWidth, 0]
  };

  const bind = useGesture(
    {
      onDrag: ({ down, movement: [mx, my], vxvy: [vx, vy] }) => {
        if (down) {
          set({
            y: my,
            x: mx,
            config: {
              decay: false,
              velocity: 0,
              bounce: 0,
              bounds,
            }
          });
        } else {
          set({
            y: my,
            x: mx,
            config: {
              inertia: true,
              bounds,
              velocities: { y: vy, x: vx },
              bounce: 0
            }
          });
        }
      },
      onWheel: ({ delta: [dx, dy] }) => {
        set({
          y: Math.max(-height + wHeight, Math.min(y.get() - dy * 3, 0)),
          x: Math.max(-width + wWidth, Math.min(x.get() - dx * 3, 0)),
          config: {
            ...config.stiff,
            bounds,
            bounce: 0,
          }
        });
      }
    },
    {
      drag: {
        initial: () => [x.get(), y.get()],
        bounds: {
          top: -height + wHeight,
          bottom: 0,
          left: -width + wWidth,
          right: 0
        },
        rubberband: true,
      }
    }
  )

  return (
    <animated.div ref={ref} className={styles.customScroll} {...bind()} style={{ y, x }}>
      {children}
    </animated.div>
  );
};

export default CustomScroll;
