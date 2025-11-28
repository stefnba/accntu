import { apiCredentialsSchema, transformConfigSchema } from '@/features/bank/schemas/common';
import {
    connectedBank,
    connectedBankAccount,
    globalBank,
    globalBankAccount,
} from '@/server/db/tables';
import { createFeatureTableConfig } from '@/server/lib/db/table/feature-config';
import z from 'zod';

export const globalBankTableConfig = createFeatureTableConfig(globalBank)
    .transform((base) =>
        base.extend({
            isActive: z.boolean(),
        })
    )
    .restrictUpsertFields([
        'isActive',
        'bic',
        'color',
        'country',
        'currency',
        'integrationTypes',
        'logo',
        'name',
        'providerSource',
        'providerId',
    ])
    .enablePagination()
    .enableFiltering({
        search: z.string(),
        country: z.string().length(2),
    })
    .build();

export const globalBankAccountTableConfig = createFeatureTableConfig(globalBankAccount)
    .transform((base) =>
        base.extend({
            transformConfig: transformConfigSchema,
            isActive: z.boolean(),
        })
    )
    .enablePagination()
    .enableFiltering({
        globalBankId: z.string(),
        type: z.enum(['checking', 'savings', 'credit_card', 'investment']),
    })
    .restrictUpsertFields([
        'isActive',
        'globalBankId',
        'type',
        'name',
        'description',
        'transformQuery',
        'transformConfig',
        'sampleTransformData',
    ])
    .build();

export const connectedBankTableConfig = createFeatureTableConfig(connectedBank)
    .transform((base) =>
        base.extend({
            apiCredentials: apiCredentialsSchema,
        })
    )
    .enablePagination()
    .enableFiltering({
        globalBankId: z.string(),
        type: z.enum(['checking', 'savings', 'credit_card', 'investment']),
    })
    .build();

export const connectedBankAccountTableConfig = createFeatureTableConfig(connectedBankAccount)
    .enableFiltering({
        connectedBankId: z.string(),
        type: z.enum(['checking', 'savings', 'credit_card', 'investment']),
    })
    .enablePagination()
    .build();
