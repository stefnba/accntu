import { InferSchemaByLayerAndOperation, TFeatureSchemas } from '@/lib/schema/types';
import { QueryFn, TEmptyQueries } from '@/server/lib/db/query/feature-queries/types';
import { AppErrors } from '@/server/lib/error';
import { serviceHandler } from '@/server/lib/service/handler';
import { Prettify, StripIndexSignature } from '@/types/utils';
import { StandardServiceBuilder } from './standard';
import { NonNullableService, ServiceFn, TEmptyServices } from './types';

/**
 * Builder for feature-based service operations.
 *
 * @template TTable - Drizzle table type
 * @template TConfig - Feature table config type
 * @template TTableConfig - Full table config instance type
 * @template TQueries - Exact queries record type
 * @template TServices - Accumulated services record type
 * @template TSchemas - Registered schemas type
 */
export class FeatureServiceBuilder<
    TQueries extends Record<string, QueryFn> = TEmptyQueries,
    TSchemas extends TFeatureSchemas = TFeatureSchemas,
    TServices extends Record<string, ServiceFn> = TEmptyServices,
> {
    /** Collection of registered service functions */
    services: TServices;

    /** Feature queries - stored with exact type TQueries */
    queries: TQueries;

    /** Registered schemas */
    schemas: TSchemas;

    /** Name for the feature service builder */
    name: string;

    constructor({
        services,
        queries,
        schemas,
        name,
    }: {
        services: TServices;

        queries: TQueries;
        schemas: TSchemas;
        name: string;
    }) {
        this.services = services;
        this.queries = queries;
        this.schemas = schemas;
        this.name = name;
    }

    /**
     * Register feature queries.
     *
     * @param queries - Built queries object (result of FeatureQueryBuilder.build())
     */
    registerQueries<const NewQueries extends Record<string, QueryFn>>(queries: NewQueries) {
        return new FeatureServiceBuilder<Prettify<TQueries & NewQueries>, TSchemas, TServices>({
            services: this.services,
            queries: { ...this.queries, ...queries },
            schemas: this.schemas,
            name: this.name,
        });
    }

    /**
     * Register feature schemas.
     *
     * @param schemas - Feature schemas object
     */
    registerSchema<const NewSchemas extends TFeatureSchemas>(schemas: NewSchemas) {
        return new FeatureServiceBuilder<TQueries, Prettify<TSchemas & NewSchemas>, TServices>({
            services: this.services,
            queries: this.queries,
            schemas: { ...this.schemas, ...schemas },
            name: this.name,
        });
    }

    /**
     * Add a custom service function to the feature service builder.
     *
     * By default, services added with this method are expected to return a non-nullable value.
     * If you want to allow the service to return null, set `onNull: 'return'` in the config object.
     *
     * This method lets you encapsulate reusable business logic, make use of registered queries, schemas, and other services, or introduce custom error handling for feature-specific needs.
     *
     * If a schema is registered for the service, the input will be strongly typed via the schema and output will be inferred from the schema.
     * Note: The keys of the schema must match the key of the service.
     *
     * @param key - Unique service identifier (must not collide with existing service keys)
     * @param config - Function that receives a context object ({ queries, schemas, services, error }) and returns an object with:
     *   - fn: The service function (async or sync) implementing your business logic
     *   - operation: (optional) Operation name for logging/error context
     *   - onNull: (optional) If set to 'throw', the service will throw if fn returns null (default); set to 'return' to allow nullable return
     *
     * @example
     * ```typescript
     * .addService('inviteUser', ({ queries, schemas, error, services }) => ({
     *   operation: 'invite user to project',
     *   fn: async (input: { email: string, projectId: string }) => {
     *     // validate with schemas if needed
     *     if (!input.email.includes('@')) {
     *       throw error.validation('INVALID_EMAIL');
     *     }
     *
     *     // access other registered services
     *     const user = await services.getUserByEmail({ email: input.email });
     *
     *     // Use registered queries for data ops
     *     const user = await queries.findOrCreateUser({ email: input.email });
     *     await queries.addProjectMember({ projectId: input.projectId, userId: user.id });
     *     return user;
     *   }
     * }))
     * ```
     */
    addService<
        const K extends Exclude<string, keyof TServices> | (string & {}),
        Input = InferSchemaByLayerAndOperation<TSchemas, 'service', K>,
        Output = unknown,
    >(
        key: K,
        config: (args: {
            /** Queries */
            queries: TQueries;
            /** Schemas */
            schemas: TSchemas;
            /** Services */
            services: TServices;
            /** Direct access to AppErrors factory */
            error: typeof AppErrors;
        }) => {
            fn: ServiceFn<Input, Output>;
            operation?: string;
            onNull?: 'throw';
        }
    ): FeatureServiceBuilder<
        TQueries,
        TSchemas,
        Prettify<Omit<TServices, K> & Record<K, NonNullableService<ServiceFn<Input, Output>>>>
    >;

    /**
     * Add a custom service function (Nullable return).
     *
     * @param key - Unique service identifier
     * @param config - Service configuration object or function receiving context
     */
    addService<
        const K extends Exclude<string, keyof TServices> | (string & {}),
        Input = InferSchemaByLayerAndOperation<TSchemas, 'service', K>,
        Output = unknown,
    >(
        key: K,
        config: (args: {
            queries: TQueries;
            schemas: TSchemas;
            services: TServices;
            error: typeof AppErrors;
        }) => {
            fn: ServiceFn<Input, Output>;
            operation?: string;
            onNull: 'return';
        }
    ): FeatureServiceBuilder<
        TQueries,
        TSchemas,
        Prettify<Omit<TServices, K> & Record<K, ServiceFn<Input, Output>>>
    >;

    /**
     * Implementation
     */
    addService<
        const K extends Exclude<string, keyof TServices> | (string & {}),
        Input = InferSchemaByLayerAndOperation<TSchemas, 'service', K>,
        Output = unknown,
    >(
        key: K,
        config: (args: {
            queries: TQueries;
            schemas: TSchemas;
            services: TServices;
            error: typeof AppErrors;
        }) => {
            fn: ServiceFn<Input, Output>;
            operation?: string;
            onNull?: 'throw' | 'return';
        }
    ): FeatureServiceBuilder<
        TQueries,
        TSchemas,
        Prettify<
            Omit<TServices, K> &
                Record<K, ServiceFn<Input, Output> | NonNullableService<ServiceFn<Input, Output>>>
        >
    > {
        const {
            fn,
            operation,
            onNull = 'throw',
        } = config({
            queries: this.queries,
            schemas: this.schemas,
            services: this.services,
            error: AppErrors,
        });

        const wrappedService =
            onNull === 'throw'
                ? serviceHandler<Input, Output, ServiceFn<Input, Output>>({
                      serviceFn: fn,
                      throwOnNull: true,
                      operation: operation || `${String(key)} operation`,
                      resource: this.name,
                  })
                : serviceHandler<Input, Output, ServiceFn<Input, Output>>({
                      serviceFn: fn,
                      throwOnNull: false,
                      operation: operation || `${String(key)} operation`,
                      resource: this.name,
                  });

        // Return a new builder with the wrapped service added
        return new FeatureServiceBuilder({
            services: { ...this.services, [key]: wrappedService },
            queries: this.queries,
            schemas: this.schemas,
            name: this.name,
        });
    }

    /**
     * Add standard services to the builder.
     *
     * @param standard - Standard service builder function
     */
    withStandard<TBuilder extends StandardServiceBuilder<TQueries>>(
        standard: (b: ReturnType<typeof StandardServiceBuilder.create<TQueries>>) => TBuilder
    ) {
        const builder = StandardServiceBuilder.create<TQueries>(this.queries);

        const standardBuilder = standard(builder);
        const standardServices = standardBuilder.done();

        return new FeatureServiceBuilder<
            TQueries,
            TSchemas,
            Prettify<Omit<TServices, keyof TBuilder['services']> & TBuilder['services']>
        >({
            services: { ...this.services, ...standardServices },

            queries: this.queries,
            schemas: this.schemas,
            name: this.name,
        });
    }

    /**
     * Register all standard services to the builder.
     */
    registerAllStandard() {
        const builder = StandardServiceBuilder.create<TQueries>(this.queries);

        const standardServices = builder.all().done();

        return new FeatureServiceBuilder<
            TQueries,
            TSchemas,
            Prettify<Omit<TServices, keyof typeof standardServices> & typeof standardServices>
        >({
            services: { ...this.services, ...standardServices },
            queries: this.queries,
            schemas: this.schemas,
            name: this.name,
        });
    }

    /**
     * Finalizes the builder and returns the services object.
     */
    build(): StripIndexSignature<TServices> {
        return this.services;
    }
}
