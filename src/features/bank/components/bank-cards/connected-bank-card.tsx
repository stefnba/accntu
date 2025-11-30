'use client';

import { HorizontalDotList } from '@/components/horizontal-dot-list';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ItemGroup } from '@/components/ui/item';
import { AccountItem } from '@/features/bank/components/bank-account/account-item';
import { BankLogo } from '@/features/bank/components/bank-logo';
import { IntegrationTypeBadge } from '@/features/bank/components/utils/integration-type';
import { TConnectedBank } from '@/features/bank/schemas/';
import { formatDate } from '@/lib/utils/date-formatter';
import { pluralize } from '@/lib/utils/text';
import { MoreVertical, Settings } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface ConnectedBankCardProps {
    bank: TConnectedBank;
}

export const ConnectedBankCard: React.FC<ConnectedBankCardProps> = ({ bank }) => {
    const router = useRouter();
    const { globalBank, connectedBankAccounts } = bank;

    const handleManageClick = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        router.push(`/banks/${bank.id}`);
    };

    const MAX_VISIBLE_ACCOUNTS = 3;
    const visibleAccounts = connectedBankAccounts.slice(0, MAX_VISIBLE_ACCOUNTS);
    const hiddenCount = connectedBankAccounts.length - MAX_VISIBLE_ACCOUNTS;

    return (
        <Card className="group border-border hover:border-primary/20 transition-all duration-200 hover:shadow-md h-full flex flex-col relative">
            <Link href={`/banks/${bank.id}`} className="absolute inset-0 z-0" aria-hidden="true">
                <span className="sr-only">View {globalBank?.name} details</span>
            </Link>
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-4">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                    <BankLogo
                        logoUrl={globalBank?.logo}
                        color={globalBank?.color}
                        size="md"
                        className="rounded-xl shadow-sm shrink-0"
                    />
                    <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold text-base text-foreground truncate pr-2">
                                {globalBank?.name || 'Unknown Bank'}
                            </h3>
                        </div>
                        <HorizontalDotList>
                            <div className="shrink-0">
                                <IntegrationTypeBadge
                                    integrationType={globalBank?.integrationTypes}
                                />
                            </div>
                            <span className="truncate">
                                Updated {formatDate(bank.updatedAt || bank.createdAt).smart()}
                            </span>
                        </HorizontalDotList>
                    </div>
                </div>

                {/* Dropdown menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-muted-foreground hover:text-foreground -mr-2 shrink-0 relative z-10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <MoreVertical className="h-4 w-4" />
                            <span className="sr-only">Open menu</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[160px]">
                        <DropdownMenuItem onClick={handleManageClick}>
                            <Settings className="mr-2 h-4 w-4" />
                            Manage
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                            Disconnect
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>

            {/* Connected accounts list */}
            <CardContent className="pb-6 flex-1 flex flex-col pt-0">
                <span className="text-sm text-muted-foreground mb-2">Connected accounts</span>
                {/* Connected bank accounts */}
                {connectedBankAccounts.length > 0 ? (
                    <ItemGroup className="grid gap-2">
                        {visibleAccounts.map((account) => {
                            return (
                                <AccountItem
                                    size="sm"
                                    key={account.id}
                                    className="relative z-10"
                                    account={{
                                        type: account.type,
                                        name: account.name,
                                        id: account.id,
                                        bankId: bank.id,
                                    }}
                                />
                            );
                        })}
                        {/* Show more accounts link */}
                        {hiddenCount > 0 && (
                            <Link
                                href={`/banks/${bank.id}`}
                                className="text-sm text-muted-foreground text-center py-1 hover:text-foreground transition-colors relative z-10"
                            >
                                + {hiddenCount} more {pluralize(hiddenCount, 'account')}
                            </Link>
                        )}
                    </ItemGroup>
                ) : (
                    <div className="text-sm text-muted-foreground py-4 text-center bg-secondary/20 rounded-lg border border-dashed">
                        No accounts
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
