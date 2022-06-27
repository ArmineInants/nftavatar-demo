import { useCallback } from 'react';
import { useSpring } from 'react-spring';

interface ICustomScroll {
  x: number;
  y: number;
}

export function useInertia(initialProps: ICustomScroll): [any, (config: any) => void] {
  const [props, set] = useSpring(() => initialProps)

  const setInertia = useCallback(
    ({ config = {}, ...to }) => {
      const { inertia, bounds, velocities, ...rest } = config
      if (inertia) {
        set({
          ...to,
          onChange: (values) => {
            Object.entries(values).forEach(([key, v]) => {
              const vel = props[key]?.velocity
              const bound =
                // @ts-ignore
                v >= bounds[key][1]
                  ? bounds[key][1]
                  // @ts-ignore
                  : v <= bounds[key][0]
                    ? bounds[key][0]
                    : undefined
              if (bound !== undefined) {
                props[key]?.stop();
                // @ts-ignore
                set({
                  [key]: bound,
                  config: { decay: false, velocity: vel }
                })
              }
            })
          },
          config: (k: string) => ({ decay: true, velocity: velocities[k] })
        })
      } else {
        set({ ...to, config: rest })
      }
    },
    [props, set]
  )

  return [props, setInertia]
}
