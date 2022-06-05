import { animateScroll } from "./animateScroll";

export const scrollTo = (targetPosition: number, duration = 3000) => {
 // the position of the scroll bar before the user clicks the button
 const initialPosition = window.scrollY;

 animateScroll({
   targetPosition,
   initialPosition,
   duration
 });
};