import { createFeatureSchemas } from '@/lib/schema/factory';
import { InferSchemasByLayer } from '@/lib/schema/types';
import { tag } from '@/server/db/tables';
import { createFeatureTableConfig } from '@/server/lib/db/table/feature-config';
import z from 'zod';

export const tagTableConfig = createFeatureTableConfig(tag)
    .omitBaseSchema(['transactionCount'])
    // .removeUserId()
    // .removeIds()
    // .setIds(['id'])
    // .setUserId('userId')
    // .enableFiltering({
    //     name: z.string(),
    // })
    .enablePagination()
    // .enableOrdering(['createdAt'])
    .build();

export const tagSchemas = createFeatureSchemas(tagTableConfig)
    .registerAllStandard()
    .addSchema('test', ({ schemas, helpers }) => ({
        query: schemas.base,
        body: schemas.inputData.insert,
        endpoint: {
            json: schemas.table.insert,
            form: helpers.buildIdentifierSchema(),
        },
    }))
    // overwrite create schema
    .addSchema('create', () => ({
        query: z.object({ overwrite: z.boolean() }),
    }))
    .registerAllStandard()
    .build();

// ==============================
// Schemas
// ==============================

export const getManyService = tagSchemas.getMany.service;
export type TGetManyService = z.infer<typeof getManyService>;

export const createSchema = tagSchemas.create;

type A = InferSchemasByLayer<typeof tagSchemas, 'query'>;
export type B = keyof A;
