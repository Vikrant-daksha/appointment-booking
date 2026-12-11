import { useEffect, useState } from "react";
import Masonry, { type MasonryItem } from "./Masonry";

export interface CustomerReviewsMasonryProps {
  items: MasonryItem[];
  gap?: number;
  radius?: number;
}

const MD_MEDIA_QUERY = "(min-width: 768px)";

export default function CustomerReviewsMasonry({
  items,
  gap = 14,
  radius = 14,
}: CustomerReviewsMasonryProps) {
  // Start at 170 to match SSR markup cleanly, then sync to >= md (200) on mount/resize.
  const [columnWidth, setColumnWidth] = useState(170);

  useEffect(() => {
    const mql = window.matchMedia(MD_MEDIA_QUERY);
    const updateWidth = () => {
      setColumnWidth(mql.matches ? 200 : 170);
    };

    updateWidth();
    mql.addEventListener("change", updateWidth);
    return () => mql.removeEventListener("change", updateWidth);
  }, []);

  return (
    <Masonry
      items={items}
      columnWidth={columnWidth}
      gap={gap}
      radius={radius}
    />
  );
}

