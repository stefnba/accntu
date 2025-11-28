import { transactionTableConfig } from '@/features/transaction/server/db/config';
import { createFeatureSchemas } from '@/lib/schema';
import { z } from 'zod';

export const transactionSchemas = createFeatureSchemas(transactionTableConfig)
    .registerAllStandard()
    /**
     * Get many transactions
     */
    .addSchema('getMany', ({ schemas, helpers }) => {
        const filtersSchema = z.object({
            accountIds: z.preprocess(
                (value) => (typeof value === 'string' ? [value] : value),
                z.array(z.string())
            ),
            labelIds: z.preprocess(
                (value) => (typeof value === 'string' ? [value] : value),
                z.array(z.string())
            ),
            tagIds: z.preprocess(
                (value) => (typeof value === 'string' ? [value] : value),
                z.array(z.string())
            ),
            type: z.preprocess(
                (value) => (typeof value === 'string' ? [value] : value),
                z.array(z.string())
            ),
            currencies: z.preprocess(
                (value) => (typeof value === 'string' ? [value] : value),
                z.array(z.string())
            ),
            search: z.string(),
            startDate: z.coerce.date(),
            endDate: z.coerce.date(),
        });

        const querySchema = filtersSchema
            .extend(helpers.buildPaginationSchema().shape)
            .partial()
            .optional();

        const withUserId = z
            .object({
                filters: filtersSchema.partial().optional(),
                pagination: helpers.buildPaginationSchema().partial().optional(),
            })
            .extend(schemas.userId.shape);

        return { service: withUserId, query: withUserId, endpoint: { query: querySchema } };
    })
    /**
     * Validate a transaction import
     */
    .addSchema('validateImport', ({ schemas }) => {
        const validateSchema = schemas.inputData.insert.omit({
            userAmount: true,
            userCurrency: true,
            connectedBankAccountId: true,
            importFileId: true,
            originalTitle: true,
        });
        return { service: validateSchema };
    })
    /**
     * Create many transactions from import
     */
    .addSchema('createManyFromImport', ({ schemas }) => {
        const s = schemas.inputData.insert.extend({
            isDuplicate: z.boolean(),
            existingTransactionId: z.string().optional().nullable(),
        });

        const input = z.object({
            userId: z.string(),
            data: z.object({
                transactions: z.array(s),
                importFileId: z.string(),
            }),
        });

        return {
            service: input,
            query: input,
            endpoint: { json: z.array(schemas.inputData.insert) },
        };
    })
    .addSchema('getFilterOptions', ({ schemas }) => {
        const input = schemas.userId;
        return { service: input, query: input };
    })
    .build();

// Schema for transaction duplicate check results from DuckDB queries
export const transactionParseDuplicateCheckSchema =
    transactionSchemas.validateImport.service.extend({
        isDuplicate: z.boolean(),
        existingTransactionId: z.string().optional().nullable(),
    });

export type TTransactionParseDuplicateCheck = z.infer<typeof transactionParseDuplicateCheckSchema>;
