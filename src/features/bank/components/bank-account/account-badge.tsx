import { Badge } from '@/components/ui/badge';
import { getAccountTypeColor } from '@/features/bank/components/bank-account/account-icon';
import { TGlobalBankAccount } from '@/features/bank/schemas';
import { cn } from '@/lib/utils';

export interface AccountTypeBadgeProps extends React.ComponentProps<typeof Badge> {
    type?: TGlobalBankAccount['type'] | null;
}

/**
 * Display a badge with the account type (e.g. Checking, Savings, Credit Card, Investment, etc.).
 */
export function AccountTypeBadge({ type, className, children, ...props }: AccountTypeBadgeProps) {
    const colorClass = getAccountTypeColor(type);
    return (
        <Badge variant="outline" className={cn(colorClass, className)} {...props}>
            {children || (type || 'checking').replace('_', ' ')}
        </Badge>
    );
}
