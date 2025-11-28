import {
    bucketTableConfig,
    bucketToTransactionTableConfig,
} from '@/features/bucket/server/db/config';
import { createFeatureQueries, InferFeatureType } from '@/server/lib/db';

export const bucketQueries = createFeatureQueries('bucket', bucketTableConfig)
    .registerAllStandard({
        defaultFilters: {
            isActive: true,
        },
        getMany: {
            defaultOrdering: ['createdAt', 'title'],
            filters: (filters, f) => [f.ilike('title', filters?.search)],
        },
    })
    .build();

export const bucketToTransactionQueries = createFeatureQueries(
    'bucketToTransaction',
    bucketToTransactionTableConfig
)
    .registerAllStandard()
    .build();

// ==============================
// Types
// ==============================
export type TBucket = InferFeatureType<typeof bucketQueries>;
export type TBucketToTransaction = InferFeatureType<typeof bucketToTransactionQueries>;
