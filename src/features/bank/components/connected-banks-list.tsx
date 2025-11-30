'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useConnectedBankEndpoints } from '@/features/bank/api';
import { Building2 } from 'lucide-react';
import { ConnectedBankCard } from './bank-cards';

export const ConnectedBanksList = () => {
    const { data: banks, isLoading, error } = useConnectedBankEndpoints.getAll({});

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Array.from({ length: 3 }).map((_, i) => (
                    <Card key={i} className="animate-pulse border-border h-full">
                        <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 bg-muted rounded-xl" />
                                    <div className="space-y-2">
                                        <div className="h-5 bg-muted rounded w-40" />
                                        <div className="h-4 bg-muted rounded w-24" />
                                    </div>
                                </div>
                                <div className="h-8 w-8 bg-muted rounded" />
                            </div>
                            <div className="space-y-3">
                                <div className="h-3 bg-muted rounded w-32 mb-4" />
                                <div className="space-y-2">
                                    <div className="h-16 bg-muted rounded-lg w-full" />
                                    <div className="h-16 bg-muted rounded-lg w-full" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        );
    }

    if (error) {
        return (
            <Card className="p-6">
                <div className="text-center">
                    <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Unable to load banks
                    </h3>
                    <p className="text-gray-500 mb-4">
                        There was an error loading your connected banks. Please try again later.
                    </p>
                    <Button onClick={() => window.location.reload()}>Retry</Button>
                </div>
            </Card>
        );
    }

    const bankList = banks || [];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr">
            {bankList.map((bank) => (
                <div key={bank.id} className="h-full">
                    <ConnectedBankCard bank={bank} />
                </div>
            ))}
        </div>
    );
};
