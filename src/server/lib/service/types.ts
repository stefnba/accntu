import { TFeatureSchemas } from '@/lib/schema/types';
import { QueryFn } from '@/server/lib/db/query/feature-queries/types';

/**
 * Standard function signature for all service functions.
 * All service functions must be async and return a Promise.
 * Uses contravariance hack (input: any) to allow specific service functions to be assignable
 * to the generic constraint Record<string, ServiceFn>.
 *
 * @template Input - The input parameter type
 * @template Output - The return type
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type ServiceFn<Input = any, Output = unknown> = {
    bivarianceHack(args: Input): Promise<Output>;
}['bivarianceHack'];

/**
 * Empty object type used as the initial state in service builders.
 */
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export type TEmptyServices = {};

/**
 * Represents the accumulated state of the service builder.
 */
export type ServiceBuilderState = {
    services: Record<string, ServiceFn>;
    queries: Record<string, QueryFn>;
    schemas: TFeatureSchemas;
};

/**
 * Initial state for the service builder.
 */
export type InitialServiceBuilderState = {
    services: TEmptyServices;
    queries: Record<string, never>;
    schemas: TFeatureSchemas;
};

/**
 * Helper to transform a service function type to a non-nullable return type.
 *
 * @template S - The service function type
 */
export type NonNullableService<S> =
    S extends ServiceFn<infer I, infer O> ? ServiceFn<I, NonNullable<O>> : S;
