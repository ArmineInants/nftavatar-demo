// Element to move, time in ms to animate
export const scrollTo = (element: any, duration: number) => {
    let e = document.documentElement;
    if (e.scrollTop === 0) {
      const t = e.scrollTop;
      ++e.scrollTop;
      e = t + 1 === e.scrollTop-- ? e : document.body;
    }
    scrollToC(e, e.scrollTop, element, duration);
  }
  
  // Element to move, element or px from, element or px to, time in ms to animate
  const scrollToC = (element: any, from: any, to: any, duration: number) => {
    if (duration <= 0) return;
    if (typeof from === "object") from = from.offsetTop;
    if (typeof to === "object") to = to.offsetTop;
  
    scrollToX(element, from, to, 0, 1 / duration, 20, easeOutCuaic);
  }
  
  const scrollToX = (element: any, xFrom: number, xTo: number, t01: number, speed: number, step: number, motion: any) => {
    if (t01 < 0 || t01 > 1 || speed <= 0) {
      element.scrollTop = xTo;
      return;
    }
    element.scrollTop = xFrom - (xFrom - xTo) * motion(t01);
    t01 += speed * step;
    let handle: any = window.setTimeout(function() {
        scrollToX(element, xFrom, xTo, t01, speed, step, motion);
      }, step);
    const onScroll = () => {
		if (handle) {
			clearTimeout(handle);
		}
		handle = null;
	};
    window.addEventListener('wheel', onScroll);
    window.addEventListener('touchmove', onScroll);
    return () => {
		window.removeEventListener('wheel', onScroll);
        window.removeEventListener('touchmove', onScroll);
	};
  }
  
  const easeOutCuaic = (t: number) => {
    t--;
    return t * t * t + 1;
  }