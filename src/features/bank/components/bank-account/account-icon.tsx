import { TGlobalBankAccount } from '@/features/bank/schemas';
import { cn } from '@/lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { Building2, CreditCard, TrendingUp, Wallet, type LucideIcon } from 'lucide-react';

const ACCOUNT_ICONS: Record<string, LucideIcon> = {
    checking: Wallet,
    savings: Building2,
    credit_card: CreditCard,
    investment: TrendingUp,
    default: Wallet,
};

const ACCOUNT_COLORS = {
    checking: 'bg-blue-50 text-blue-700 border-blue-200',
    savings: 'bg-green-50 text-green-700 border-green-200',
    credit_card: 'bg-purple-50 text-purple-700 border-purple-200',
    investment: 'bg-orange-50 text-orange-700 border-orange-200',
    default: 'bg-gray-50 text-gray-700 border-gray-200',
};

export const accountTypeVariants = cva(
    'flex items-center justify-center rounded-md border shrink-0',
    {
        variants: {
            type: ACCOUNT_COLORS,
            size: {
                default: 'size-10',
                sm: 'size-8',
                lg: 'size-12',
                icon: 'size-auto p-0 border-none bg-transparent',
            },
        },
        defaultVariants: {
            type: 'default',
            size: 'default',
        },
    }
);

type AccountTypeVariants = VariantProps<typeof accountTypeVariants>;

export interface AccountTypeIconProps
    extends Omit<React.HTMLAttributes<HTMLDivElement>, 'color'>,
        Omit<AccountTypeVariants, 'type'> {
    type?: TGlobalBankAccount['type'] | null;
    iconClassName?: string;
}

/**
 * Display an icon with the account type (e.g. Checking, Savings, Credit Card, Investment, etc.) and color.
 */
export function AccountTypeIcon({
    type,
    size,
    className,
    iconClassName,
    ...props
}: AccountTypeIconProps) {
    const normalizedType = type && type in ACCOUNT_ICONS ? type : 'default';
    const Icon = ACCOUNT_ICONS[normalizedType];
    const variantType = normalizedType;

    return (
        <div className={cn(accountTypeVariants({ type: variantType, size }), className)} {...props}>
            <Icon className={cn('size-1/2', iconClassName)} />
        </div>
    );
}

/**
 * Helper to get the icon component directly if needed
 */
export function getAccountTypeIcon(type: TGlobalBankAccount['type'] | null | undefined) {
    const normalizedType = type && type in ACCOUNT_ICONS ? type : 'default';
    return ACCOUNT_ICONS[normalizedType];
}

/**
 * Helper to get the color class for the account type
 */
export function getAccountTypeColor(type: TGlobalBankAccount['type'] | null | undefined) {
    const normalizedType = type && type in ACCOUNT_COLORS ? type : 'default';
    return ACCOUNT_COLORS[normalizedType];
}
