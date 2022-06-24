const getCenterCoordinates = () => {
  const centerX = 1920 / 2;
  const centerXScreen = window.innerWidth / 2;
  const centerY = 1000 / 2;
  const centerYScreen = window.innerHeight / 2;

  return {
    x: centerX - centerXScreen,
    y: centerY - centerYScreen,
  };
};

export default getCenterCoordinates;
