import { useVirtualizer, Virtualizer } from '@tanstack/react-virtual';
import { ElementType, memo, ReactNode, useRef } from 'react';

type Props = {
  dataSource: any[];
  as?: ElementType | string;
  className?: string;
  renderItem: (
    virtualItem: any,
    virtualizer: Virtualizer<any, any>,
  ) => ReactNode;
};

const VirtualizedList = ({ dataSource, as, className, renderItem }: Props) => {
  const listElRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: dataSource?.length || 0,
    getScrollElement: () => listElRef.current,
    estimateSize: () => 63,
  });

  const items = virtualizer.getVirtualItems();
  const ElementTag = as || 'div';

  return (
    <ElementTag ref={listElRef} className={className}>
      <div
        className="w-full relative"
        style={{
          height: virtualizer.getTotalSize(),
        }}
      >
        <div
          className="grid grid-cols-1 divide-y absolute top-0 left-0 w-full"
          style={{
            transform: `translateY(${items[0]?.start ?? 0}px)`,
          }}
        >
          {items.map((item) => renderItem(item, virtualizer))}
        </div>
      </div>
    </ElementTag>
  );
};

export default memo(VirtualizedList);
