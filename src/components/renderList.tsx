import type { ReactNode } from "react";

// Render Props example: the parent decides how each item should look.
interface RenderListProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
}

export default function RenderList<T>({ items, renderItem }: RenderListProps<T>) {
  return <>{items.map((item, index) => <div key={index}>{renderItem(item)}</div>)}</>;
}