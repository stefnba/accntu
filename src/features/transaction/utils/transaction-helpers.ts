import { IconArrowsUpDown, IconTrendingDown, IconTrendingUp } from '@tabler/icons-react';

export const getTypeIcon = (type: string) => {
    switch (type) {
        case 'credit':
            return IconTrendingUp;
        case 'debit':
            return IconTrendingDown;
        default:
            return IconArrowsUpDown;
    }
};

export const getTypeColor = (type: string) => {
    switch (type) {
        case 'credit':
            return 'text-green-600';
        case 'debit':
            return 'text-red-600';
        default:
            return 'text-foreground';
    }
};

export const getAmountWithSign = (amount: number, type: string) => {
    return type === 'debit' ? -Math.abs(amount) : Math.abs(amount);
};

export const getTypeBadgeVariant = (type: string) => {
    switch (type) {
        case 'credit':
            return 'default' as const;
        case 'debit':
            return 'destructive' as const;
        default:
            return 'secondary' as const;
    }
};
