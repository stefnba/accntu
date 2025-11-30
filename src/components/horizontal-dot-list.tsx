import { cn } from '@/lib/utils';
import { Children, Fragment } from 'react';

interface HorizontalDotListProps extends React.HTMLAttributes<HTMLDivElement> {
    separator?: React.ReactNode;
}

/**
 * A component that renders a list of items separated by a dot (or custom separator).
 * It automatically filters out null/false/undefined children.
 *
 * @example
 * <HorizontalDotList>
 *   <span>Item 1</span>
 *   <span>Item 2</span>
 *   {false && <span>Item 3</span>}
 * </HorizontalDotList>
 * // renders: "Item 1 • Item 2"
 */
export function HorizontalDotList({
    children,
    className,
    separator = '•',
    ...props
}: HorizontalDotListProps) {
    // toArray flattens children and we filter(Boolean) to remove null/false/undefined
    const items = Children.toArray(children).filter(Boolean);

    if (items.length === 0) return null;

    return (
        <div
            className={cn(
                'flex flex-wrap items-center gap-2 text-xs text-muted-foreground',
                className
            )}
            {...props}
        >
            {items.map((child, index) => (
                <Fragment key={index}>
                    {child}
                    {/* Render separator if it's not the last item */}
                    {index < items.length - 1 && (
                        <span className="select-none opacity-50" aria-hidden="true">
                            {separator}
                        </span>
                    )}
                </Fragment>
            ))}
        </div>
    );
}
