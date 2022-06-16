import React from 'react';
import cn from 'classnames';

import { ConstrainedBox } from 'components/layout/constraints/ConstrainedBox';

import { Button } from '../buttons/Button/Button';
import Image from '../Image';

import styles from './Plug.module.scss';

interface PlugProps {
  title: string;
  onClick: () => void;
  desktopImage: any;
  desktopImage2x: any;
  tabletImage?: any;
  tabletImage2x?: any;
  mobileImage?: any;
  mobileImage2x?: any;
  illustrationClass?: string;
}

const Plug: React.FC<PlugProps> = ({
  title,
  onClick,
  desktopImage,
  desktopImage2x,
  tabletImage,
  tabletImage2x,
  mobileImage,
  mobileImage2x,
  illustrationClass,
}) => (
  <ConstrainedBox boxClass={styles.plug}>
    <h1 className={styles.title}>
      {title}
    </h1>
    <Button
      classNames={[styles.button]}
      onClick={onClick}
      buttonType="default"
    >
      back to main page
    </Button>
    <div className={cn(styles.illustrationWrapper, illustrationClass)}>
      <Image
        alt=""
        classNamePicture={styles.illustrationPicture}
        className={styles.illustration}
        desktop={desktopImage}
        desktop2x={desktopImage2x}
        tablet={tabletImage}
        tablet2x={tabletImage2x}
        mobile={mobileImage}
        mobile2x={mobileImage2x}
      />
    </div>
  </ConstrainedBox>
);

export default Plug;
