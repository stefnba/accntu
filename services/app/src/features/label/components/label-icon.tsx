import { Label } from '@/components/icons';
import { cn } from '@/lib/utils';

interface Props {
    color?: string | null;
    style?: React.CSSProperties;
    className?: string;
}

export const LabelIcon: React.FC<Props> = ({ color, style, className }) => {
    return (
        <Label
            className={cn(' size-11 p-[5px] text-white rounded-lg', className)}
            style={{
                backgroundColor: color || 'primary',
                ...style
            }}
        />
    );
};
