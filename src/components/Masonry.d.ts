import type { CSSProperties, FC, MouseEvent } from 'react';

export interface MasonryItem {
  id: string | number;
  img: string;
  width?: number;
  height?: number;
  span?: number;
  alt?: string;
  title?: string;
  description?: string;
  url?: string;
}

export interface MasonryProps {
  items?: MasonryItem[];
  columns?: number | 'auto';
  columnWidth?: number;
  gap?: number;
  radius?: number;
  animateFrom?: 'bottom' | 'top' | 'left' | 'right' | 'center' | 'random' | 'none';
  stagger?: number;
  duration?: number;
  bounce?: number;
  blurToFocus?: boolean;
  revealOnScroll?: boolean;
  hoverEffect?: 'zoom' | 'lift' | 'tilt' | 'none';
  focusOnHover?: boolean;
  captions?: 'hover' | 'always' | 'none';
  parallax?: number;
  lightbox?: boolean;
  draggable?: boolean;
  onItemClick?: (item: MasonryItem, index: number, event: MouseEvent<HTMLElement>) => void;
  onReorder?: (items: MasonryItem[]) => void;
  className?: string;
  style?: CSSProperties;
}

declare const Masonry: FC<MasonryProps>;

export default Masonry;

