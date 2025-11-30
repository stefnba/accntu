import { Badge } from '@/components/ui/badge';
import { TGlobalBank } from '@/features/bank/schemas/';
import { cn } from '@/lib/utils';

interface IntegrationTypeBadgeProps {
    integrationType: TGlobalBank['integrationTypes'] | null | undefined;
}

const integrationConfig: Record<
    TGlobalBank['integrationTypes'],
    { label: string; className: string }
> = {
    api: {
        label: 'API',
        className: 'bg-green-50 text-green-700 border-green-300',
    },
    csv: {
        label: 'Upload',
        className: 'bg-blue-50 text-blue-700 border-blue-300',
    },
};

/**
 * Display a badge with the integration type (e.g. API, Upload, etc.).
 */
export const IntegrationTypeBadge: React.FC<IntegrationTypeBadgeProps> = ({ integrationType }) => {
    if (!integrationType) {
        return null;
    }

    const config = integrationConfig[integrationType];

    if (!config) {
        return null;
    }

    return (
        <Badge variant="outline" className={cn('text-xs px-1', config.className)}>
            {config.label}
        </Badge>
    );
};
