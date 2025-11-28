import { FlattenedTreeItemBase } from '@/components/sortable-tree';
import { TLabel } from '@/features/label/schemas';

/**
 * Label-specific flattened item extending the base FlattenedTreeItemBase
 * This matches the server response from the /flattened endpoint
 */
export type LabelFlattenedItem = FlattenedTreeItemBase &
    TLabel & {
        hasChildren: boolean;
        globalIndex: number;
        depth: number; // Already in FlattenedTreeItemBase but being explicit matches server row
    };
