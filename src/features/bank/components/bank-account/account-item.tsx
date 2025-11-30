'use client';

import {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemMedia,
    ItemTitle,
} from '@/components/ui/item';
import { TGlobalBankAccount } from '@/features/bank/schemas';
import Link from 'next/link';
import React from 'react';
import { AccountTypeIcon } from './account-icon';

interface AccountItemProps {
    account: {
        type: TGlobalBankAccount['type'] | null;
        name: string;
        id: string;
        bankId: string;
    };
    action?: React.ReactNode;
    size?: 'default' | 'sm';
    className?: string;
}

export const AccountItem: React.FC<AccountItemProps> = ({
    account,
    action,
    size = 'default',
    className,
}) => {
    return (
        <Item size={size} variant="outline" asChild key={account.id} className={className}>
            <Link href={`/banks/${account.bankId}/accounts/${account.id}`}>
                <ItemMedia variant="icon">
                    <AccountTypeIcon type={account.type} />
                </ItemMedia>
                <ItemContent className="gap-0">
                    <ItemTitle>{account.name}</ItemTitle>
                    <ItemDescription>
                        <span className="capitalize truncate shrink-0">
                            {(account.type || 'checking').replace('_', ' ')}
                        </span>
                    </ItemDescription>
                </ItemContent>
                {action && <ItemActions>{action}</ItemActions>}
            </Link>
        </Item>
    );
};
