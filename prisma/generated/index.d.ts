
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model GigPackage
 * 
 */
export type GigPackage = $Result.DefaultSelection<Prisma.$GigPackagePayload>
/**
 * Model BookingSettings
 * 
 */
export type BookingSettings = $Result.DefaultSelection<Prisma.$BookingSettingsPayload>
/**
 * Model WeeklyAvailability
 * 
 */
export type WeeklyAvailability = $Result.DefaultSelection<Prisma.$WeeklyAvailabilityPayload>
/**
 * Model DateOverride
 * 
 */
export type DateOverride = $Result.DefaultSelection<Prisma.$DateOverridePayload>
/**
 * Model Booking
 * 
 */
export type Booking = $Result.DefaultSelection<Prisma.$BookingPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const BookingStatus: {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  DECLINED: 'DECLINED',
  CANCELLED: 'CANCELLED'
};

export type BookingStatus = (typeof BookingStatus)[keyof typeof BookingStatus]

}

export type BookingStatus = $Enums.BookingStatus

export const BookingStatus: typeof $Enums.BookingStatus

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more GigPackages
 * const gigPackages = await prisma.gigPackage.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more GigPackages
   * const gigPackages = await prisma.gigPackage.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.gigPackage`: Exposes CRUD operations for the **GigPackage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GigPackages
    * const gigPackages = await prisma.gigPackage.findMany()
    * ```
    */
  get gigPackage(): Prisma.GigPackageDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.bookingSettings`: Exposes CRUD operations for the **BookingSettings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more BookingSettings
    * const bookingSettings = await prisma.bookingSettings.findMany()
    * ```
    */
  get bookingSettings(): Prisma.BookingSettingsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.weeklyAvailability`: Exposes CRUD operations for the **WeeklyAvailability** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WeeklyAvailabilities
    * const weeklyAvailabilities = await prisma.weeklyAvailability.findMany()
    * ```
    */
  get weeklyAvailability(): Prisma.WeeklyAvailabilityDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.dateOverride`: Exposes CRUD operations for the **DateOverride** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DateOverrides
    * const dateOverrides = await prisma.dateOverride.findMany()
    * ```
    */
  get dateOverride(): Prisma.DateOverrideDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.booking`: Exposes CRUD operations for the **Booking** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Bookings
    * const bookings = await prisma.booking.findMany()
    * ```
    */
  get booking(): Prisma.BookingDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.6.0
   * Query Engine version: f676762280b54cd07c770017ed3711ddde35f37a
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    GigPackage: 'GigPackage',
    BookingSettings: 'BookingSettings',
    WeeklyAvailability: 'WeeklyAvailability',
    DateOverride: 'DateOverride',
    Booking: 'Booking'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "gigPackage" | "bookingSettings" | "weeklyAvailability" | "dateOverride" | "booking"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      GigPackage: {
        payload: Prisma.$GigPackagePayload<ExtArgs>
        fields: Prisma.GigPackageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GigPackageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GigPackageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload>
          }
          findFirst: {
            args: Prisma.GigPackageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GigPackageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload>
          }
          findMany: {
            args: Prisma.GigPackageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload>[]
          }
          create: {
            args: Prisma.GigPackageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload>
          }
          createMany: {
            args: Prisma.GigPackageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GigPackageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload>[]
          }
          delete: {
            args: Prisma.GigPackageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload>
          }
          update: {
            args: Prisma.GigPackageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload>
          }
          deleteMany: {
            args: Prisma.GigPackageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GigPackageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GigPackageUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload>[]
          }
          upsert: {
            args: Prisma.GigPackageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GigPackagePayload>
          }
          aggregate: {
            args: Prisma.GigPackageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGigPackage>
          }
          groupBy: {
            args: Prisma.GigPackageGroupByArgs<ExtArgs>
            result: $Utils.Optional<GigPackageGroupByOutputType>[]
          }
          count: {
            args: Prisma.GigPackageCountArgs<ExtArgs>
            result: $Utils.Optional<GigPackageCountAggregateOutputType> | number
          }
        }
      }
      BookingSettings: {
        payload: Prisma.$BookingSettingsPayload<ExtArgs>
        fields: Prisma.BookingSettingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BookingSettingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BookingSettingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload>
          }
          findFirst: {
            args: Prisma.BookingSettingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BookingSettingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload>
          }
          findMany: {
            args: Prisma.BookingSettingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload>[]
          }
          create: {
            args: Prisma.BookingSettingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload>
          }
          createMany: {
            args: Prisma.BookingSettingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BookingSettingsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload>[]
          }
          delete: {
            args: Prisma.BookingSettingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload>
          }
          update: {
            args: Prisma.BookingSettingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload>
          }
          deleteMany: {
            args: Prisma.BookingSettingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BookingSettingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BookingSettingsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload>[]
          }
          upsert: {
            args: Prisma.BookingSettingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingSettingsPayload>
          }
          aggregate: {
            args: Prisma.BookingSettingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBookingSettings>
          }
          groupBy: {
            args: Prisma.BookingSettingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<BookingSettingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.BookingSettingsCountArgs<ExtArgs>
            result: $Utils.Optional<BookingSettingsCountAggregateOutputType> | number
          }
        }
      }
      WeeklyAvailability: {
        payload: Prisma.$WeeklyAvailabilityPayload<ExtArgs>
        fields: Prisma.WeeklyAvailabilityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WeeklyAvailabilityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WeeklyAvailabilityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload>
          }
          findFirst: {
            args: Prisma.WeeklyAvailabilityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WeeklyAvailabilityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload>
          }
          findMany: {
            args: Prisma.WeeklyAvailabilityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload>[]
          }
          create: {
            args: Prisma.WeeklyAvailabilityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload>
          }
          createMany: {
            args: Prisma.WeeklyAvailabilityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WeeklyAvailabilityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload>[]
          }
          delete: {
            args: Prisma.WeeklyAvailabilityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload>
          }
          update: {
            args: Prisma.WeeklyAvailabilityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload>
          }
          deleteMany: {
            args: Prisma.WeeklyAvailabilityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WeeklyAvailabilityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WeeklyAvailabilityUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload>[]
          }
          upsert: {
            args: Prisma.WeeklyAvailabilityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WeeklyAvailabilityPayload>
          }
          aggregate: {
            args: Prisma.WeeklyAvailabilityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWeeklyAvailability>
          }
          groupBy: {
            args: Prisma.WeeklyAvailabilityGroupByArgs<ExtArgs>
            result: $Utils.Optional<WeeklyAvailabilityGroupByOutputType>[]
          }
          count: {
            args: Prisma.WeeklyAvailabilityCountArgs<ExtArgs>
            result: $Utils.Optional<WeeklyAvailabilityCountAggregateOutputType> | number
          }
        }
      }
      DateOverride: {
        payload: Prisma.$DateOverridePayload<ExtArgs>
        fields: Prisma.DateOverrideFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DateOverrideFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DateOverrideFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload>
          }
          findFirst: {
            args: Prisma.DateOverrideFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DateOverrideFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload>
          }
          findMany: {
            args: Prisma.DateOverrideFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload>[]
          }
          create: {
            args: Prisma.DateOverrideCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload>
          }
          createMany: {
            args: Prisma.DateOverrideCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DateOverrideCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload>[]
          }
          delete: {
            args: Prisma.DateOverrideDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload>
          }
          update: {
            args: Prisma.DateOverrideUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload>
          }
          deleteMany: {
            args: Prisma.DateOverrideDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DateOverrideUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DateOverrideUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload>[]
          }
          upsert: {
            args: Prisma.DateOverrideUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DateOverridePayload>
          }
          aggregate: {
            args: Prisma.DateOverrideAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDateOverride>
          }
          groupBy: {
            args: Prisma.DateOverrideGroupByArgs<ExtArgs>
            result: $Utils.Optional<DateOverrideGroupByOutputType>[]
          }
          count: {
            args: Prisma.DateOverrideCountArgs<ExtArgs>
            result: $Utils.Optional<DateOverrideCountAggregateOutputType> | number
          }
        }
      }
      Booking: {
        payload: Prisma.$BookingPayload<ExtArgs>
        fields: Prisma.BookingFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BookingFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BookingFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload>
          }
          findFirst: {
            args: Prisma.BookingFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BookingFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload>
          }
          findMany: {
            args: Prisma.BookingFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload>[]
          }
          create: {
            args: Prisma.BookingCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload>
          }
          createMany: {
            args: Prisma.BookingCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.BookingCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload>[]
          }
          delete: {
            args: Prisma.BookingDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload>
          }
          update: {
            args: Prisma.BookingUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload>
          }
          deleteMany: {
            args: Prisma.BookingDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BookingUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.BookingUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload>[]
          }
          upsert: {
            args: Prisma.BookingUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BookingPayload>
          }
          aggregate: {
            args: Prisma.BookingAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBooking>
          }
          groupBy: {
            args: Prisma.BookingGroupByArgs<ExtArgs>
            result: $Utils.Optional<BookingGroupByOutputType>[]
          }
          count: {
            args: Prisma.BookingCountArgs<ExtArgs>
            result: $Utils.Optional<BookingCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    gigPackage?: GigPackageOmit
    bookingSettings?: BookingSettingsOmit
    weeklyAvailability?: WeeklyAvailabilityOmit
    dateOverride?: DateOverrideOmit
    booking?: BookingOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type GigPackageCountOutputType
   */

  export type GigPackageCountOutputType = {
    bookings: number
  }

  export type GigPackageCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bookings?: boolean | GigPackageCountOutputTypeCountBookingsArgs
  }

  // Custom InputTypes
  /**
   * GigPackageCountOutputType without action
   */
  export type GigPackageCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackageCountOutputType
     */
    select?: GigPackageCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GigPackageCountOutputType without action
   */
  export type GigPackageCountOutputTypeCountBookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingWhereInput
  }


  /**
   * Models
   */

  /**
   * Model GigPackage
   */

  export type AggregateGigPackage = {
    _count: GigPackageCountAggregateOutputType | null
    _avg: GigPackageAvgAggregateOutputType | null
    _sum: GigPackageSumAggregateOutputType | null
    _min: GigPackageMinAggregateOutputType | null
    _max: GigPackageMaxAggregateOutputType | null
  }

  export type GigPackageAvgAggregateOutputType = {
    durationMinutes: number | null
    sortOrder: number | null
  }

  export type GigPackageSumAggregateOutputType = {
    durationMinutes: number | null
    sortOrder: number | null
  }

  export type GigPackageMinAggregateOutputType = {
    id: string | null
    slug: string | null
    code: string | null
    name: string | null
    description: string | null
    priceLabel: string | null
    durationMinutes: number | null
    active: boolean | null
    sortOrder: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type GigPackageMaxAggregateOutputType = {
    id: string | null
    slug: string | null
    code: string | null
    name: string | null
    description: string | null
    priceLabel: string | null
    durationMinutes: number | null
    active: boolean | null
    sortOrder: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type GigPackageCountAggregateOutputType = {
    id: number
    slug: number
    code: number
    name: number
    description: number
    priceLabel: number
    durationMinutes: number
    features: number
    active: number
    sortOrder: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type GigPackageAvgAggregateInputType = {
    durationMinutes?: true
    sortOrder?: true
  }

  export type GigPackageSumAggregateInputType = {
    durationMinutes?: true
    sortOrder?: true
  }

  export type GigPackageMinAggregateInputType = {
    id?: true
    slug?: true
    code?: true
    name?: true
    description?: true
    priceLabel?: true
    durationMinutes?: true
    active?: true
    sortOrder?: true
    createdAt?: true
    updatedAt?: true
  }

  export type GigPackageMaxAggregateInputType = {
    id?: true
    slug?: true
    code?: true
    name?: true
    description?: true
    priceLabel?: true
    durationMinutes?: true
    active?: true
    sortOrder?: true
    createdAt?: true
    updatedAt?: true
  }

  export type GigPackageCountAggregateInputType = {
    id?: true
    slug?: true
    code?: true
    name?: true
    description?: true
    priceLabel?: true
    durationMinutes?: true
    features?: true
    active?: true
    sortOrder?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type GigPackageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GigPackage to aggregate.
     */
    where?: GigPackageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GigPackages to fetch.
     */
    orderBy?: GigPackageOrderByWithRelationInput | GigPackageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GigPackageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GigPackages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GigPackages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GigPackages
    **/
    _count?: true | GigPackageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GigPackageAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GigPackageSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GigPackageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GigPackageMaxAggregateInputType
  }

  export type GetGigPackageAggregateType<T extends GigPackageAggregateArgs> = {
        [P in keyof T & keyof AggregateGigPackage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGigPackage[P]>
      : GetScalarType<T[P], AggregateGigPackage[P]>
  }




  export type GigPackageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GigPackageWhereInput
    orderBy?: GigPackageOrderByWithAggregationInput | GigPackageOrderByWithAggregationInput[]
    by: GigPackageScalarFieldEnum[] | GigPackageScalarFieldEnum
    having?: GigPackageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GigPackageCountAggregateInputType | true
    _avg?: GigPackageAvgAggregateInputType
    _sum?: GigPackageSumAggregateInputType
    _min?: GigPackageMinAggregateInputType
    _max?: GigPackageMaxAggregateInputType
  }

  export type GigPackageGroupByOutputType = {
    id: string
    slug: string
    code: string
    name: string
    description: string
    priceLabel: string | null
    durationMinutes: number
    features: string[]
    active: boolean
    sortOrder: number
    createdAt: Date
    updatedAt: Date
    _count: GigPackageCountAggregateOutputType | null
    _avg: GigPackageAvgAggregateOutputType | null
    _sum: GigPackageSumAggregateOutputType | null
    _min: GigPackageMinAggregateOutputType | null
    _max: GigPackageMaxAggregateOutputType | null
  }

  type GetGigPackageGroupByPayload<T extends GigPackageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GigPackageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GigPackageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GigPackageGroupByOutputType[P]>
            : GetScalarType<T[P], GigPackageGroupByOutputType[P]>
        }
      >
    >


  export type GigPackageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    priceLabel?: boolean
    durationMinutes?: boolean
    features?: boolean
    active?: boolean
    sortOrder?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    bookings?: boolean | GigPackage$bookingsArgs<ExtArgs>
    _count?: boolean | GigPackageCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["gigPackage"]>

  export type GigPackageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    priceLabel?: boolean
    durationMinutes?: boolean
    features?: boolean
    active?: boolean
    sortOrder?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["gigPackage"]>

  export type GigPackageSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    slug?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    priceLabel?: boolean
    durationMinutes?: boolean
    features?: boolean
    active?: boolean
    sortOrder?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["gigPackage"]>

  export type GigPackageSelectScalar = {
    id?: boolean
    slug?: boolean
    code?: boolean
    name?: boolean
    description?: boolean
    priceLabel?: boolean
    durationMinutes?: boolean
    features?: boolean
    active?: boolean
    sortOrder?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type GigPackageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "slug" | "code" | "name" | "description" | "priceLabel" | "durationMinutes" | "features" | "active" | "sortOrder" | "createdAt" | "updatedAt", ExtArgs["result"]["gigPackage"]>
  export type GigPackageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    bookings?: boolean | GigPackage$bookingsArgs<ExtArgs>
    _count?: boolean | GigPackageCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type GigPackageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type GigPackageIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $GigPackagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GigPackage"
    objects: {
      bookings: Prisma.$BookingPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      slug: string
      code: string
      name: string
      description: string
      priceLabel: string | null
      durationMinutes: number
      features: string[]
      active: boolean
      sortOrder: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["gigPackage"]>
    composites: {}
  }

  type GigPackageGetPayload<S extends boolean | null | undefined | GigPackageDefaultArgs> = $Result.GetResult<Prisma.$GigPackagePayload, S>

  type GigPackageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GigPackageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GigPackageCountAggregateInputType | true
    }

  export interface GigPackageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GigPackage'], meta: { name: 'GigPackage' } }
    /**
     * Find zero or one GigPackage that matches the filter.
     * @param {GigPackageFindUniqueArgs} args - Arguments to find a GigPackage
     * @example
     * // Get one GigPackage
     * const gigPackage = await prisma.gigPackage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GigPackageFindUniqueArgs>(args: SelectSubset<T, GigPackageFindUniqueArgs<ExtArgs>>): Prisma__GigPackageClient<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GigPackage that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GigPackageFindUniqueOrThrowArgs} args - Arguments to find a GigPackage
     * @example
     * // Get one GigPackage
     * const gigPackage = await prisma.gigPackage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GigPackageFindUniqueOrThrowArgs>(args: SelectSubset<T, GigPackageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GigPackageClient<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GigPackage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GigPackageFindFirstArgs} args - Arguments to find a GigPackage
     * @example
     * // Get one GigPackage
     * const gigPackage = await prisma.gigPackage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GigPackageFindFirstArgs>(args?: SelectSubset<T, GigPackageFindFirstArgs<ExtArgs>>): Prisma__GigPackageClient<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GigPackage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GigPackageFindFirstOrThrowArgs} args - Arguments to find a GigPackage
     * @example
     * // Get one GigPackage
     * const gigPackage = await prisma.gigPackage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GigPackageFindFirstOrThrowArgs>(args?: SelectSubset<T, GigPackageFindFirstOrThrowArgs<ExtArgs>>): Prisma__GigPackageClient<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GigPackages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GigPackageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GigPackages
     * const gigPackages = await prisma.gigPackage.findMany()
     * 
     * // Get first 10 GigPackages
     * const gigPackages = await prisma.gigPackage.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const gigPackageWithIdOnly = await prisma.gigPackage.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GigPackageFindManyArgs>(args?: SelectSubset<T, GigPackageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GigPackage.
     * @param {GigPackageCreateArgs} args - Arguments to create a GigPackage.
     * @example
     * // Create one GigPackage
     * const GigPackage = await prisma.gigPackage.create({
     *   data: {
     *     // ... data to create a GigPackage
     *   }
     * })
     * 
     */
    create<T extends GigPackageCreateArgs>(args: SelectSubset<T, GigPackageCreateArgs<ExtArgs>>): Prisma__GigPackageClient<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GigPackages.
     * @param {GigPackageCreateManyArgs} args - Arguments to create many GigPackages.
     * @example
     * // Create many GigPackages
     * const gigPackage = await prisma.gigPackage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GigPackageCreateManyArgs>(args?: SelectSubset<T, GigPackageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GigPackages and returns the data saved in the database.
     * @param {GigPackageCreateManyAndReturnArgs} args - Arguments to create many GigPackages.
     * @example
     * // Create many GigPackages
     * const gigPackage = await prisma.gigPackage.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GigPackages and only return the `id`
     * const gigPackageWithIdOnly = await prisma.gigPackage.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GigPackageCreateManyAndReturnArgs>(args?: SelectSubset<T, GigPackageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GigPackage.
     * @param {GigPackageDeleteArgs} args - Arguments to delete one GigPackage.
     * @example
     * // Delete one GigPackage
     * const GigPackage = await prisma.gigPackage.delete({
     *   where: {
     *     // ... filter to delete one GigPackage
     *   }
     * })
     * 
     */
    delete<T extends GigPackageDeleteArgs>(args: SelectSubset<T, GigPackageDeleteArgs<ExtArgs>>): Prisma__GigPackageClient<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GigPackage.
     * @param {GigPackageUpdateArgs} args - Arguments to update one GigPackage.
     * @example
     * // Update one GigPackage
     * const gigPackage = await prisma.gigPackage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GigPackageUpdateArgs>(args: SelectSubset<T, GigPackageUpdateArgs<ExtArgs>>): Prisma__GigPackageClient<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GigPackages.
     * @param {GigPackageDeleteManyArgs} args - Arguments to filter GigPackages to delete.
     * @example
     * // Delete a few GigPackages
     * const { count } = await prisma.gigPackage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GigPackageDeleteManyArgs>(args?: SelectSubset<T, GigPackageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GigPackages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GigPackageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GigPackages
     * const gigPackage = await prisma.gigPackage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GigPackageUpdateManyArgs>(args: SelectSubset<T, GigPackageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GigPackages and returns the data updated in the database.
     * @param {GigPackageUpdateManyAndReturnArgs} args - Arguments to update many GigPackages.
     * @example
     * // Update many GigPackages
     * const gigPackage = await prisma.gigPackage.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GigPackages and only return the `id`
     * const gigPackageWithIdOnly = await prisma.gigPackage.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GigPackageUpdateManyAndReturnArgs>(args: SelectSubset<T, GigPackageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GigPackage.
     * @param {GigPackageUpsertArgs} args - Arguments to update or create a GigPackage.
     * @example
     * // Update or create a GigPackage
     * const gigPackage = await prisma.gigPackage.upsert({
     *   create: {
     *     // ... data to create a GigPackage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GigPackage we want to update
     *   }
     * })
     */
    upsert<T extends GigPackageUpsertArgs>(args: SelectSubset<T, GigPackageUpsertArgs<ExtArgs>>): Prisma__GigPackageClient<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GigPackages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GigPackageCountArgs} args - Arguments to filter GigPackages to count.
     * @example
     * // Count the number of GigPackages
     * const count = await prisma.gigPackage.count({
     *   where: {
     *     // ... the filter for the GigPackages we want to count
     *   }
     * })
    **/
    count<T extends GigPackageCountArgs>(
      args?: Subset<T, GigPackageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GigPackageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GigPackage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GigPackageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GigPackageAggregateArgs>(args: Subset<T, GigPackageAggregateArgs>): Prisma.PrismaPromise<GetGigPackageAggregateType<T>>

    /**
     * Group by GigPackage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GigPackageGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GigPackageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GigPackageGroupByArgs['orderBy'] }
        : { orderBy?: GigPackageGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GigPackageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGigPackageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GigPackage model
   */
  readonly fields: GigPackageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GigPackage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GigPackageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    bookings<T extends GigPackage$bookingsArgs<ExtArgs> = {}>(args?: Subset<T, GigPackage$bookingsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GigPackage model
   */
  interface GigPackageFieldRefs {
    readonly id: FieldRef<"GigPackage", 'String'>
    readonly slug: FieldRef<"GigPackage", 'String'>
    readonly code: FieldRef<"GigPackage", 'String'>
    readonly name: FieldRef<"GigPackage", 'String'>
    readonly description: FieldRef<"GigPackage", 'String'>
    readonly priceLabel: FieldRef<"GigPackage", 'String'>
    readonly durationMinutes: FieldRef<"GigPackage", 'Int'>
    readonly features: FieldRef<"GigPackage", 'String[]'>
    readonly active: FieldRef<"GigPackage", 'Boolean'>
    readonly sortOrder: FieldRef<"GigPackage", 'Int'>
    readonly createdAt: FieldRef<"GigPackage", 'DateTime'>
    readonly updatedAt: FieldRef<"GigPackage", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GigPackage findUnique
   */
  export type GigPackageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GigPackageInclude<ExtArgs> | null
    /**
     * Filter, which GigPackage to fetch.
     */
    where: GigPackageWhereUniqueInput
  }

  /**
   * GigPackage findUniqueOrThrow
   */
  export type GigPackageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GigPackageInclude<ExtArgs> | null
    /**
     * Filter, which GigPackage to fetch.
     */
    where: GigPackageWhereUniqueInput
  }

  /**
   * GigPackage findFirst
   */
  export type GigPackageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GigPackageInclude<ExtArgs> | null
    /**
     * Filter, which GigPackage to fetch.
     */
    where?: GigPackageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GigPackages to fetch.
     */
    orderBy?: GigPackageOrderByWithRelationInput | GigPackageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GigPackages.
     */
    cursor?: GigPackageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GigPackages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GigPackages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GigPackages.
     */
    distinct?: GigPackageScalarFieldEnum | GigPackageScalarFieldEnum[]
  }

  /**
   * GigPackage findFirstOrThrow
   */
  export type GigPackageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GigPackageInclude<ExtArgs> | null
    /**
     * Filter, which GigPackage to fetch.
     */
    where?: GigPackageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GigPackages to fetch.
     */
    orderBy?: GigPackageOrderByWithRelationInput | GigPackageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GigPackages.
     */
    cursor?: GigPackageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GigPackages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GigPackages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GigPackages.
     */
    distinct?: GigPackageScalarFieldEnum | GigPackageScalarFieldEnum[]
  }

  /**
   * GigPackage findMany
   */
  export type GigPackageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GigPackageInclude<ExtArgs> | null
    /**
     * Filter, which GigPackages to fetch.
     */
    where?: GigPackageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GigPackages to fetch.
     */
    orderBy?: GigPackageOrderByWithRelationInput | GigPackageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GigPackages.
     */
    cursor?: GigPackageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GigPackages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GigPackages.
     */
    skip?: number
    distinct?: GigPackageScalarFieldEnum | GigPackageScalarFieldEnum[]
  }

  /**
   * GigPackage create
   */
  export type GigPackageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GigPackageInclude<ExtArgs> | null
    /**
     * The data needed to create a GigPackage.
     */
    data: XOR<GigPackageCreateInput, GigPackageUncheckedCreateInput>
  }

  /**
   * GigPackage createMany
   */
  export type GigPackageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GigPackages.
     */
    data: GigPackageCreateManyInput | GigPackageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GigPackage createManyAndReturn
   */
  export type GigPackageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * The data used to create many GigPackages.
     */
    data: GigPackageCreateManyInput | GigPackageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GigPackage update
   */
  export type GigPackageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GigPackageInclude<ExtArgs> | null
    /**
     * The data needed to update a GigPackage.
     */
    data: XOR<GigPackageUpdateInput, GigPackageUncheckedUpdateInput>
    /**
     * Choose, which GigPackage to update.
     */
    where: GigPackageWhereUniqueInput
  }

  /**
   * GigPackage updateMany
   */
  export type GigPackageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GigPackages.
     */
    data: XOR<GigPackageUpdateManyMutationInput, GigPackageUncheckedUpdateManyInput>
    /**
     * Filter which GigPackages to update
     */
    where?: GigPackageWhereInput
    /**
     * Limit how many GigPackages to update.
     */
    limit?: number
  }

  /**
   * GigPackage updateManyAndReturn
   */
  export type GigPackageUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * The data used to update GigPackages.
     */
    data: XOR<GigPackageUpdateManyMutationInput, GigPackageUncheckedUpdateManyInput>
    /**
     * Filter which GigPackages to update
     */
    where?: GigPackageWhereInput
    /**
     * Limit how many GigPackages to update.
     */
    limit?: number
  }

  /**
   * GigPackage upsert
   */
  export type GigPackageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GigPackageInclude<ExtArgs> | null
    /**
     * The filter to search for the GigPackage to update in case it exists.
     */
    where: GigPackageWhereUniqueInput
    /**
     * In case the GigPackage found by the `where` argument doesn't exist, create a new GigPackage with this data.
     */
    create: XOR<GigPackageCreateInput, GigPackageUncheckedCreateInput>
    /**
     * In case the GigPackage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GigPackageUpdateInput, GigPackageUncheckedUpdateInput>
  }

  /**
   * GigPackage delete
   */
  export type GigPackageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GigPackageInclude<ExtArgs> | null
    /**
     * Filter which GigPackage to delete.
     */
    where: GigPackageWhereUniqueInput
  }

  /**
   * GigPackage deleteMany
   */
  export type GigPackageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GigPackages to delete
     */
    where?: GigPackageWhereInput
    /**
     * Limit how many GigPackages to delete.
     */
    limit?: number
  }

  /**
   * GigPackage.bookings
   */
  export type GigPackage$bookingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
    where?: BookingWhereInput
    orderBy?: BookingOrderByWithRelationInput | BookingOrderByWithRelationInput[]
    cursor?: BookingWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BookingScalarFieldEnum | BookingScalarFieldEnum[]
  }

  /**
   * GigPackage without action
   */
  export type GigPackageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GigPackage
     */
    select?: GigPackageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GigPackage
     */
    omit?: GigPackageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GigPackageInclude<ExtArgs> | null
  }


  /**
   * Model BookingSettings
   */

  export type AggregateBookingSettings = {
    _count: BookingSettingsCountAggregateOutputType | null
    _avg: BookingSettingsAvgAggregateOutputType | null
    _sum: BookingSettingsSumAggregateOutputType | null
    _min: BookingSettingsMinAggregateOutputType | null
    _max: BookingSettingsMaxAggregateOutputType | null
  }

  export type BookingSettingsAvgAggregateOutputType = {
    bufferBeforeMinutes: number | null
    bufferAfterMinutes: number | null
    minNoticeHours: number | null
    maxAdvanceDays: number | null
    cancelCutoffDays: number | null
    slotIntervalMinutes: number | null
  }

  export type BookingSettingsSumAggregateOutputType = {
    bufferBeforeMinutes: number | null
    bufferAfterMinutes: number | null
    minNoticeHours: number | null
    maxAdvanceDays: number | null
    cancelCutoffDays: number | null
    slotIntervalMinutes: number | null
  }

  export type BookingSettingsMinAggregateOutputType = {
    id: string | null
    timeZone: string | null
    whatsappNumber: string | null
    serviceAreaNote: string | null
    bufferBeforeMinutes: number | null
    bufferAfterMinutes: number | null
    minNoticeHours: number | null
    maxAdvanceDays: number | null
    cancelCutoffDays: number | null
    slotIntervalMinutes: number | null
    writeCalendarId: string | null
    googleAccountEmail: string | null
    googleRefreshToken: string | null
    updatedAt: Date | null
  }

  export type BookingSettingsMaxAggregateOutputType = {
    id: string | null
    timeZone: string | null
    whatsappNumber: string | null
    serviceAreaNote: string | null
    bufferBeforeMinutes: number | null
    bufferAfterMinutes: number | null
    minNoticeHours: number | null
    maxAdvanceDays: number | null
    cancelCutoffDays: number | null
    slotIntervalMinutes: number | null
    writeCalendarId: string | null
    googleAccountEmail: string | null
    googleRefreshToken: string | null
    updatedAt: Date | null
  }

  export type BookingSettingsCountAggregateOutputType = {
    id: number
    timeZone: number
    whatsappNumber: number
    serviceAreaNote: number
    bufferBeforeMinutes: number
    bufferAfterMinutes: number
    minNoticeHours: number
    maxAdvanceDays: number
    cancelCutoffDays: number
    slotIntervalMinutes: number
    readCalendarIds: number
    writeCalendarId: number
    googleAccountEmail: number
    googleRefreshToken: number
    updatedAt: number
    _all: number
  }


  export type BookingSettingsAvgAggregateInputType = {
    bufferBeforeMinutes?: true
    bufferAfterMinutes?: true
    minNoticeHours?: true
    maxAdvanceDays?: true
    cancelCutoffDays?: true
    slotIntervalMinutes?: true
  }

  export type BookingSettingsSumAggregateInputType = {
    bufferBeforeMinutes?: true
    bufferAfterMinutes?: true
    minNoticeHours?: true
    maxAdvanceDays?: true
    cancelCutoffDays?: true
    slotIntervalMinutes?: true
  }

  export type BookingSettingsMinAggregateInputType = {
    id?: true
    timeZone?: true
    whatsappNumber?: true
    serviceAreaNote?: true
    bufferBeforeMinutes?: true
    bufferAfterMinutes?: true
    minNoticeHours?: true
    maxAdvanceDays?: true
    cancelCutoffDays?: true
    slotIntervalMinutes?: true
    writeCalendarId?: true
    googleAccountEmail?: true
    googleRefreshToken?: true
    updatedAt?: true
  }

  export type BookingSettingsMaxAggregateInputType = {
    id?: true
    timeZone?: true
    whatsappNumber?: true
    serviceAreaNote?: true
    bufferBeforeMinutes?: true
    bufferAfterMinutes?: true
    minNoticeHours?: true
    maxAdvanceDays?: true
    cancelCutoffDays?: true
    slotIntervalMinutes?: true
    writeCalendarId?: true
    googleAccountEmail?: true
    googleRefreshToken?: true
    updatedAt?: true
  }

  export type BookingSettingsCountAggregateInputType = {
    id?: true
    timeZone?: true
    whatsappNumber?: true
    serviceAreaNote?: true
    bufferBeforeMinutes?: true
    bufferAfterMinutes?: true
    minNoticeHours?: true
    maxAdvanceDays?: true
    cancelCutoffDays?: true
    slotIntervalMinutes?: true
    readCalendarIds?: true
    writeCalendarId?: true
    googleAccountEmail?: true
    googleRefreshToken?: true
    updatedAt?: true
    _all?: true
  }

  export type BookingSettingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BookingSettings to aggregate.
     */
    where?: BookingSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BookingSettings to fetch.
     */
    orderBy?: BookingSettingsOrderByWithRelationInput | BookingSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BookingSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BookingSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BookingSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned BookingSettings
    **/
    _count?: true | BookingSettingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BookingSettingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BookingSettingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BookingSettingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BookingSettingsMaxAggregateInputType
  }

  export type GetBookingSettingsAggregateType<T extends BookingSettingsAggregateArgs> = {
        [P in keyof T & keyof AggregateBookingSettings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBookingSettings[P]>
      : GetScalarType<T[P], AggregateBookingSettings[P]>
  }




  export type BookingSettingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingSettingsWhereInput
    orderBy?: BookingSettingsOrderByWithAggregationInput | BookingSettingsOrderByWithAggregationInput[]
    by: BookingSettingsScalarFieldEnum[] | BookingSettingsScalarFieldEnum
    having?: BookingSettingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BookingSettingsCountAggregateInputType | true
    _avg?: BookingSettingsAvgAggregateInputType
    _sum?: BookingSettingsSumAggregateInputType
    _min?: BookingSettingsMinAggregateInputType
    _max?: BookingSettingsMaxAggregateInputType
  }

  export type BookingSettingsGroupByOutputType = {
    id: string
    timeZone: string
    whatsappNumber: string
    serviceAreaNote: string
    bufferBeforeMinutes: number
    bufferAfterMinutes: number
    minNoticeHours: number
    maxAdvanceDays: number
    cancelCutoffDays: number
    slotIntervalMinutes: number
    readCalendarIds: string[]
    writeCalendarId: string | null
    googleAccountEmail: string | null
    googleRefreshToken: string | null
    updatedAt: Date
    _count: BookingSettingsCountAggregateOutputType | null
    _avg: BookingSettingsAvgAggregateOutputType | null
    _sum: BookingSettingsSumAggregateOutputType | null
    _min: BookingSettingsMinAggregateOutputType | null
    _max: BookingSettingsMaxAggregateOutputType | null
  }

  type GetBookingSettingsGroupByPayload<T extends BookingSettingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BookingSettingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BookingSettingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BookingSettingsGroupByOutputType[P]>
            : GetScalarType<T[P], BookingSettingsGroupByOutputType[P]>
        }
      >
    >


  export type BookingSettingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timeZone?: boolean
    whatsappNumber?: boolean
    serviceAreaNote?: boolean
    bufferBeforeMinutes?: boolean
    bufferAfterMinutes?: boolean
    minNoticeHours?: boolean
    maxAdvanceDays?: boolean
    cancelCutoffDays?: boolean
    slotIntervalMinutes?: boolean
    readCalendarIds?: boolean
    writeCalendarId?: boolean
    googleAccountEmail?: boolean
    googleRefreshToken?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["bookingSettings"]>

  export type BookingSettingsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timeZone?: boolean
    whatsappNumber?: boolean
    serviceAreaNote?: boolean
    bufferBeforeMinutes?: boolean
    bufferAfterMinutes?: boolean
    minNoticeHours?: boolean
    maxAdvanceDays?: boolean
    cancelCutoffDays?: boolean
    slotIntervalMinutes?: boolean
    readCalendarIds?: boolean
    writeCalendarId?: boolean
    googleAccountEmail?: boolean
    googleRefreshToken?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["bookingSettings"]>

  export type BookingSettingsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timeZone?: boolean
    whatsappNumber?: boolean
    serviceAreaNote?: boolean
    bufferBeforeMinutes?: boolean
    bufferAfterMinutes?: boolean
    minNoticeHours?: boolean
    maxAdvanceDays?: boolean
    cancelCutoffDays?: boolean
    slotIntervalMinutes?: boolean
    readCalendarIds?: boolean
    writeCalendarId?: boolean
    googleAccountEmail?: boolean
    googleRefreshToken?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["bookingSettings"]>

  export type BookingSettingsSelectScalar = {
    id?: boolean
    timeZone?: boolean
    whatsappNumber?: boolean
    serviceAreaNote?: boolean
    bufferBeforeMinutes?: boolean
    bufferAfterMinutes?: boolean
    minNoticeHours?: boolean
    maxAdvanceDays?: boolean
    cancelCutoffDays?: boolean
    slotIntervalMinutes?: boolean
    readCalendarIds?: boolean
    writeCalendarId?: boolean
    googleAccountEmail?: boolean
    googleRefreshToken?: boolean
    updatedAt?: boolean
  }

  export type BookingSettingsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "timeZone" | "whatsappNumber" | "serviceAreaNote" | "bufferBeforeMinutes" | "bufferAfterMinutes" | "minNoticeHours" | "maxAdvanceDays" | "cancelCutoffDays" | "slotIntervalMinutes" | "readCalendarIds" | "writeCalendarId" | "googleAccountEmail" | "googleRefreshToken" | "updatedAt", ExtArgs["result"]["bookingSettings"]>

  export type $BookingSettingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "BookingSettings"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      timeZone: string
      whatsappNumber: string
      serviceAreaNote: string
      bufferBeforeMinutes: number
      bufferAfterMinutes: number
      minNoticeHours: number
      maxAdvanceDays: number
      cancelCutoffDays: number
      slotIntervalMinutes: number
      readCalendarIds: string[]
      writeCalendarId: string | null
      googleAccountEmail: string | null
      googleRefreshToken: string | null
      updatedAt: Date
    }, ExtArgs["result"]["bookingSettings"]>
    composites: {}
  }

  type BookingSettingsGetPayload<S extends boolean | null | undefined | BookingSettingsDefaultArgs> = $Result.GetResult<Prisma.$BookingSettingsPayload, S>

  type BookingSettingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BookingSettingsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BookingSettingsCountAggregateInputType | true
    }

  export interface BookingSettingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['BookingSettings'], meta: { name: 'BookingSettings' } }
    /**
     * Find zero or one BookingSettings that matches the filter.
     * @param {BookingSettingsFindUniqueArgs} args - Arguments to find a BookingSettings
     * @example
     * // Get one BookingSettings
     * const bookingSettings = await prisma.bookingSettings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BookingSettingsFindUniqueArgs>(args: SelectSubset<T, BookingSettingsFindUniqueArgs<ExtArgs>>): Prisma__BookingSettingsClient<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one BookingSettings that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BookingSettingsFindUniqueOrThrowArgs} args - Arguments to find a BookingSettings
     * @example
     * // Get one BookingSettings
     * const bookingSettings = await prisma.bookingSettings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BookingSettingsFindUniqueOrThrowArgs>(args: SelectSubset<T, BookingSettingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BookingSettingsClient<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BookingSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSettingsFindFirstArgs} args - Arguments to find a BookingSettings
     * @example
     * // Get one BookingSettings
     * const bookingSettings = await prisma.bookingSettings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BookingSettingsFindFirstArgs>(args?: SelectSubset<T, BookingSettingsFindFirstArgs<ExtArgs>>): Prisma__BookingSettingsClient<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first BookingSettings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSettingsFindFirstOrThrowArgs} args - Arguments to find a BookingSettings
     * @example
     * // Get one BookingSettings
     * const bookingSettings = await prisma.bookingSettings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BookingSettingsFindFirstOrThrowArgs>(args?: SelectSubset<T, BookingSettingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__BookingSettingsClient<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more BookingSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSettingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all BookingSettings
     * const bookingSettings = await prisma.bookingSettings.findMany()
     * 
     * // Get first 10 BookingSettings
     * const bookingSettings = await prisma.bookingSettings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bookingSettingsWithIdOnly = await prisma.bookingSettings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BookingSettingsFindManyArgs>(args?: SelectSubset<T, BookingSettingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a BookingSettings.
     * @param {BookingSettingsCreateArgs} args - Arguments to create a BookingSettings.
     * @example
     * // Create one BookingSettings
     * const BookingSettings = await prisma.bookingSettings.create({
     *   data: {
     *     // ... data to create a BookingSettings
     *   }
     * })
     * 
     */
    create<T extends BookingSettingsCreateArgs>(args: SelectSubset<T, BookingSettingsCreateArgs<ExtArgs>>): Prisma__BookingSettingsClient<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many BookingSettings.
     * @param {BookingSettingsCreateManyArgs} args - Arguments to create many BookingSettings.
     * @example
     * // Create many BookingSettings
     * const bookingSettings = await prisma.bookingSettings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BookingSettingsCreateManyArgs>(args?: SelectSubset<T, BookingSettingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many BookingSettings and returns the data saved in the database.
     * @param {BookingSettingsCreateManyAndReturnArgs} args - Arguments to create many BookingSettings.
     * @example
     * // Create many BookingSettings
     * const bookingSettings = await prisma.bookingSettings.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many BookingSettings and only return the `id`
     * const bookingSettingsWithIdOnly = await prisma.bookingSettings.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BookingSettingsCreateManyAndReturnArgs>(args?: SelectSubset<T, BookingSettingsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a BookingSettings.
     * @param {BookingSettingsDeleteArgs} args - Arguments to delete one BookingSettings.
     * @example
     * // Delete one BookingSettings
     * const BookingSettings = await prisma.bookingSettings.delete({
     *   where: {
     *     // ... filter to delete one BookingSettings
     *   }
     * })
     * 
     */
    delete<T extends BookingSettingsDeleteArgs>(args: SelectSubset<T, BookingSettingsDeleteArgs<ExtArgs>>): Prisma__BookingSettingsClient<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one BookingSettings.
     * @param {BookingSettingsUpdateArgs} args - Arguments to update one BookingSettings.
     * @example
     * // Update one BookingSettings
     * const bookingSettings = await prisma.bookingSettings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BookingSettingsUpdateArgs>(args: SelectSubset<T, BookingSettingsUpdateArgs<ExtArgs>>): Prisma__BookingSettingsClient<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more BookingSettings.
     * @param {BookingSettingsDeleteManyArgs} args - Arguments to filter BookingSettings to delete.
     * @example
     * // Delete a few BookingSettings
     * const { count } = await prisma.bookingSettings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BookingSettingsDeleteManyArgs>(args?: SelectSubset<T, BookingSettingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BookingSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSettingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many BookingSettings
     * const bookingSettings = await prisma.bookingSettings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BookingSettingsUpdateManyArgs>(args: SelectSubset<T, BookingSettingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more BookingSettings and returns the data updated in the database.
     * @param {BookingSettingsUpdateManyAndReturnArgs} args - Arguments to update many BookingSettings.
     * @example
     * // Update many BookingSettings
     * const bookingSettings = await prisma.bookingSettings.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more BookingSettings and only return the `id`
     * const bookingSettingsWithIdOnly = await prisma.bookingSettings.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BookingSettingsUpdateManyAndReturnArgs>(args: SelectSubset<T, BookingSettingsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one BookingSettings.
     * @param {BookingSettingsUpsertArgs} args - Arguments to update or create a BookingSettings.
     * @example
     * // Update or create a BookingSettings
     * const bookingSettings = await prisma.bookingSettings.upsert({
     *   create: {
     *     // ... data to create a BookingSettings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the BookingSettings we want to update
     *   }
     * })
     */
    upsert<T extends BookingSettingsUpsertArgs>(args: SelectSubset<T, BookingSettingsUpsertArgs<ExtArgs>>): Prisma__BookingSettingsClient<$Result.GetResult<Prisma.$BookingSettingsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of BookingSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSettingsCountArgs} args - Arguments to filter BookingSettings to count.
     * @example
     * // Count the number of BookingSettings
     * const count = await prisma.bookingSettings.count({
     *   where: {
     *     // ... the filter for the BookingSettings we want to count
     *   }
     * })
    **/
    count<T extends BookingSettingsCountArgs>(
      args?: Subset<T, BookingSettingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BookingSettingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a BookingSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSettingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BookingSettingsAggregateArgs>(args: Subset<T, BookingSettingsAggregateArgs>): Prisma.PrismaPromise<GetBookingSettingsAggregateType<T>>

    /**
     * Group by BookingSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingSettingsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BookingSettingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BookingSettingsGroupByArgs['orderBy'] }
        : { orderBy?: BookingSettingsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BookingSettingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBookingSettingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the BookingSettings model
   */
  readonly fields: BookingSettingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for BookingSettings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BookingSettingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the BookingSettings model
   */
  interface BookingSettingsFieldRefs {
    readonly id: FieldRef<"BookingSettings", 'String'>
    readonly timeZone: FieldRef<"BookingSettings", 'String'>
    readonly whatsappNumber: FieldRef<"BookingSettings", 'String'>
    readonly serviceAreaNote: FieldRef<"BookingSettings", 'String'>
    readonly bufferBeforeMinutes: FieldRef<"BookingSettings", 'Int'>
    readonly bufferAfterMinutes: FieldRef<"BookingSettings", 'Int'>
    readonly minNoticeHours: FieldRef<"BookingSettings", 'Int'>
    readonly maxAdvanceDays: FieldRef<"BookingSettings", 'Int'>
    readonly cancelCutoffDays: FieldRef<"BookingSettings", 'Int'>
    readonly slotIntervalMinutes: FieldRef<"BookingSettings", 'Int'>
    readonly readCalendarIds: FieldRef<"BookingSettings", 'String[]'>
    readonly writeCalendarId: FieldRef<"BookingSettings", 'String'>
    readonly googleAccountEmail: FieldRef<"BookingSettings", 'String'>
    readonly googleRefreshToken: FieldRef<"BookingSettings", 'String'>
    readonly updatedAt: FieldRef<"BookingSettings", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * BookingSettings findUnique
   */
  export type BookingSettingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * Filter, which BookingSettings to fetch.
     */
    where: BookingSettingsWhereUniqueInput
  }

  /**
   * BookingSettings findUniqueOrThrow
   */
  export type BookingSettingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * Filter, which BookingSettings to fetch.
     */
    where: BookingSettingsWhereUniqueInput
  }

  /**
   * BookingSettings findFirst
   */
  export type BookingSettingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * Filter, which BookingSettings to fetch.
     */
    where?: BookingSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BookingSettings to fetch.
     */
    orderBy?: BookingSettingsOrderByWithRelationInput | BookingSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BookingSettings.
     */
    cursor?: BookingSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BookingSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BookingSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BookingSettings.
     */
    distinct?: BookingSettingsScalarFieldEnum | BookingSettingsScalarFieldEnum[]
  }

  /**
   * BookingSettings findFirstOrThrow
   */
  export type BookingSettingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * Filter, which BookingSettings to fetch.
     */
    where?: BookingSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BookingSettings to fetch.
     */
    orderBy?: BookingSettingsOrderByWithRelationInput | BookingSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for BookingSettings.
     */
    cursor?: BookingSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BookingSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BookingSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of BookingSettings.
     */
    distinct?: BookingSettingsScalarFieldEnum | BookingSettingsScalarFieldEnum[]
  }

  /**
   * BookingSettings findMany
   */
  export type BookingSettingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * Filter, which BookingSettings to fetch.
     */
    where?: BookingSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of BookingSettings to fetch.
     */
    orderBy?: BookingSettingsOrderByWithRelationInput | BookingSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing BookingSettings.
     */
    cursor?: BookingSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` BookingSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` BookingSettings.
     */
    skip?: number
    distinct?: BookingSettingsScalarFieldEnum | BookingSettingsScalarFieldEnum[]
  }

  /**
   * BookingSettings create
   */
  export type BookingSettingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * The data needed to create a BookingSettings.
     */
    data: XOR<BookingSettingsCreateInput, BookingSettingsUncheckedCreateInput>
  }

  /**
   * BookingSettings createMany
   */
  export type BookingSettingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many BookingSettings.
     */
    data: BookingSettingsCreateManyInput | BookingSettingsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BookingSettings createManyAndReturn
   */
  export type BookingSettingsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * The data used to create many BookingSettings.
     */
    data: BookingSettingsCreateManyInput | BookingSettingsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * BookingSettings update
   */
  export type BookingSettingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * The data needed to update a BookingSettings.
     */
    data: XOR<BookingSettingsUpdateInput, BookingSettingsUncheckedUpdateInput>
    /**
     * Choose, which BookingSettings to update.
     */
    where: BookingSettingsWhereUniqueInput
  }

  /**
   * BookingSettings updateMany
   */
  export type BookingSettingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update BookingSettings.
     */
    data: XOR<BookingSettingsUpdateManyMutationInput, BookingSettingsUncheckedUpdateManyInput>
    /**
     * Filter which BookingSettings to update
     */
    where?: BookingSettingsWhereInput
    /**
     * Limit how many BookingSettings to update.
     */
    limit?: number
  }

  /**
   * BookingSettings updateManyAndReturn
   */
  export type BookingSettingsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * The data used to update BookingSettings.
     */
    data: XOR<BookingSettingsUpdateManyMutationInput, BookingSettingsUncheckedUpdateManyInput>
    /**
     * Filter which BookingSettings to update
     */
    where?: BookingSettingsWhereInput
    /**
     * Limit how many BookingSettings to update.
     */
    limit?: number
  }

  /**
   * BookingSettings upsert
   */
  export type BookingSettingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * The filter to search for the BookingSettings to update in case it exists.
     */
    where: BookingSettingsWhereUniqueInput
    /**
     * In case the BookingSettings found by the `where` argument doesn't exist, create a new BookingSettings with this data.
     */
    create: XOR<BookingSettingsCreateInput, BookingSettingsUncheckedCreateInput>
    /**
     * In case the BookingSettings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BookingSettingsUpdateInput, BookingSettingsUncheckedUpdateInput>
  }

  /**
   * BookingSettings delete
   */
  export type BookingSettingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
    /**
     * Filter which BookingSettings to delete.
     */
    where: BookingSettingsWhereUniqueInput
  }

  /**
   * BookingSettings deleteMany
   */
  export type BookingSettingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which BookingSettings to delete
     */
    where?: BookingSettingsWhereInput
    /**
     * Limit how many BookingSettings to delete.
     */
    limit?: number
  }

  /**
   * BookingSettings without action
   */
  export type BookingSettingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the BookingSettings
     */
    select?: BookingSettingsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the BookingSettings
     */
    omit?: BookingSettingsOmit<ExtArgs> | null
  }


  /**
   * Model WeeklyAvailability
   */

  export type AggregateWeeklyAvailability = {
    _count: WeeklyAvailabilityCountAggregateOutputType | null
    _avg: WeeklyAvailabilityAvgAggregateOutputType | null
    _sum: WeeklyAvailabilitySumAggregateOutputType | null
    _min: WeeklyAvailabilityMinAggregateOutputType | null
    _max: WeeklyAvailabilityMaxAggregateOutputType | null
  }

  export type WeeklyAvailabilityAvgAggregateOutputType = {
    dayOfWeek: number | null
  }

  export type WeeklyAvailabilitySumAggregateOutputType = {
    dayOfWeek: number | null
  }

  export type WeeklyAvailabilityMinAggregateOutputType = {
    id: string | null
    dayOfWeek: number | null
    enabled: boolean | null
    startTime: string | null
    endTime: string | null
  }

  export type WeeklyAvailabilityMaxAggregateOutputType = {
    id: string | null
    dayOfWeek: number | null
    enabled: boolean | null
    startTime: string | null
    endTime: string | null
  }

  export type WeeklyAvailabilityCountAggregateOutputType = {
    id: number
    dayOfWeek: number
    enabled: number
    startTime: number
    endTime: number
    _all: number
  }


  export type WeeklyAvailabilityAvgAggregateInputType = {
    dayOfWeek?: true
  }

  export type WeeklyAvailabilitySumAggregateInputType = {
    dayOfWeek?: true
  }

  export type WeeklyAvailabilityMinAggregateInputType = {
    id?: true
    dayOfWeek?: true
    enabled?: true
    startTime?: true
    endTime?: true
  }

  export type WeeklyAvailabilityMaxAggregateInputType = {
    id?: true
    dayOfWeek?: true
    enabled?: true
    startTime?: true
    endTime?: true
  }

  export type WeeklyAvailabilityCountAggregateInputType = {
    id?: true
    dayOfWeek?: true
    enabled?: true
    startTime?: true
    endTime?: true
    _all?: true
  }

  export type WeeklyAvailabilityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WeeklyAvailability to aggregate.
     */
    where?: WeeklyAvailabilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeeklyAvailabilities to fetch.
     */
    orderBy?: WeeklyAvailabilityOrderByWithRelationInput | WeeklyAvailabilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WeeklyAvailabilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeeklyAvailabilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeeklyAvailabilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WeeklyAvailabilities
    **/
    _count?: true | WeeklyAvailabilityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WeeklyAvailabilityAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WeeklyAvailabilitySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WeeklyAvailabilityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WeeklyAvailabilityMaxAggregateInputType
  }

  export type GetWeeklyAvailabilityAggregateType<T extends WeeklyAvailabilityAggregateArgs> = {
        [P in keyof T & keyof AggregateWeeklyAvailability]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWeeklyAvailability[P]>
      : GetScalarType<T[P], AggregateWeeklyAvailability[P]>
  }




  export type WeeklyAvailabilityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WeeklyAvailabilityWhereInput
    orderBy?: WeeklyAvailabilityOrderByWithAggregationInput | WeeklyAvailabilityOrderByWithAggregationInput[]
    by: WeeklyAvailabilityScalarFieldEnum[] | WeeklyAvailabilityScalarFieldEnum
    having?: WeeklyAvailabilityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WeeklyAvailabilityCountAggregateInputType | true
    _avg?: WeeklyAvailabilityAvgAggregateInputType
    _sum?: WeeklyAvailabilitySumAggregateInputType
    _min?: WeeklyAvailabilityMinAggregateInputType
    _max?: WeeklyAvailabilityMaxAggregateInputType
  }

  export type WeeklyAvailabilityGroupByOutputType = {
    id: string
    dayOfWeek: number
    enabled: boolean
    startTime: string
    endTime: string
    _count: WeeklyAvailabilityCountAggregateOutputType | null
    _avg: WeeklyAvailabilityAvgAggregateOutputType | null
    _sum: WeeklyAvailabilitySumAggregateOutputType | null
    _min: WeeklyAvailabilityMinAggregateOutputType | null
    _max: WeeklyAvailabilityMaxAggregateOutputType | null
  }

  type GetWeeklyAvailabilityGroupByPayload<T extends WeeklyAvailabilityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WeeklyAvailabilityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WeeklyAvailabilityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WeeklyAvailabilityGroupByOutputType[P]>
            : GetScalarType<T[P], WeeklyAvailabilityGroupByOutputType[P]>
        }
      >
    >


  export type WeeklyAvailabilitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dayOfWeek?: boolean
    enabled?: boolean
    startTime?: boolean
    endTime?: boolean
  }, ExtArgs["result"]["weeklyAvailability"]>

  export type WeeklyAvailabilitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dayOfWeek?: boolean
    enabled?: boolean
    startTime?: boolean
    endTime?: boolean
  }, ExtArgs["result"]["weeklyAvailability"]>

  export type WeeklyAvailabilitySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dayOfWeek?: boolean
    enabled?: boolean
    startTime?: boolean
    endTime?: boolean
  }, ExtArgs["result"]["weeklyAvailability"]>

  export type WeeklyAvailabilitySelectScalar = {
    id?: boolean
    dayOfWeek?: boolean
    enabled?: boolean
    startTime?: boolean
    endTime?: boolean
  }

  export type WeeklyAvailabilityOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "dayOfWeek" | "enabled" | "startTime" | "endTime", ExtArgs["result"]["weeklyAvailability"]>

  export type $WeeklyAvailabilityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WeeklyAvailability"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      dayOfWeek: number
      enabled: boolean
      startTime: string
      endTime: string
    }, ExtArgs["result"]["weeklyAvailability"]>
    composites: {}
  }

  type WeeklyAvailabilityGetPayload<S extends boolean | null | undefined | WeeklyAvailabilityDefaultArgs> = $Result.GetResult<Prisma.$WeeklyAvailabilityPayload, S>

  type WeeklyAvailabilityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WeeklyAvailabilityFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WeeklyAvailabilityCountAggregateInputType | true
    }

  export interface WeeklyAvailabilityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WeeklyAvailability'], meta: { name: 'WeeklyAvailability' } }
    /**
     * Find zero or one WeeklyAvailability that matches the filter.
     * @param {WeeklyAvailabilityFindUniqueArgs} args - Arguments to find a WeeklyAvailability
     * @example
     * // Get one WeeklyAvailability
     * const weeklyAvailability = await prisma.weeklyAvailability.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WeeklyAvailabilityFindUniqueArgs>(args: SelectSubset<T, WeeklyAvailabilityFindUniqueArgs<ExtArgs>>): Prisma__WeeklyAvailabilityClient<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WeeklyAvailability that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WeeklyAvailabilityFindUniqueOrThrowArgs} args - Arguments to find a WeeklyAvailability
     * @example
     * // Get one WeeklyAvailability
     * const weeklyAvailability = await prisma.weeklyAvailability.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WeeklyAvailabilityFindUniqueOrThrowArgs>(args: SelectSubset<T, WeeklyAvailabilityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WeeklyAvailabilityClient<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WeeklyAvailability that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeeklyAvailabilityFindFirstArgs} args - Arguments to find a WeeklyAvailability
     * @example
     * // Get one WeeklyAvailability
     * const weeklyAvailability = await prisma.weeklyAvailability.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WeeklyAvailabilityFindFirstArgs>(args?: SelectSubset<T, WeeklyAvailabilityFindFirstArgs<ExtArgs>>): Prisma__WeeklyAvailabilityClient<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WeeklyAvailability that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeeklyAvailabilityFindFirstOrThrowArgs} args - Arguments to find a WeeklyAvailability
     * @example
     * // Get one WeeklyAvailability
     * const weeklyAvailability = await prisma.weeklyAvailability.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WeeklyAvailabilityFindFirstOrThrowArgs>(args?: SelectSubset<T, WeeklyAvailabilityFindFirstOrThrowArgs<ExtArgs>>): Prisma__WeeklyAvailabilityClient<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WeeklyAvailabilities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeeklyAvailabilityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WeeklyAvailabilities
     * const weeklyAvailabilities = await prisma.weeklyAvailability.findMany()
     * 
     * // Get first 10 WeeklyAvailabilities
     * const weeklyAvailabilities = await prisma.weeklyAvailability.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const weeklyAvailabilityWithIdOnly = await prisma.weeklyAvailability.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WeeklyAvailabilityFindManyArgs>(args?: SelectSubset<T, WeeklyAvailabilityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WeeklyAvailability.
     * @param {WeeklyAvailabilityCreateArgs} args - Arguments to create a WeeklyAvailability.
     * @example
     * // Create one WeeklyAvailability
     * const WeeklyAvailability = await prisma.weeklyAvailability.create({
     *   data: {
     *     // ... data to create a WeeklyAvailability
     *   }
     * })
     * 
     */
    create<T extends WeeklyAvailabilityCreateArgs>(args: SelectSubset<T, WeeklyAvailabilityCreateArgs<ExtArgs>>): Prisma__WeeklyAvailabilityClient<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WeeklyAvailabilities.
     * @param {WeeklyAvailabilityCreateManyArgs} args - Arguments to create many WeeklyAvailabilities.
     * @example
     * // Create many WeeklyAvailabilities
     * const weeklyAvailability = await prisma.weeklyAvailability.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WeeklyAvailabilityCreateManyArgs>(args?: SelectSubset<T, WeeklyAvailabilityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WeeklyAvailabilities and returns the data saved in the database.
     * @param {WeeklyAvailabilityCreateManyAndReturnArgs} args - Arguments to create many WeeklyAvailabilities.
     * @example
     * // Create many WeeklyAvailabilities
     * const weeklyAvailability = await prisma.weeklyAvailability.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WeeklyAvailabilities and only return the `id`
     * const weeklyAvailabilityWithIdOnly = await prisma.weeklyAvailability.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WeeklyAvailabilityCreateManyAndReturnArgs>(args?: SelectSubset<T, WeeklyAvailabilityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WeeklyAvailability.
     * @param {WeeklyAvailabilityDeleteArgs} args - Arguments to delete one WeeklyAvailability.
     * @example
     * // Delete one WeeklyAvailability
     * const WeeklyAvailability = await prisma.weeklyAvailability.delete({
     *   where: {
     *     // ... filter to delete one WeeklyAvailability
     *   }
     * })
     * 
     */
    delete<T extends WeeklyAvailabilityDeleteArgs>(args: SelectSubset<T, WeeklyAvailabilityDeleteArgs<ExtArgs>>): Prisma__WeeklyAvailabilityClient<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WeeklyAvailability.
     * @param {WeeklyAvailabilityUpdateArgs} args - Arguments to update one WeeklyAvailability.
     * @example
     * // Update one WeeklyAvailability
     * const weeklyAvailability = await prisma.weeklyAvailability.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WeeklyAvailabilityUpdateArgs>(args: SelectSubset<T, WeeklyAvailabilityUpdateArgs<ExtArgs>>): Prisma__WeeklyAvailabilityClient<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WeeklyAvailabilities.
     * @param {WeeklyAvailabilityDeleteManyArgs} args - Arguments to filter WeeklyAvailabilities to delete.
     * @example
     * // Delete a few WeeklyAvailabilities
     * const { count } = await prisma.weeklyAvailability.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WeeklyAvailabilityDeleteManyArgs>(args?: SelectSubset<T, WeeklyAvailabilityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WeeklyAvailabilities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeeklyAvailabilityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WeeklyAvailabilities
     * const weeklyAvailability = await prisma.weeklyAvailability.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WeeklyAvailabilityUpdateManyArgs>(args: SelectSubset<T, WeeklyAvailabilityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WeeklyAvailabilities and returns the data updated in the database.
     * @param {WeeklyAvailabilityUpdateManyAndReturnArgs} args - Arguments to update many WeeklyAvailabilities.
     * @example
     * // Update many WeeklyAvailabilities
     * const weeklyAvailability = await prisma.weeklyAvailability.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WeeklyAvailabilities and only return the `id`
     * const weeklyAvailabilityWithIdOnly = await prisma.weeklyAvailability.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WeeklyAvailabilityUpdateManyAndReturnArgs>(args: SelectSubset<T, WeeklyAvailabilityUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WeeklyAvailability.
     * @param {WeeklyAvailabilityUpsertArgs} args - Arguments to update or create a WeeklyAvailability.
     * @example
     * // Update or create a WeeklyAvailability
     * const weeklyAvailability = await prisma.weeklyAvailability.upsert({
     *   create: {
     *     // ... data to create a WeeklyAvailability
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WeeklyAvailability we want to update
     *   }
     * })
     */
    upsert<T extends WeeklyAvailabilityUpsertArgs>(args: SelectSubset<T, WeeklyAvailabilityUpsertArgs<ExtArgs>>): Prisma__WeeklyAvailabilityClient<$Result.GetResult<Prisma.$WeeklyAvailabilityPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WeeklyAvailabilities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeeklyAvailabilityCountArgs} args - Arguments to filter WeeklyAvailabilities to count.
     * @example
     * // Count the number of WeeklyAvailabilities
     * const count = await prisma.weeklyAvailability.count({
     *   where: {
     *     // ... the filter for the WeeklyAvailabilities we want to count
     *   }
     * })
    **/
    count<T extends WeeklyAvailabilityCountArgs>(
      args?: Subset<T, WeeklyAvailabilityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WeeklyAvailabilityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WeeklyAvailability.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeeklyAvailabilityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WeeklyAvailabilityAggregateArgs>(args: Subset<T, WeeklyAvailabilityAggregateArgs>): Prisma.PrismaPromise<GetWeeklyAvailabilityAggregateType<T>>

    /**
     * Group by WeeklyAvailability.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WeeklyAvailabilityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WeeklyAvailabilityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WeeklyAvailabilityGroupByArgs['orderBy'] }
        : { orderBy?: WeeklyAvailabilityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WeeklyAvailabilityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWeeklyAvailabilityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WeeklyAvailability model
   */
  readonly fields: WeeklyAvailabilityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WeeklyAvailability.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WeeklyAvailabilityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WeeklyAvailability model
   */
  interface WeeklyAvailabilityFieldRefs {
    readonly id: FieldRef<"WeeklyAvailability", 'String'>
    readonly dayOfWeek: FieldRef<"WeeklyAvailability", 'Int'>
    readonly enabled: FieldRef<"WeeklyAvailability", 'Boolean'>
    readonly startTime: FieldRef<"WeeklyAvailability", 'String'>
    readonly endTime: FieldRef<"WeeklyAvailability", 'String'>
  }
    

  // Custom InputTypes
  /**
   * WeeklyAvailability findUnique
   */
  export type WeeklyAvailabilityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * Filter, which WeeklyAvailability to fetch.
     */
    where: WeeklyAvailabilityWhereUniqueInput
  }

  /**
   * WeeklyAvailability findUniqueOrThrow
   */
  export type WeeklyAvailabilityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * Filter, which WeeklyAvailability to fetch.
     */
    where: WeeklyAvailabilityWhereUniqueInput
  }

  /**
   * WeeklyAvailability findFirst
   */
  export type WeeklyAvailabilityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * Filter, which WeeklyAvailability to fetch.
     */
    where?: WeeklyAvailabilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeeklyAvailabilities to fetch.
     */
    orderBy?: WeeklyAvailabilityOrderByWithRelationInput | WeeklyAvailabilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WeeklyAvailabilities.
     */
    cursor?: WeeklyAvailabilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeeklyAvailabilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeeklyAvailabilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WeeklyAvailabilities.
     */
    distinct?: WeeklyAvailabilityScalarFieldEnum | WeeklyAvailabilityScalarFieldEnum[]
  }

  /**
   * WeeklyAvailability findFirstOrThrow
   */
  export type WeeklyAvailabilityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * Filter, which WeeklyAvailability to fetch.
     */
    where?: WeeklyAvailabilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeeklyAvailabilities to fetch.
     */
    orderBy?: WeeklyAvailabilityOrderByWithRelationInput | WeeklyAvailabilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WeeklyAvailabilities.
     */
    cursor?: WeeklyAvailabilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeeklyAvailabilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeeklyAvailabilities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WeeklyAvailabilities.
     */
    distinct?: WeeklyAvailabilityScalarFieldEnum | WeeklyAvailabilityScalarFieldEnum[]
  }

  /**
   * WeeklyAvailability findMany
   */
  export type WeeklyAvailabilityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * Filter, which WeeklyAvailabilities to fetch.
     */
    where?: WeeklyAvailabilityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WeeklyAvailabilities to fetch.
     */
    orderBy?: WeeklyAvailabilityOrderByWithRelationInput | WeeklyAvailabilityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WeeklyAvailabilities.
     */
    cursor?: WeeklyAvailabilityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WeeklyAvailabilities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WeeklyAvailabilities.
     */
    skip?: number
    distinct?: WeeklyAvailabilityScalarFieldEnum | WeeklyAvailabilityScalarFieldEnum[]
  }

  /**
   * WeeklyAvailability create
   */
  export type WeeklyAvailabilityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * The data needed to create a WeeklyAvailability.
     */
    data: XOR<WeeklyAvailabilityCreateInput, WeeklyAvailabilityUncheckedCreateInput>
  }

  /**
   * WeeklyAvailability createMany
   */
  export type WeeklyAvailabilityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WeeklyAvailabilities.
     */
    data: WeeklyAvailabilityCreateManyInput | WeeklyAvailabilityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WeeklyAvailability createManyAndReturn
   */
  export type WeeklyAvailabilityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * The data used to create many WeeklyAvailabilities.
     */
    data: WeeklyAvailabilityCreateManyInput | WeeklyAvailabilityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WeeklyAvailability update
   */
  export type WeeklyAvailabilityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * The data needed to update a WeeklyAvailability.
     */
    data: XOR<WeeklyAvailabilityUpdateInput, WeeklyAvailabilityUncheckedUpdateInput>
    /**
     * Choose, which WeeklyAvailability to update.
     */
    where: WeeklyAvailabilityWhereUniqueInput
  }

  /**
   * WeeklyAvailability updateMany
   */
  export type WeeklyAvailabilityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WeeklyAvailabilities.
     */
    data: XOR<WeeklyAvailabilityUpdateManyMutationInput, WeeklyAvailabilityUncheckedUpdateManyInput>
    /**
     * Filter which WeeklyAvailabilities to update
     */
    where?: WeeklyAvailabilityWhereInput
    /**
     * Limit how many WeeklyAvailabilities to update.
     */
    limit?: number
  }

  /**
   * WeeklyAvailability updateManyAndReturn
   */
  export type WeeklyAvailabilityUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * The data used to update WeeklyAvailabilities.
     */
    data: XOR<WeeklyAvailabilityUpdateManyMutationInput, WeeklyAvailabilityUncheckedUpdateManyInput>
    /**
     * Filter which WeeklyAvailabilities to update
     */
    where?: WeeklyAvailabilityWhereInput
    /**
     * Limit how many WeeklyAvailabilities to update.
     */
    limit?: number
  }

  /**
   * WeeklyAvailability upsert
   */
  export type WeeklyAvailabilityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * The filter to search for the WeeklyAvailability to update in case it exists.
     */
    where: WeeklyAvailabilityWhereUniqueInput
    /**
     * In case the WeeklyAvailability found by the `where` argument doesn't exist, create a new WeeklyAvailability with this data.
     */
    create: XOR<WeeklyAvailabilityCreateInput, WeeklyAvailabilityUncheckedCreateInput>
    /**
     * In case the WeeklyAvailability was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WeeklyAvailabilityUpdateInput, WeeklyAvailabilityUncheckedUpdateInput>
  }

  /**
   * WeeklyAvailability delete
   */
  export type WeeklyAvailabilityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
    /**
     * Filter which WeeklyAvailability to delete.
     */
    where: WeeklyAvailabilityWhereUniqueInput
  }

  /**
   * WeeklyAvailability deleteMany
   */
  export type WeeklyAvailabilityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WeeklyAvailabilities to delete
     */
    where?: WeeklyAvailabilityWhereInput
    /**
     * Limit how many WeeklyAvailabilities to delete.
     */
    limit?: number
  }

  /**
   * WeeklyAvailability without action
   */
  export type WeeklyAvailabilityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WeeklyAvailability
     */
    select?: WeeklyAvailabilitySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WeeklyAvailability
     */
    omit?: WeeklyAvailabilityOmit<ExtArgs> | null
  }


  /**
   * Model DateOverride
   */

  export type AggregateDateOverride = {
    _count: DateOverrideCountAggregateOutputType | null
    _min: DateOverrideMinAggregateOutputType | null
    _max: DateOverrideMaxAggregateOutputType | null
  }

  export type DateOverrideMinAggregateOutputType = {
    id: string | null
    date: string | null
    isBlocked: boolean | null
    startTime: string | null
    endTime: string | null
    note: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DateOverrideMaxAggregateOutputType = {
    id: string | null
    date: string | null
    isBlocked: boolean | null
    startTime: string | null
    endTime: string | null
    note: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type DateOverrideCountAggregateOutputType = {
    id: number
    date: number
    isBlocked: number
    startTime: number
    endTime: number
    note: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type DateOverrideMinAggregateInputType = {
    id?: true
    date?: true
    isBlocked?: true
    startTime?: true
    endTime?: true
    note?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DateOverrideMaxAggregateInputType = {
    id?: true
    date?: true
    isBlocked?: true
    startTime?: true
    endTime?: true
    note?: true
    createdAt?: true
    updatedAt?: true
  }

  export type DateOverrideCountAggregateInputType = {
    id?: true
    date?: true
    isBlocked?: true
    startTime?: true
    endTime?: true
    note?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type DateOverrideAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DateOverride to aggregate.
     */
    where?: DateOverrideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DateOverrides to fetch.
     */
    orderBy?: DateOverrideOrderByWithRelationInput | DateOverrideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DateOverrideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DateOverrides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DateOverrides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DateOverrides
    **/
    _count?: true | DateOverrideCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DateOverrideMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DateOverrideMaxAggregateInputType
  }

  export type GetDateOverrideAggregateType<T extends DateOverrideAggregateArgs> = {
        [P in keyof T & keyof AggregateDateOverride]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDateOverride[P]>
      : GetScalarType<T[P], AggregateDateOverride[P]>
  }




  export type DateOverrideGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DateOverrideWhereInput
    orderBy?: DateOverrideOrderByWithAggregationInput | DateOverrideOrderByWithAggregationInput[]
    by: DateOverrideScalarFieldEnum[] | DateOverrideScalarFieldEnum
    having?: DateOverrideScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DateOverrideCountAggregateInputType | true
    _min?: DateOverrideMinAggregateInputType
    _max?: DateOverrideMaxAggregateInputType
  }

  export type DateOverrideGroupByOutputType = {
    id: string
    date: string
    isBlocked: boolean
    startTime: string | null
    endTime: string | null
    note: string | null
    createdAt: Date
    updatedAt: Date
    _count: DateOverrideCountAggregateOutputType | null
    _min: DateOverrideMinAggregateOutputType | null
    _max: DateOverrideMaxAggregateOutputType | null
  }

  type GetDateOverrideGroupByPayload<T extends DateOverrideGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DateOverrideGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DateOverrideGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DateOverrideGroupByOutputType[P]>
            : GetScalarType<T[P], DateOverrideGroupByOutputType[P]>
        }
      >
    >


  export type DateOverrideSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    isBlocked?: boolean
    startTime?: boolean
    endTime?: boolean
    note?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["dateOverride"]>

  export type DateOverrideSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    isBlocked?: boolean
    startTime?: boolean
    endTime?: boolean
    note?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["dateOverride"]>

  export type DateOverrideSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    isBlocked?: boolean
    startTime?: boolean
    endTime?: boolean
    note?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["dateOverride"]>

  export type DateOverrideSelectScalar = {
    id?: boolean
    date?: boolean
    isBlocked?: boolean
    startTime?: boolean
    endTime?: boolean
    note?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type DateOverrideOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "date" | "isBlocked" | "startTime" | "endTime" | "note" | "createdAt" | "updatedAt", ExtArgs["result"]["dateOverride"]>

  export type $DateOverridePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DateOverride"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      date: string
      isBlocked: boolean
      startTime: string | null
      endTime: string | null
      note: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["dateOverride"]>
    composites: {}
  }

  type DateOverrideGetPayload<S extends boolean | null | undefined | DateOverrideDefaultArgs> = $Result.GetResult<Prisma.$DateOverridePayload, S>

  type DateOverrideCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DateOverrideFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DateOverrideCountAggregateInputType | true
    }

  export interface DateOverrideDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DateOverride'], meta: { name: 'DateOverride' } }
    /**
     * Find zero or one DateOverride that matches the filter.
     * @param {DateOverrideFindUniqueArgs} args - Arguments to find a DateOverride
     * @example
     * // Get one DateOverride
     * const dateOverride = await prisma.dateOverride.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DateOverrideFindUniqueArgs>(args: SelectSubset<T, DateOverrideFindUniqueArgs<ExtArgs>>): Prisma__DateOverrideClient<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DateOverride that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DateOverrideFindUniqueOrThrowArgs} args - Arguments to find a DateOverride
     * @example
     * // Get one DateOverride
     * const dateOverride = await prisma.dateOverride.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DateOverrideFindUniqueOrThrowArgs>(args: SelectSubset<T, DateOverrideFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DateOverrideClient<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DateOverride that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DateOverrideFindFirstArgs} args - Arguments to find a DateOverride
     * @example
     * // Get one DateOverride
     * const dateOverride = await prisma.dateOverride.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DateOverrideFindFirstArgs>(args?: SelectSubset<T, DateOverrideFindFirstArgs<ExtArgs>>): Prisma__DateOverrideClient<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DateOverride that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DateOverrideFindFirstOrThrowArgs} args - Arguments to find a DateOverride
     * @example
     * // Get one DateOverride
     * const dateOverride = await prisma.dateOverride.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DateOverrideFindFirstOrThrowArgs>(args?: SelectSubset<T, DateOverrideFindFirstOrThrowArgs<ExtArgs>>): Prisma__DateOverrideClient<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DateOverrides that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DateOverrideFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DateOverrides
     * const dateOverrides = await prisma.dateOverride.findMany()
     * 
     * // Get first 10 DateOverrides
     * const dateOverrides = await prisma.dateOverride.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const dateOverrideWithIdOnly = await prisma.dateOverride.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DateOverrideFindManyArgs>(args?: SelectSubset<T, DateOverrideFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DateOverride.
     * @param {DateOverrideCreateArgs} args - Arguments to create a DateOverride.
     * @example
     * // Create one DateOverride
     * const DateOverride = await prisma.dateOverride.create({
     *   data: {
     *     // ... data to create a DateOverride
     *   }
     * })
     * 
     */
    create<T extends DateOverrideCreateArgs>(args: SelectSubset<T, DateOverrideCreateArgs<ExtArgs>>): Prisma__DateOverrideClient<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DateOverrides.
     * @param {DateOverrideCreateManyArgs} args - Arguments to create many DateOverrides.
     * @example
     * // Create many DateOverrides
     * const dateOverride = await prisma.dateOverride.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DateOverrideCreateManyArgs>(args?: SelectSubset<T, DateOverrideCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DateOverrides and returns the data saved in the database.
     * @param {DateOverrideCreateManyAndReturnArgs} args - Arguments to create many DateOverrides.
     * @example
     * // Create many DateOverrides
     * const dateOverride = await prisma.dateOverride.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DateOverrides and only return the `id`
     * const dateOverrideWithIdOnly = await prisma.dateOverride.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DateOverrideCreateManyAndReturnArgs>(args?: SelectSubset<T, DateOverrideCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DateOverride.
     * @param {DateOverrideDeleteArgs} args - Arguments to delete one DateOverride.
     * @example
     * // Delete one DateOverride
     * const DateOverride = await prisma.dateOverride.delete({
     *   where: {
     *     // ... filter to delete one DateOverride
     *   }
     * })
     * 
     */
    delete<T extends DateOverrideDeleteArgs>(args: SelectSubset<T, DateOverrideDeleteArgs<ExtArgs>>): Prisma__DateOverrideClient<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DateOverride.
     * @param {DateOverrideUpdateArgs} args - Arguments to update one DateOverride.
     * @example
     * // Update one DateOverride
     * const dateOverride = await prisma.dateOverride.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DateOverrideUpdateArgs>(args: SelectSubset<T, DateOverrideUpdateArgs<ExtArgs>>): Prisma__DateOverrideClient<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DateOverrides.
     * @param {DateOverrideDeleteManyArgs} args - Arguments to filter DateOverrides to delete.
     * @example
     * // Delete a few DateOverrides
     * const { count } = await prisma.dateOverride.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DateOverrideDeleteManyArgs>(args?: SelectSubset<T, DateOverrideDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DateOverrides.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DateOverrideUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DateOverrides
     * const dateOverride = await prisma.dateOverride.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DateOverrideUpdateManyArgs>(args: SelectSubset<T, DateOverrideUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DateOverrides and returns the data updated in the database.
     * @param {DateOverrideUpdateManyAndReturnArgs} args - Arguments to update many DateOverrides.
     * @example
     * // Update many DateOverrides
     * const dateOverride = await prisma.dateOverride.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DateOverrides and only return the `id`
     * const dateOverrideWithIdOnly = await prisma.dateOverride.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DateOverrideUpdateManyAndReturnArgs>(args: SelectSubset<T, DateOverrideUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DateOverride.
     * @param {DateOverrideUpsertArgs} args - Arguments to update or create a DateOverride.
     * @example
     * // Update or create a DateOverride
     * const dateOverride = await prisma.dateOverride.upsert({
     *   create: {
     *     // ... data to create a DateOverride
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DateOverride we want to update
     *   }
     * })
     */
    upsert<T extends DateOverrideUpsertArgs>(args: SelectSubset<T, DateOverrideUpsertArgs<ExtArgs>>): Prisma__DateOverrideClient<$Result.GetResult<Prisma.$DateOverridePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DateOverrides.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DateOverrideCountArgs} args - Arguments to filter DateOverrides to count.
     * @example
     * // Count the number of DateOverrides
     * const count = await prisma.dateOverride.count({
     *   where: {
     *     // ... the filter for the DateOverrides we want to count
     *   }
     * })
    **/
    count<T extends DateOverrideCountArgs>(
      args?: Subset<T, DateOverrideCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DateOverrideCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DateOverride.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DateOverrideAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DateOverrideAggregateArgs>(args: Subset<T, DateOverrideAggregateArgs>): Prisma.PrismaPromise<GetDateOverrideAggregateType<T>>

    /**
     * Group by DateOverride.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DateOverrideGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DateOverrideGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DateOverrideGroupByArgs['orderBy'] }
        : { orderBy?: DateOverrideGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DateOverrideGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDateOverrideGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DateOverride model
   */
  readonly fields: DateOverrideFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DateOverride.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DateOverrideClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DateOverride model
   */
  interface DateOverrideFieldRefs {
    readonly id: FieldRef<"DateOverride", 'String'>
    readonly date: FieldRef<"DateOverride", 'String'>
    readonly isBlocked: FieldRef<"DateOverride", 'Boolean'>
    readonly startTime: FieldRef<"DateOverride", 'String'>
    readonly endTime: FieldRef<"DateOverride", 'String'>
    readonly note: FieldRef<"DateOverride", 'String'>
    readonly createdAt: FieldRef<"DateOverride", 'DateTime'>
    readonly updatedAt: FieldRef<"DateOverride", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DateOverride findUnique
   */
  export type DateOverrideFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * Filter, which DateOverride to fetch.
     */
    where: DateOverrideWhereUniqueInput
  }

  /**
   * DateOverride findUniqueOrThrow
   */
  export type DateOverrideFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * Filter, which DateOverride to fetch.
     */
    where: DateOverrideWhereUniqueInput
  }

  /**
   * DateOverride findFirst
   */
  export type DateOverrideFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * Filter, which DateOverride to fetch.
     */
    where?: DateOverrideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DateOverrides to fetch.
     */
    orderBy?: DateOverrideOrderByWithRelationInput | DateOverrideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DateOverrides.
     */
    cursor?: DateOverrideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DateOverrides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DateOverrides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DateOverrides.
     */
    distinct?: DateOverrideScalarFieldEnum | DateOverrideScalarFieldEnum[]
  }

  /**
   * DateOverride findFirstOrThrow
   */
  export type DateOverrideFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * Filter, which DateOverride to fetch.
     */
    where?: DateOverrideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DateOverrides to fetch.
     */
    orderBy?: DateOverrideOrderByWithRelationInput | DateOverrideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DateOverrides.
     */
    cursor?: DateOverrideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DateOverrides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DateOverrides.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DateOverrides.
     */
    distinct?: DateOverrideScalarFieldEnum | DateOverrideScalarFieldEnum[]
  }

  /**
   * DateOverride findMany
   */
  export type DateOverrideFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * Filter, which DateOverrides to fetch.
     */
    where?: DateOverrideWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DateOverrides to fetch.
     */
    orderBy?: DateOverrideOrderByWithRelationInput | DateOverrideOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DateOverrides.
     */
    cursor?: DateOverrideWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DateOverrides from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DateOverrides.
     */
    skip?: number
    distinct?: DateOverrideScalarFieldEnum | DateOverrideScalarFieldEnum[]
  }

  /**
   * DateOverride create
   */
  export type DateOverrideCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * The data needed to create a DateOverride.
     */
    data: XOR<DateOverrideCreateInput, DateOverrideUncheckedCreateInput>
  }

  /**
   * DateOverride createMany
   */
  export type DateOverrideCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DateOverrides.
     */
    data: DateOverrideCreateManyInput | DateOverrideCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DateOverride createManyAndReturn
   */
  export type DateOverrideCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * The data used to create many DateOverrides.
     */
    data: DateOverrideCreateManyInput | DateOverrideCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DateOverride update
   */
  export type DateOverrideUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * The data needed to update a DateOverride.
     */
    data: XOR<DateOverrideUpdateInput, DateOverrideUncheckedUpdateInput>
    /**
     * Choose, which DateOverride to update.
     */
    where: DateOverrideWhereUniqueInput
  }

  /**
   * DateOverride updateMany
   */
  export type DateOverrideUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DateOverrides.
     */
    data: XOR<DateOverrideUpdateManyMutationInput, DateOverrideUncheckedUpdateManyInput>
    /**
     * Filter which DateOverrides to update
     */
    where?: DateOverrideWhereInput
    /**
     * Limit how many DateOverrides to update.
     */
    limit?: number
  }

  /**
   * DateOverride updateManyAndReturn
   */
  export type DateOverrideUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * The data used to update DateOverrides.
     */
    data: XOR<DateOverrideUpdateManyMutationInput, DateOverrideUncheckedUpdateManyInput>
    /**
     * Filter which DateOverrides to update
     */
    where?: DateOverrideWhereInput
    /**
     * Limit how many DateOverrides to update.
     */
    limit?: number
  }

  /**
   * DateOverride upsert
   */
  export type DateOverrideUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * The filter to search for the DateOverride to update in case it exists.
     */
    where: DateOverrideWhereUniqueInput
    /**
     * In case the DateOverride found by the `where` argument doesn't exist, create a new DateOverride with this data.
     */
    create: XOR<DateOverrideCreateInput, DateOverrideUncheckedCreateInput>
    /**
     * In case the DateOverride was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DateOverrideUpdateInput, DateOverrideUncheckedUpdateInput>
  }

  /**
   * DateOverride delete
   */
  export type DateOverrideDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
    /**
     * Filter which DateOverride to delete.
     */
    where: DateOverrideWhereUniqueInput
  }

  /**
   * DateOverride deleteMany
   */
  export type DateOverrideDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DateOverrides to delete
     */
    where?: DateOverrideWhereInput
    /**
     * Limit how many DateOverrides to delete.
     */
    limit?: number
  }

  /**
   * DateOverride without action
   */
  export type DateOverrideDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DateOverride
     */
    select?: DateOverrideSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DateOverride
     */
    omit?: DateOverrideOmit<ExtArgs> | null
  }


  /**
   * Model Booking
   */

  export type AggregateBooking = {
    _count: BookingCountAggregateOutputType | null
    _avg: BookingAvgAggregateOutputType | null
    _sum: BookingSumAggregateOutputType | null
    _min: BookingMinAggregateOutputType | null
    _max: BookingMaxAggregateOutputType | null
  }

  export type BookingAvgAggregateOutputType = {
    durationMinutes: number | null
    bufferBeforeMinutes: number | null
    bufferAfterMinutes: number | null
  }

  export type BookingSumAggregateOutputType = {
    durationMinutes: number | null
    bufferBeforeMinutes: number | null
    bufferAfterMinutes: number | null
  }

  export type BookingMinAggregateOutputType = {
    id: string | null
    referenceCode: string | null
    manageToken: string | null
    status: $Enums.BookingStatus | null
    packageId: string | null
    packageName: string | null
    packagePrice: string | null
    durationMinutes: number | null
    bufferBeforeMinutes: number | null
    bufferAfterMinutes: number | null
    startAt: Date | null
    endAt: Date | null
    timeZone: string | null
    clientName: string | null
    clientEmail: string | null
    clientPhone: string | null
    venueName: string | null
    venueAddress: string | null
    eventType: string | null
    notes: string | null
    declineReason: string | null
    googleEventId: string | null
    googleCalendarId: string | null
    reminder48SentAt: Date | null
    reminder24SentAt: Date | null
    approvedAt: Date | null
    declinedAt: Date | null
    cancelledAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BookingMaxAggregateOutputType = {
    id: string | null
    referenceCode: string | null
    manageToken: string | null
    status: $Enums.BookingStatus | null
    packageId: string | null
    packageName: string | null
    packagePrice: string | null
    durationMinutes: number | null
    bufferBeforeMinutes: number | null
    bufferAfterMinutes: number | null
    startAt: Date | null
    endAt: Date | null
    timeZone: string | null
    clientName: string | null
    clientEmail: string | null
    clientPhone: string | null
    venueName: string | null
    venueAddress: string | null
    eventType: string | null
    notes: string | null
    declineReason: string | null
    googleEventId: string | null
    googleCalendarId: string | null
    reminder48SentAt: Date | null
    reminder24SentAt: Date | null
    approvedAt: Date | null
    declinedAt: Date | null
    cancelledAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type BookingCountAggregateOutputType = {
    id: number
    referenceCode: number
    manageToken: number
    status: number
    packageId: number
    packageName: number
    packagePrice: number
    durationMinutes: number
    bufferBeforeMinutes: number
    bufferAfterMinutes: number
    startAt: number
    endAt: number
    timeZone: number
    clientName: number
    clientEmail: number
    clientPhone: number
    venueName: number
    venueAddress: number
    eventType: number
    notes: number
    declineReason: number
    googleEventId: number
    googleCalendarId: number
    reminder48SentAt: number
    reminder24SentAt: number
    approvedAt: number
    declinedAt: number
    cancelledAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type BookingAvgAggregateInputType = {
    durationMinutes?: true
    bufferBeforeMinutes?: true
    bufferAfterMinutes?: true
  }

  export type BookingSumAggregateInputType = {
    durationMinutes?: true
    bufferBeforeMinutes?: true
    bufferAfterMinutes?: true
  }

  export type BookingMinAggregateInputType = {
    id?: true
    referenceCode?: true
    manageToken?: true
    status?: true
    packageId?: true
    packageName?: true
    packagePrice?: true
    durationMinutes?: true
    bufferBeforeMinutes?: true
    bufferAfterMinutes?: true
    startAt?: true
    endAt?: true
    timeZone?: true
    clientName?: true
    clientEmail?: true
    clientPhone?: true
    venueName?: true
    venueAddress?: true
    eventType?: true
    notes?: true
    declineReason?: true
    googleEventId?: true
    googleCalendarId?: true
    reminder48SentAt?: true
    reminder24SentAt?: true
    approvedAt?: true
    declinedAt?: true
    cancelledAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BookingMaxAggregateInputType = {
    id?: true
    referenceCode?: true
    manageToken?: true
    status?: true
    packageId?: true
    packageName?: true
    packagePrice?: true
    durationMinutes?: true
    bufferBeforeMinutes?: true
    bufferAfterMinutes?: true
    startAt?: true
    endAt?: true
    timeZone?: true
    clientName?: true
    clientEmail?: true
    clientPhone?: true
    venueName?: true
    venueAddress?: true
    eventType?: true
    notes?: true
    declineReason?: true
    googleEventId?: true
    googleCalendarId?: true
    reminder48SentAt?: true
    reminder24SentAt?: true
    approvedAt?: true
    declinedAt?: true
    cancelledAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type BookingCountAggregateInputType = {
    id?: true
    referenceCode?: true
    manageToken?: true
    status?: true
    packageId?: true
    packageName?: true
    packagePrice?: true
    durationMinutes?: true
    bufferBeforeMinutes?: true
    bufferAfterMinutes?: true
    startAt?: true
    endAt?: true
    timeZone?: true
    clientName?: true
    clientEmail?: true
    clientPhone?: true
    venueName?: true
    venueAddress?: true
    eventType?: true
    notes?: true
    declineReason?: true
    googleEventId?: true
    googleCalendarId?: true
    reminder48SentAt?: true
    reminder24SentAt?: true
    approvedAt?: true
    declinedAt?: true
    cancelledAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type BookingAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Booking to aggregate.
     */
    where?: BookingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bookings to fetch.
     */
    orderBy?: BookingOrderByWithRelationInput | BookingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BookingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bookings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Bookings
    **/
    _count?: true | BookingCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BookingAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BookingSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BookingMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BookingMaxAggregateInputType
  }

  export type GetBookingAggregateType<T extends BookingAggregateArgs> = {
        [P in keyof T & keyof AggregateBooking]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBooking[P]>
      : GetScalarType<T[P], AggregateBooking[P]>
  }




  export type BookingGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BookingWhereInput
    orderBy?: BookingOrderByWithAggregationInput | BookingOrderByWithAggregationInput[]
    by: BookingScalarFieldEnum[] | BookingScalarFieldEnum
    having?: BookingScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BookingCountAggregateInputType | true
    _avg?: BookingAvgAggregateInputType
    _sum?: BookingSumAggregateInputType
    _min?: BookingMinAggregateInputType
    _max?: BookingMaxAggregateInputType
  }

  export type BookingGroupByOutputType = {
    id: string
    referenceCode: string
    manageToken: string
    status: $Enums.BookingStatus
    packageId: string
    packageName: string
    packagePrice: string | null
    durationMinutes: number
    bufferBeforeMinutes: number
    bufferAfterMinutes: number
    startAt: Date
    endAt: Date
    timeZone: string
    clientName: string
    clientEmail: string
    clientPhone: string
    venueName: string | null
    venueAddress: string
    eventType: string
    notes: string | null
    declineReason: string | null
    googleEventId: string | null
    googleCalendarId: string | null
    reminder48SentAt: Date | null
    reminder24SentAt: Date | null
    approvedAt: Date | null
    declinedAt: Date | null
    cancelledAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: BookingCountAggregateOutputType | null
    _avg: BookingAvgAggregateOutputType | null
    _sum: BookingSumAggregateOutputType | null
    _min: BookingMinAggregateOutputType | null
    _max: BookingMaxAggregateOutputType | null
  }

  type GetBookingGroupByPayload<T extends BookingGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BookingGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BookingGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BookingGroupByOutputType[P]>
            : GetScalarType<T[P], BookingGroupByOutputType[P]>
        }
      >
    >


  export type BookingSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    referenceCode?: boolean
    manageToken?: boolean
    status?: boolean
    packageId?: boolean
    packageName?: boolean
    packagePrice?: boolean
    durationMinutes?: boolean
    bufferBeforeMinutes?: boolean
    bufferAfterMinutes?: boolean
    startAt?: boolean
    endAt?: boolean
    timeZone?: boolean
    clientName?: boolean
    clientEmail?: boolean
    clientPhone?: boolean
    venueName?: boolean
    venueAddress?: boolean
    eventType?: boolean
    notes?: boolean
    declineReason?: boolean
    googleEventId?: boolean
    googleCalendarId?: boolean
    reminder48SentAt?: boolean
    reminder24SentAt?: boolean
    approvedAt?: boolean
    declinedAt?: boolean
    cancelledAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    package?: boolean | GigPackageDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["booking"]>

  export type BookingSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    referenceCode?: boolean
    manageToken?: boolean
    status?: boolean
    packageId?: boolean
    packageName?: boolean
    packagePrice?: boolean
    durationMinutes?: boolean
    bufferBeforeMinutes?: boolean
    bufferAfterMinutes?: boolean
    startAt?: boolean
    endAt?: boolean
    timeZone?: boolean
    clientName?: boolean
    clientEmail?: boolean
    clientPhone?: boolean
    venueName?: boolean
    venueAddress?: boolean
    eventType?: boolean
    notes?: boolean
    declineReason?: boolean
    googleEventId?: boolean
    googleCalendarId?: boolean
    reminder48SentAt?: boolean
    reminder24SentAt?: boolean
    approvedAt?: boolean
    declinedAt?: boolean
    cancelledAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    package?: boolean | GigPackageDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["booking"]>

  export type BookingSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    referenceCode?: boolean
    manageToken?: boolean
    status?: boolean
    packageId?: boolean
    packageName?: boolean
    packagePrice?: boolean
    durationMinutes?: boolean
    bufferBeforeMinutes?: boolean
    bufferAfterMinutes?: boolean
    startAt?: boolean
    endAt?: boolean
    timeZone?: boolean
    clientName?: boolean
    clientEmail?: boolean
    clientPhone?: boolean
    venueName?: boolean
    venueAddress?: boolean
    eventType?: boolean
    notes?: boolean
    declineReason?: boolean
    googleEventId?: boolean
    googleCalendarId?: boolean
    reminder48SentAt?: boolean
    reminder24SentAt?: boolean
    approvedAt?: boolean
    declinedAt?: boolean
    cancelledAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    package?: boolean | GigPackageDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["booking"]>

  export type BookingSelectScalar = {
    id?: boolean
    referenceCode?: boolean
    manageToken?: boolean
    status?: boolean
    packageId?: boolean
    packageName?: boolean
    packagePrice?: boolean
    durationMinutes?: boolean
    bufferBeforeMinutes?: boolean
    bufferAfterMinutes?: boolean
    startAt?: boolean
    endAt?: boolean
    timeZone?: boolean
    clientName?: boolean
    clientEmail?: boolean
    clientPhone?: boolean
    venueName?: boolean
    venueAddress?: boolean
    eventType?: boolean
    notes?: boolean
    declineReason?: boolean
    googleEventId?: boolean
    googleCalendarId?: boolean
    reminder48SentAt?: boolean
    reminder24SentAt?: boolean
    approvedAt?: boolean
    declinedAt?: boolean
    cancelledAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type BookingOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "referenceCode" | "manageToken" | "status" | "packageId" | "packageName" | "packagePrice" | "durationMinutes" | "bufferBeforeMinutes" | "bufferAfterMinutes" | "startAt" | "endAt" | "timeZone" | "clientName" | "clientEmail" | "clientPhone" | "venueName" | "venueAddress" | "eventType" | "notes" | "declineReason" | "googleEventId" | "googleCalendarId" | "reminder48SentAt" | "reminder24SentAt" | "approvedAt" | "declinedAt" | "cancelledAt" | "createdAt" | "updatedAt", ExtArgs["result"]["booking"]>
  export type BookingInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    package?: boolean | GigPackageDefaultArgs<ExtArgs>
  }
  export type BookingIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    package?: boolean | GigPackageDefaultArgs<ExtArgs>
  }
  export type BookingIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    package?: boolean | GigPackageDefaultArgs<ExtArgs>
  }

  export type $BookingPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Booking"
    objects: {
      package: Prisma.$GigPackagePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      referenceCode: string
      manageToken: string
      status: $Enums.BookingStatus
      packageId: string
      packageName: string
      packagePrice: string | null
      durationMinutes: number
      bufferBeforeMinutes: number
      bufferAfterMinutes: number
      startAt: Date
      endAt: Date
      timeZone: string
      clientName: string
      clientEmail: string
      clientPhone: string
      venueName: string | null
      venueAddress: string
      eventType: string
      notes: string | null
      declineReason: string | null
      googleEventId: string | null
      googleCalendarId: string | null
      reminder48SentAt: Date | null
      reminder24SentAt: Date | null
      approvedAt: Date | null
      declinedAt: Date | null
      cancelledAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["booking"]>
    composites: {}
  }

  type BookingGetPayload<S extends boolean | null | undefined | BookingDefaultArgs> = $Result.GetResult<Prisma.$BookingPayload, S>

  type BookingCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BookingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BookingCountAggregateInputType | true
    }

  export interface BookingDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Booking'], meta: { name: 'Booking' } }
    /**
     * Find zero or one Booking that matches the filter.
     * @param {BookingFindUniqueArgs} args - Arguments to find a Booking
     * @example
     * // Get one Booking
     * const booking = await prisma.booking.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BookingFindUniqueArgs>(args: SelectSubset<T, BookingFindUniqueArgs<ExtArgs>>): Prisma__BookingClient<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Booking that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BookingFindUniqueOrThrowArgs} args - Arguments to find a Booking
     * @example
     * // Get one Booking
     * const booking = await prisma.booking.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BookingFindUniqueOrThrowArgs>(args: SelectSubset<T, BookingFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BookingClient<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Booking that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingFindFirstArgs} args - Arguments to find a Booking
     * @example
     * // Get one Booking
     * const booking = await prisma.booking.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BookingFindFirstArgs>(args?: SelectSubset<T, BookingFindFirstArgs<ExtArgs>>): Prisma__BookingClient<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Booking that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingFindFirstOrThrowArgs} args - Arguments to find a Booking
     * @example
     * // Get one Booking
     * const booking = await prisma.booking.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BookingFindFirstOrThrowArgs>(args?: SelectSubset<T, BookingFindFirstOrThrowArgs<ExtArgs>>): Prisma__BookingClient<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Bookings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Bookings
     * const bookings = await prisma.booking.findMany()
     * 
     * // Get first 10 Bookings
     * const bookings = await prisma.booking.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const bookingWithIdOnly = await prisma.booking.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BookingFindManyArgs>(args?: SelectSubset<T, BookingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Booking.
     * @param {BookingCreateArgs} args - Arguments to create a Booking.
     * @example
     * // Create one Booking
     * const Booking = await prisma.booking.create({
     *   data: {
     *     // ... data to create a Booking
     *   }
     * })
     * 
     */
    create<T extends BookingCreateArgs>(args: SelectSubset<T, BookingCreateArgs<ExtArgs>>): Prisma__BookingClient<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Bookings.
     * @param {BookingCreateManyArgs} args - Arguments to create many Bookings.
     * @example
     * // Create many Bookings
     * const booking = await prisma.booking.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BookingCreateManyArgs>(args?: SelectSubset<T, BookingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Bookings and returns the data saved in the database.
     * @param {BookingCreateManyAndReturnArgs} args - Arguments to create many Bookings.
     * @example
     * // Create many Bookings
     * const booking = await prisma.booking.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Bookings and only return the `id`
     * const bookingWithIdOnly = await prisma.booking.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends BookingCreateManyAndReturnArgs>(args?: SelectSubset<T, BookingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Booking.
     * @param {BookingDeleteArgs} args - Arguments to delete one Booking.
     * @example
     * // Delete one Booking
     * const Booking = await prisma.booking.delete({
     *   where: {
     *     // ... filter to delete one Booking
     *   }
     * })
     * 
     */
    delete<T extends BookingDeleteArgs>(args: SelectSubset<T, BookingDeleteArgs<ExtArgs>>): Prisma__BookingClient<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Booking.
     * @param {BookingUpdateArgs} args - Arguments to update one Booking.
     * @example
     * // Update one Booking
     * const booking = await prisma.booking.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BookingUpdateArgs>(args: SelectSubset<T, BookingUpdateArgs<ExtArgs>>): Prisma__BookingClient<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Bookings.
     * @param {BookingDeleteManyArgs} args - Arguments to filter Bookings to delete.
     * @example
     * // Delete a few Bookings
     * const { count } = await prisma.booking.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BookingDeleteManyArgs>(args?: SelectSubset<T, BookingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Bookings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Bookings
     * const booking = await prisma.booking.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BookingUpdateManyArgs>(args: SelectSubset<T, BookingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Bookings and returns the data updated in the database.
     * @param {BookingUpdateManyAndReturnArgs} args - Arguments to update many Bookings.
     * @example
     * // Update many Bookings
     * const booking = await prisma.booking.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Bookings and only return the `id`
     * const bookingWithIdOnly = await prisma.booking.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends BookingUpdateManyAndReturnArgs>(args: SelectSubset<T, BookingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Booking.
     * @param {BookingUpsertArgs} args - Arguments to update or create a Booking.
     * @example
     * // Update or create a Booking
     * const booking = await prisma.booking.upsert({
     *   create: {
     *     // ... data to create a Booking
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Booking we want to update
     *   }
     * })
     */
    upsert<T extends BookingUpsertArgs>(args: SelectSubset<T, BookingUpsertArgs<ExtArgs>>): Prisma__BookingClient<$Result.GetResult<Prisma.$BookingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Bookings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingCountArgs} args - Arguments to filter Bookings to count.
     * @example
     * // Count the number of Bookings
     * const count = await prisma.booking.count({
     *   where: {
     *     // ... the filter for the Bookings we want to count
     *   }
     * })
    **/
    count<T extends BookingCountArgs>(
      args?: Subset<T, BookingCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BookingCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Booking.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BookingAggregateArgs>(args: Subset<T, BookingAggregateArgs>): Prisma.PrismaPromise<GetBookingAggregateType<T>>

    /**
     * Group by Booking.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BookingGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BookingGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BookingGroupByArgs['orderBy'] }
        : { orderBy?: BookingGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BookingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBookingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Booking model
   */
  readonly fields: BookingFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Booking.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BookingClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    package<T extends GigPackageDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GigPackageDefaultArgs<ExtArgs>>): Prisma__GigPackageClient<$Result.GetResult<Prisma.$GigPackagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Booking model
   */
  interface BookingFieldRefs {
    readonly id: FieldRef<"Booking", 'String'>
    readonly referenceCode: FieldRef<"Booking", 'String'>
    readonly manageToken: FieldRef<"Booking", 'String'>
    readonly status: FieldRef<"Booking", 'BookingStatus'>
    readonly packageId: FieldRef<"Booking", 'String'>
    readonly packageName: FieldRef<"Booking", 'String'>
    readonly packagePrice: FieldRef<"Booking", 'String'>
    readonly durationMinutes: FieldRef<"Booking", 'Int'>
    readonly bufferBeforeMinutes: FieldRef<"Booking", 'Int'>
    readonly bufferAfterMinutes: FieldRef<"Booking", 'Int'>
    readonly startAt: FieldRef<"Booking", 'DateTime'>
    readonly endAt: FieldRef<"Booking", 'DateTime'>
    readonly timeZone: FieldRef<"Booking", 'String'>
    readonly clientName: FieldRef<"Booking", 'String'>
    readonly clientEmail: FieldRef<"Booking", 'String'>
    readonly clientPhone: FieldRef<"Booking", 'String'>
    readonly venueName: FieldRef<"Booking", 'String'>
    readonly venueAddress: FieldRef<"Booking", 'String'>
    readonly eventType: FieldRef<"Booking", 'String'>
    readonly notes: FieldRef<"Booking", 'String'>
    readonly declineReason: FieldRef<"Booking", 'String'>
    readonly googleEventId: FieldRef<"Booking", 'String'>
    readonly googleCalendarId: FieldRef<"Booking", 'String'>
    readonly reminder48SentAt: FieldRef<"Booking", 'DateTime'>
    readonly reminder24SentAt: FieldRef<"Booking", 'DateTime'>
    readonly approvedAt: FieldRef<"Booking", 'DateTime'>
    readonly declinedAt: FieldRef<"Booking", 'DateTime'>
    readonly cancelledAt: FieldRef<"Booking", 'DateTime'>
    readonly createdAt: FieldRef<"Booking", 'DateTime'>
    readonly updatedAt: FieldRef<"Booking", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Booking findUnique
   */
  export type BookingFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
    /**
     * Filter, which Booking to fetch.
     */
    where: BookingWhereUniqueInput
  }

  /**
   * Booking findUniqueOrThrow
   */
  export type BookingFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
    /**
     * Filter, which Booking to fetch.
     */
    where: BookingWhereUniqueInput
  }

  /**
   * Booking findFirst
   */
  export type BookingFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
    /**
     * Filter, which Booking to fetch.
     */
    where?: BookingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bookings to fetch.
     */
    orderBy?: BookingOrderByWithRelationInput | BookingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Bookings.
     */
    cursor?: BookingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bookings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Bookings.
     */
    distinct?: BookingScalarFieldEnum | BookingScalarFieldEnum[]
  }

  /**
   * Booking findFirstOrThrow
   */
  export type BookingFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
    /**
     * Filter, which Booking to fetch.
     */
    where?: BookingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bookings to fetch.
     */
    orderBy?: BookingOrderByWithRelationInput | BookingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Bookings.
     */
    cursor?: BookingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bookings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Bookings.
     */
    distinct?: BookingScalarFieldEnum | BookingScalarFieldEnum[]
  }

  /**
   * Booking findMany
   */
  export type BookingFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
    /**
     * Filter, which Bookings to fetch.
     */
    where?: BookingWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Bookings to fetch.
     */
    orderBy?: BookingOrderByWithRelationInput | BookingOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Bookings.
     */
    cursor?: BookingWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Bookings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Bookings.
     */
    skip?: number
    distinct?: BookingScalarFieldEnum | BookingScalarFieldEnum[]
  }

  /**
   * Booking create
   */
  export type BookingCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
    /**
     * The data needed to create a Booking.
     */
    data: XOR<BookingCreateInput, BookingUncheckedCreateInput>
  }

  /**
   * Booking createMany
   */
  export type BookingCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Bookings.
     */
    data: BookingCreateManyInput | BookingCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Booking createManyAndReturn
   */
  export type BookingCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * The data used to create many Bookings.
     */
    data: BookingCreateManyInput | BookingCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Booking update
   */
  export type BookingUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
    /**
     * The data needed to update a Booking.
     */
    data: XOR<BookingUpdateInput, BookingUncheckedUpdateInput>
    /**
     * Choose, which Booking to update.
     */
    where: BookingWhereUniqueInput
  }

  /**
   * Booking updateMany
   */
  export type BookingUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Bookings.
     */
    data: XOR<BookingUpdateManyMutationInput, BookingUncheckedUpdateManyInput>
    /**
     * Filter which Bookings to update
     */
    where?: BookingWhereInput
    /**
     * Limit how many Bookings to update.
     */
    limit?: number
  }

  /**
   * Booking updateManyAndReturn
   */
  export type BookingUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * The data used to update Bookings.
     */
    data: XOR<BookingUpdateManyMutationInput, BookingUncheckedUpdateManyInput>
    /**
     * Filter which Bookings to update
     */
    where?: BookingWhereInput
    /**
     * Limit how many Bookings to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Booking upsert
   */
  export type BookingUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
    /**
     * The filter to search for the Booking to update in case it exists.
     */
    where: BookingWhereUniqueInput
    /**
     * In case the Booking found by the `where` argument doesn't exist, create a new Booking with this data.
     */
    create: XOR<BookingCreateInput, BookingUncheckedCreateInput>
    /**
     * In case the Booking was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BookingUpdateInput, BookingUncheckedUpdateInput>
  }

  /**
   * Booking delete
   */
  export type BookingDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
    /**
     * Filter which Booking to delete.
     */
    where: BookingWhereUniqueInput
  }

  /**
   * Booking deleteMany
   */
  export type BookingDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Bookings to delete
     */
    where?: BookingWhereInput
    /**
     * Limit how many Bookings to delete.
     */
    limit?: number
  }

  /**
   * Booking without action
   */
  export type BookingDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Booking
     */
    select?: BookingSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Booking
     */
    omit?: BookingOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BookingInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const GigPackageScalarFieldEnum: {
    id: 'id',
    slug: 'slug',
    code: 'code',
    name: 'name',
    description: 'description',
    priceLabel: 'priceLabel',
    durationMinutes: 'durationMinutes',
    features: 'features',
    active: 'active',
    sortOrder: 'sortOrder',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type GigPackageScalarFieldEnum = (typeof GigPackageScalarFieldEnum)[keyof typeof GigPackageScalarFieldEnum]


  export const BookingSettingsScalarFieldEnum: {
    id: 'id',
    timeZone: 'timeZone',
    whatsappNumber: 'whatsappNumber',
    serviceAreaNote: 'serviceAreaNote',
    bufferBeforeMinutes: 'bufferBeforeMinutes',
    bufferAfterMinutes: 'bufferAfterMinutes',
    minNoticeHours: 'minNoticeHours',
    maxAdvanceDays: 'maxAdvanceDays',
    cancelCutoffDays: 'cancelCutoffDays',
    slotIntervalMinutes: 'slotIntervalMinutes',
    readCalendarIds: 'readCalendarIds',
    writeCalendarId: 'writeCalendarId',
    googleAccountEmail: 'googleAccountEmail',
    googleRefreshToken: 'googleRefreshToken',
    updatedAt: 'updatedAt'
  };

  export type BookingSettingsScalarFieldEnum = (typeof BookingSettingsScalarFieldEnum)[keyof typeof BookingSettingsScalarFieldEnum]


  export const WeeklyAvailabilityScalarFieldEnum: {
    id: 'id',
    dayOfWeek: 'dayOfWeek',
    enabled: 'enabled',
    startTime: 'startTime',
    endTime: 'endTime'
  };

  export type WeeklyAvailabilityScalarFieldEnum = (typeof WeeklyAvailabilityScalarFieldEnum)[keyof typeof WeeklyAvailabilityScalarFieldEnum]


  export const DateOverrideScalarFieldEnum: {
    id: 'id',
    date: 'date',
    isBlocked: 'isBlocked',
    startTime: 'startTime',
    endTime: 'endTime',
    note: 'note',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type DateOverrideScalarFieldEnum = (typeof DateOverrideScalarFieldEnum)[keyof typeof DateOverrideScalarFieldEnum]


  export const BookingScalarFieldEnum: {
    id: 'id',
    referenceCode: 'referenceCode',
    manageToken: 'manageToken',
    status: 'status',
    packageId: 'packageId',
    packageName: 'packageName',
    packagePrice: 'packagePrice',
    durationMinutes: 'durationMinutes',
    bufferBeforeMinutes: 'bufferBeforeMinutes',
    bufferAfterMinutes: 'bufferAfterMinutes',
    startAt: 'startAt',
    endAt: 'endAt',
    timeZone: 'timeZone',
    clientName: 'clientName',
    clientEmail: 'clientEmail',
    clientPhone: 'clientPhone',
    venueName: 'venueName',
    venueAddress: 'venueAddress',
    eventType: 'eventType',
    notes: 'notes',
    declineReason: 'declineReason',
    googleEventId: 'googleEventId',
    googleCalendarId: 'googleCalendarId',
    reminder48SentAt: 'reminder48SentAt',
    reminder24SentAt: 'reminder24SentAt',
    approvedAt: 'approvedAt',
    declinedAt: 'declinedAt',
    cancelledAt: 'cancelledAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type BookingScalarFieldEnum = (typeof BookingScalarFieldEnum)[keyof typeof BookingScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'BookingStatus'
   */
  export type EnumBookingStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BookingStatus'>
    


  /**
   * Reference to a field of type 'BookingStatus[]'
   */
  export type ListEnumBookingStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BookingStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type GigPackageWhereInput = {
    AND?: GigPackageWhereInput | GigPackageWhereInput[]
    OR?: GigPackageWhereInput[]
    NOT?: GigPackageWhereInput | GigPackageWhereInput[]
    id?: StringFilter<"GigPackage"> | string
    slug?: StringFilter<"GigPackage"> | string
    code?: StringFilter<"GigPackage"> | string
    name?: StringFilter<"GigPackage"> | string
    description?: StringFilter<"GigPackage"> | string
    priceLabel?: StringNullableFilter<"GigPackage"> | string | null
    durationMinutes?: IntFilter<"GigPackage"> | number
    features?: StringNullableListFilter<"GigPackage">
    active?: BoolFilter<"GigPackage"> | boolean
    sortOrder?: IntFilter<"GigPackage"> | number
    createdAt?: DateTimeFilter<"GigPackage"> | Date | string
    updatedAt?: DateTimeFilter<"GigPackage"> | Date | string
    bookings?: BookingListRelationFilter
  }

  export type GigPackageOrderByWithRelationInput = {
    id?: SortOrder
    slug?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    priceLabel?: SortOrderInput | SortOrder
    durationMinutes?: SortOrder
    features?: SortOrder
    active?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    bookings?: BookingOrderByRelationAggregateInput
  }

  export type GigPackageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    slug?: string
    AND?: GigPackageWhereInput | GigPackageWhereInput[]
    OR?: GigPackageWhereInput[]
    NOT?: GigPackageWhereInput | GigPackageWhereInput[]
    code?: StringFilter<"GigPackage"> | string
    name?: StringFilter<"GigPackage"> | string
    description?: StringFilter<"GigPackage"> | string
    priceLabel?: StringNullableFilter<"GigPackage"> | string | null
    durationMinutes?: IntFilter<"GigPackage"> | number
    features?: StringNullableListFilter<"GigPackage">
    active?: BoolFilter<"GigPackage"> | boolean
    sortOrder?: IntFilter<"GigPackage"> | number
    createdAt?: DateTimeFilter<"GigPackage"> | Date | string
    updatedAt?: DateTimeFilter<"GigPackage"> | Date | string
    bookings?: BookingListRelationFilter
  }, "id" | "slug">

  export type GigPackageOrderByWithAggregationInput = {
    id?: SortOrder
    slug?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    priceLabel?: SortOrderInput | SortOrder
    durationMinutes?: SortOrder
    features?: SortOrder
    active?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: GigPackageCountOrderByAggregateInput
    _avg?: GigPackageAvgOrderByAggregateInput
    _max?: GigPackageMaxOrderByAggregateInput
    _min?: GigPackageMinOrderByAggregateInput
    _sum?: GigPackageSumOrderByAggregateInput
  }

  export type GigPackageScalarWhereWithAggregatesInput = {
    AND?: GigPackageScalarWhereWithAggregatesInput | GigPackageScalarWhereWithAggregatesInput[]
    OR?: GigPackageScalarWhereWithAggregatesInput[]
    NOT?: GigPackageScalarWhereWithAggregatesInput | GigPackageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GigPackage"> | string
    slug?: StringWithAggregatesFilter<"GigPackage"> | string
    code?: StringWithAggregatesFilter<"GigPackage"> | string
    name?: StringWithAggregatesFilter<"GigPackage"> | string
    description?: StringWithAggregatesFilter<"GigPackage"> | string
    priceLabel?: StringNullableWithAggregatesFilter<"GigPackage"> | string | null
    durationMinutes?: IntWithAggregatesFilter<"GigPackage"> | number
    features?: StringNullableListFilter<"GigPackage">
    active?: BoolWithAggregatesFilter<"GigPackage"> | boolean
    sortOrder?: IntWithAggregatesFilter<"GigPackage"> | number
    createdAt?: DateTimeWithAggregatesFilter<"GigPackage"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"GigPackage"> | Date | string
  }

  export type BookingSettingsWhereInput = {
    AND?: BookingSettingsWhereInput | BookingSettingsWhereInput[]
    OR?: BookingSettingsWhereInput[]
    NOT?: BookingSettingsWhereInput | BookingSettingsWhereInput[]
    id?: StringFilter<"BookingSettings"> | string
    timeZone?: StringFilter<"BookingSettings"> | string
    whatsappNumber?: StringFilter<"BookingSettings"> | string
    serviceAreaNote?: StringFilter<"BookingSettings"> | string
    bufferBeforeMinutes?: IntFilter<"BookingSettings"> | number
    bufferAfterMinutes?: IntFilter<"BookingSettings"> | number
    minNoticeHours?: IntFilter<"BookingSettings"> | number
    maxAdvanceDays?: IntFilter<"BookingSettings"> | number
    cancelCutoffDays?: IntFilter<"BookingSettings"> | number
    slotIntervalMinutes?: IntFilter<"BookingSettings"> | number
    readCalendarIds?: StringNullableListFilter<"BookingSettings">
    writeCalendarId?: StringNullableFilter<"BookingSettings"> | string | null
    googleAccountEmail?: StringNullableFilter<"BookingSettings"> | string | null
    googleRefreshToken?: StringNullableFilter<"BookingSettings"> | string | null
    updatedAt?: DateTimeFilter<"BookingSettings"> | Date | string
  }

  export type BookingSettingsOrderByWithRelationInput = {
    id?: SortOrder
    timeZone?: SortOrder
    whatsappNumber?: SortOrder
    serviceAreaNote?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    minNoticeHours?: SortOrder
    maxAdvanceDays?: SortOrder
    cancelCutoffDays?: SortOrder
    slotIntervalMinutes?: SortOrder
    readCalendarIds?: SortOrder
    writeCalendarId?: SortOrderInput | SortOrder
    googleAccountEmail?: SortOrderInput | SortOrder
    googleRefreshToken?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
  }

  export type BookingSettingsWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: BookingSettingsWhereInput | BookingSettingsWhereInput[]
    OR?: BookingSettingsWhereInput[]
    NOT?: BookingSettingsWhereInput | BookingSettingsWhereInput[]
    timeZone?: StringFilter<"BookingSettings"> | string
    whatsappNumber?: StringFilter<"BookingSettings"> | string
    serviceAreaNote?: StringFilter<"BookingSettings"> | string
    bufferBeforeMinutes?: IntFilter<"BookingSettings"> | number
    bufferAfterMinutes?: IntFilter<"BookingSettings"> | number
    minNoticeHours?: IntFilter<"BookingSettings"> | number
    maxAdvanceDays?: IntFilter<"BookingSettings"> | number
    cancelCutoffDays?: IntFilter<"BookingSettings"> | number
    slotIntervalMinutes?: IntFilter<"BookingSettings"> | number
    readCalendarIds?: StringNullableListFilter<"BookingSettings">
    writeCalendarId?: StringNullableFilter<"BookingSettings"> | string | null
    googleAccountEmail?: StringNullableFilter<"BookingSettings"> | string | null
    googleRefreshToken?: StringNullableFilter<"BookingSettings"> | string | null
    updatedAt?: DateTimeFilter<"BookingSettings"> | Date | string
  }, "id">

  export type BookingSettingsOrderByWithAggregationInput = {
    id?: SortOrder
    timeZone?: SortOrder
    whatsappNumber?: SortOrder
    serviceAreaNote?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    minNoticeHours?: SortOrder
    maxAdvanceDays?: SortOrder
    cancelCutoffDays?: SortOrder
    slotIntervalMinutes?: SortOrder
    readCalendarIds?: SortOrder
    writeCalendarId?: SortOrderInput | SortOrder
    googleAccountEmail?: SortOrderInput | SortOrder
    googleRefreshToken?: SortOrderInput | SortOrder
    updatedAt?: SortOrder
    _count?: BookingSettingsCountOrderByAggregateInput
    _avg?: BookingSettingsAvgOrderByAggregateInput
    _max?: BookingSettingsMaxOrderByAggregateInput
    _min?: BookingSettingsMinOrderByAggregateInput
    _sum?: BookingSettingsSumOrderByAggregateInput
  }

  export type BookingSettingsScalarWhereWithAggregatesInput = {
    AND?: BookingSettingsScalarWhereWithAggregatesInput | BookingSettingsScalarWhereWithAggregatesInput[]
    OR?: BookingSettingsScalarWhereWithAggregatesInput[]
    NOT?: BookingSettingsScalarWhereWithAggregatesInput | BookingSettingsScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"BookingSettings"> | string
    timeZone?: StringWithAggregatesFilter<"BookingSettings"> | string
    whatsappNumber?: StringWithAggregatesFilter<"BookingSettings"> | string
    serviceAreaNote?: StringWithAggregatesFilter<"BookingSettings"> | string
    bufferBeforeMinutes?: IntWithAggregatesFilter<"BookingSettings"> | number
    bufferAfterMinutes?: IntWithAggregatesFilter<"BookingSettings"> | number
    minNoticeHours?: IntWithAggregatesFilter<"BookingSettings"> | number
    maxAdvanceDays?: IntWithAggregatesFilter<"BookingSettings"> | number
    cancelCutoffDays?: IntWithAggregatesFilter<"BookingSettings"> | number
    slotIntervalMinutes?: IntWithAggregatesFilter<"BookingSettings"> | number
    readCalendarIds?: StringNullableListFilter<"BookingSettings">
    writeCalendarId?: StringNullableWithAggregatesFilter<"BookingSettings"> | string | null
    googleAccountEmail?: StringNullableWithAggregatesFilter<"BookingSettings"> | string | null
    googleRefreshToken?: StringNullableWithAggregatesFilter<"BookingSettings"> | string | null
    updatedAt?: DateTimeWithAggregatesFilter<"BookingSettings"> | Date | string
  }

  export type WeeklyAvailabilityWhereInput = {
    AND?: WeeklyAvailabilityWhereInput | WeeklyAvailabilityWhereInput[]
    OR?: WeeklyAvailabilityWhereInput[]
    NOT?: WeeklyAvailabilityWhereInput | WeeklyAvailabilityWhereInput[]
    id?: StringFilter<"WeeklyAvailability"> | string
    dayOfWeek?: IntFilter<"WeeklyAvailability"> | number
    enabled?: BoolFilter<"WeeklyAvailability"> | boolean
    startTime?: StringFilter<"WeeklyAvailability"> | string
    endTime?: StringFilter<"WeeklyAvailability"> | string
  }

  export type WeeklyAvailabilityOrderByWithRelationInput = {
    id?: SortOrder
    dayOfWeek?: SortOrder
    enabled?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
  }

  export type WeeklyAvailabilityWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    dayOfWeek?: number
    AND?: WeeklyAvailabilityWhereInput | WeeklyAvailabilityWhereInput[]
    OR?: WeeklyAvailabilityWhereInput[]
    NOT?: WeeklyAvailabilityWhereInput | WeeklyAvailabilityWhereInput[]
    enabled?: BoolFilter<"WeeklyAvailability"> | boolean
    startTime?: StringFilter<"WeeklyAvailability"> | string
    endTime?: StringFilter<"WeeklyAvailability"> | string
  }, "id" | "dayOfWeek">

  export type WeeklyAvailabilityOrderByWithAggregationInput = {
    id?: SortOrder
    dayOfWeek?: SortOrder
    enabled?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    _count?: WeeklyAvailabilityCountOrderByAggregateInput
    _avg?: WeeklyAvailabilityAvgOrderByAggregateInput
    _max?: WeeklyAvailabilityMaxOrderByAggregateInput
    _min?: WeeklyAvailabilityMinOrderByAggregateInput
    _sum?: WeeklyAvailabilitySumOrderByAggregateInput
  }

  export type WeeklyAvailabilityScalarWhereWithAggregatesInput = {
    AND?: WeeklyAvailabilityScalarWhereWithAggregatesInput | WeeklyAvailabilityScalarWhereWithAggregatesInput[]
    OR?: WeeklyAvailabilityScalarWhereWithAggregatesInput[]
    NOT?: WeeklyAvailabilityScalarWhereWithAggregatesInput | WeeklyAvailabilityScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"WeeklyAvailability"> | string
    dayOfWeek?: IntWithAggregatesFilter<"WeeklyAvailability"> | number
    enabled?: BoolWithAggregatesFilter<"WeeklyAvailability"> | boolean
    startTime?: StringWithAggregatesFilter<"WeeklyAvailability"> | string
    endTime?: StringWithAggregatesFilter<"WeeklyAvailability"> | string
  }

  export type DateOverrideWhereInput = {
    AND?: DateOverrideWhereInput | DateOverrideWhereInput[]
    OR?: DateOverrideWhereInput[]
    NOT?: DateOverrideWhereInput | DateOverrideWhereInput[]
    id?: StringFilter<"DateOverride"> | string
    date?: StringFilter<"DateOverride"> | string
    isBlocked?: BoolFilter<"DateOverride"> | boolean
    startTime?: StringNullableFilter<"DateOverride"> | string | null
    endTime?: StringNullableFilter<"DateOverride"> | string | null
    note?: StringNullableFilter<"DateOverride"> | string | null
    createdAt?: DateTimeFilter<"DateOverride"> | Date | string
    updatedAt?: DateTimeFilter<"DateOverride"> | Date | string
  }

  export type DateOverrideOrderByWithRelationInput = {
    id?: SortOrder
    date?: SortOrder
    isBlocked?: SortOrder
    startTime?: SortOrderInput | SortOrder
    endTime?: SortOrderInput | SortOrder
    note?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DateOverrideWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    date?: string
    AND?: DateOverrideWhereInput | DateOverrideWhereInput[]
    OR?: DateOverrideWhereInput[]
    NOT?: DateOverrideWhereInput | DateOverrideWhereInput[]
    isBlocked?: BoolFilter<"DateOverride"> | boolean
    startTime?: StringNullableFilter<"DateOverride"> | string | null
    endTime?: StringNullableFilter<"DateOverride"> | string | null
    note?: StringNullableFilter<"DateOverride"> | string | null
    createdAt?: DateTimeFilter<"DateOverride"> | Date | string
    updatedAt?: DateTimeFilter<"DateOverride"> | Date | string
  }, "id" | "date">

  export type DateOverrideOrderByWithAggregationInput = {
    id?: SortOrder
    date?: SortOrder
    isBlocked?: SortOrder
    startTime?: SortOrderInput | SortOrder
    endTime?: SortOrderInput | SortOrder
    note?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: DateOverrideCountOrderByAggregateInput
    _max?: DateOverrideMaxOrderByAggregateInput
    _min?: DateOverrideMinOrderByAggregateInput
  }

  export type DateOverrideScalarWhereWithAggregatesInput = {
    AND?: DateOverrideScalarWhereWithAggregatesInput | DateOverrideScalarWhereWithAggregatesInput[]
    OR?: DateOverrideScalarWhereWithAggregatesInput[]
    NOT?: DateOverrideScalarWhereWithAggregatesInput | DateOverrideScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DateOverride"> | string
    date?: StringWithAggregatesFilter<"DateOverride"> | string
    isBlocked?: BoolWithAggregatesFilter<"DateOverride"> | boolean
    startTime?: StringNullableWithAggregatesFilter<"DateOverride"> | string | null
    endTime?: StringNullableWithAggregatesFilter<"DateOverride"> | string | null
    note?: StringNullableWithAggregatesFilter<"DateOverride"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"DateOverride"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"DateOverride"> | Date | string
  }

  export type BookingWhereInput = {
    AND?: BookingWhereInput | BookingWhereInput[]
    OR?: BookingWhereInput[]
    NOT?: BookingWhereInput | BookingWhereInput[]
    id?: StringFilter<"Booking"> | string
    referenceCode?: StringFilter<"Booking"> | string
    manageToken?: StringFilter<"Booking"> | string
    status?: EnumBookingStatusFilter<"Booking"> | $Enums.BookingStatus
    packageId?: StringFilter<"Booking"> | string
    packageName?: StringFilter<"Booking"> | string
    packagePrice?: StringNullableFilter<"Booking"> | string | null
    durationMinutes?: IntFilter<"Booking"> | number
    bufferBeforeMinutes?: IntFilter<"Booking"> | number
    bufferAfterMinutes?: IntFilter<"Booking"> | number
    startAt?: DateTimeFilter<"Booking"> | Date | string
    endAt?: DateTimeFilter<"Booking"> | Date | string
    timeZone?: StringFilter<"Booking"> | string
    clientName?: StringFilter<"Booking"> | string
    clientEmail?: StringFilter<"Booking"> | string
    clientPhone?: StringFilter<"Booking"> | string
    venueName?: StringNullableFilter<"Booking"> | string | null
    venueAddress?: StringFilter<"Booking"> | string
    eventType?: StringFilter<"Booking"> | string
    notes?: StringNullableFilter<"Booking"> | string | null
    declineReason?: StringNullableFilter<"Booking"> | string | null
    googleEventId?: StringNullableFilter<"Booking"> | string | null
    googleCalendarId?: StringNullableFilter<"Booking"> | string | null
    reminder48SentAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    reminder24SentAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    approvedAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    declinedAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    cancelledAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    createdAt?: DateTimeFilter<"Booking"> | Date | string
    updatedAt?: DateTimeFilter<"Booking"> | Date | string
    package?: XOR<GigPackageScalarRelationFilter, GigPackageWhereInput>
  }

  export type BookingOrderByWithRelationInput = {
    id?: SortOrder
    referenceCode?: SortOrder
    manageToken?: SortOrder
    status?: SortOrder
    packageId?: SortOrder
    packageName?: SortOrder
    packagePrice?: SortOrderInput | SortOrder
    durationMinutes?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    startAt?: SortOrder
    endAt?: SortOrder
    timeZone?: SortOrder
    clientName?: SortOrder
    clientEmail?: SortOrder
    clientPhone?: SortOrder
    venueName?: SortOrderInput | SortOrder
    venueAddress?: SortOrder
    eventType?: SortOrder
    notes?: SortOrderInput | SortOrder
    declineReason?: SortOrderInput | SortOrder
    googleEventId?: SortOrderInput | SortOrder
    googleCalendarId?: SortOrderInput | SortOrder
    reminder48SentAt?: SortOrderInput | SortOrder
    reminder24SentAt?: SortOrderInput | SortOrder
    approvedAt?: SortOrderInput | SortOrder
    declinedAt?: SortOrderInput | SortOrder
    cancelledAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    package?: GigPackageOrderByWithRelationInput
  }

  export type BookingWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    referenceCode?: string
    manageToken?: string
    AND?: BookingWhereInput | BookingWhereInput[]
    OR?: BookingWhereInput[]
    NOT?: BookingWhereInput | BookingWhereInput[]
    status?: EnumBookingStatusFilter<"Booking"> | $Enums.BookingStatus
    packageId?: StringFilter<"Booking"> | string
    packageName?: StringFilter<"Booking"> | string
    packagePrice?: StringNullableFilter<"Booking"> | string | null
    durationMinutes?: IntFilter<"Booking"> | number
    bufferBeforeMinutes?: IntFilter<"Booking"> | number
    bufferAfterMinutes?: IntFilter<"Booking"> | number
    startAt?: DateTimeFilter<"Booking"> | Date | string
    endAt?: DateTimeFilter<"Booking"> | Date | string
    timeZone?: StringFilter<"Booking"> | string
    clientName?: StringFilter<"Booking"> | string
    clientEmail?: StringFilter<"Booking"> | string
    clientPhone?: StringFilter<"Booking"> | string
    venueName?: StringNullableFilter<"Booking"> | string | null
    venueAddress?: StringFilter<"Booking"> | string
    eventType?: StringFilter<"Booking"> | string
    notes?: StringNullableFilter<"Booking"> | string | null
    declineReason?: StringNullableFilter<"Booking"> | string | null
    googleEventId?: StringNullableFilter<"Booking"> | string | null
    googleCalendarId?: StringNullableFilter<"Booking"> | string | null
    reminder48SentAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    reminder24SentAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    approvedAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    declinedAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    cancelledAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    createdAt?: DateTimeFilter<"Booking"> | Date | string
    updatedAt?: DateTimeFilter<"Booking"> | Date | string
    package?: XOR<GigPackageScalarRelationFilter, GigPackageWhereInput>
  }, "id" | "referenceCode" | "manageToken">

  export type BookingOrderByWithAggregationInput = {
    id?: SortOrder
    referenceCode?: SortOrder
    manageToken?: SortOrder
    status?: SortOrder
    packageId?: SortOrder
    packageName?: SortOrder
    packagePrice?: SortOrderInput | SortOrder
    durationMinutes?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    startAt?: SortOrder
    endAt?: SortOrder
    timeZone?: SortOrder
    clientName?: SortOrder
    clientEmail?: SortOrder
    clientPhone?: SortOrder
    venueName?: SortOrderInput | SortOrder
    venueAddress?: SortOrder
    eventType?: SortOrder
    notes?: SortOrderInput | SortOrder
    declineReason?: SortOrderInput | SortOrder
    googleEventId?: SortOrderInput | SortOrder
    googleCalendarId?: SortOrderInput | SortOrder
    reminder48SentAt?: SortOrderInput | SortOrder
    reminder24SentAt?: SortOrderInput | SortOrder
    approvedAt?: SortOrderInput | SortOrder
    declinedAt?: SortOrderInput | SortOrder
    cancelledAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: BookingCountOrderByAggregateInput
    _avg?: BookingAvgOrderByAggregateInput
    _max?: BookingMaxOrderByAggregateInput
    _min?: BookingMinOrderByAggregateInput
    _sum?: BookingSumOrderByAggregateInput
  }

  export type BookingScalarWhereWithAggregatesInput = {
    AND?: BookingScalarWhereWithAggregatesInput | BookingScalarWhereWithAggregatesInput[]
    OR?: BookingScalarWhereWithAggregatesInput[]
    NOT?: BookingScalarWhereWithAggregatesInput | BookingScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Booking"> | string
    referenceCode?: StringWithAggregatesFilter<"Booking"> | string
    manageToken?: StringWithAggregatesFilter<"Booking"> | string
    status?: EnumBookingStatusWithAggregatesFilter<"Booking"> | $Enums.BookingStatus
    packageId?: StringWithAggregatesFilter<"Booking"> | string
    packageName?: StringWithAggregatesFilter<"Booking"> | string
    packagePrice?: StringNullableWithAggregatesFilter<"Booking"> | string | null
    durationMinutes?: IntWithAggregatesFilter<"Booking"> | number
    bufferBeforeMinutes?: IntWithAggregatesFilter<"Booking"> | number
    bufferAfterMinutes?: IntWithAggregatesFilter<"Booking"> | number
    startAt?: DateTimeWithAggregatesFilter<"Booking"> | Date | string
    endAt?: DateTimeWithAggregatesFilter<"Booking"> | Date | string
    timeZone?: StringWithAggregatesFilter<"Booking"> | string
    clientName?: StringWithAggregatesFilter<"Booking"> | string
    clientEmail?: StringWithAggregatesFilter<"Booking"> | string
    clientPhone?: StringWithAggregatesFilter<"Booking"> | string
    venueName?: StringNullableWithAggregatesFilter<"Booking"> | string | null
    venueAddress?: StringWithAggregatesFilter<"Booking"> | string
    eventType?: StringWithAggregatesFilter<"Booking"> | string
    notes?: StringNullableWithAggregatesFilter<"Booking"> | string | null
    declineReason?: StringNullableWithAggregatesFilter<"Booking"> | string | null
    googleEventId?: StringNullableWithAggregatesFilter<"Booking"> | string | null
    googleCalendarId?: StringNullableWithAggregatesFilter<"Booking"> | string | null
    reminder48SentAt?: DateTimeNullableWithAggregatesFilter<"Booking"> | Date | string | null
    reminder24SentAt?: DateTimeNullableWithAggregatesFilter<"Booking"> | Date | string | null
    approvedAt?: DateTimeNullableWithAggregatesFilter<"Booking"> | Date | string | null
    declinedAt?: DateTimeNullableWithAggregatesFilter<"Booking"> | Date | string | null
    cancelledAt?: DateTimeNullableWithAggregatesFilter<"Booking"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Booking"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Booking"> | Date | string
  }

  export type GigPackageCreateInput = {
    id?: string
    slug: string
    code: string
    name: string
    description: string
    priceLabel?: string | null
    durationMinutes: number
    features?: GigPackageCreatefeaturesInput | string[]
    active?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    bookings?: BookingCreateNestedManyWithoutPackageInput
  }

  export type GigPackageUncheckedCreateInput = {
    id?: string
    slug: string
    code: string
    name: string
    description: string
    priceLabel?: string | null
    durationMinutes: number
    features?: GigPackageCreatefeaturesInput | string[]
    active?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
    bookings?: BookingUncheckedCreateNestedManyWithoutPackageInput
  }

  export type GigPackageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    priceLabel?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    features?: GigPackageUpdatefeaturesInput | string[]
    active?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bookings?: BookingUpdateManyWithoutPackageNestedInput
  }

  export type GigPackageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    priceLabel?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    features?: GigPackageUpdatefeaturesInput | string[]
    active?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    bookings?: BookingUncheckedUpdateManyWithoutPackageNestedInput
  }

  export type GigPackageCreateManyInput = {
    id?: string
    slug: string
    code: string
    name: string
    description: string
    priceLabel?: string | null
    durationMinutes: number
    features?: GigPackageCreatefeaturesInput | string[]
    active?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GigPackageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    priceLabel?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    features?: GigPackageUpdatefeaturesInput | string[]
    active?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GigPackageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    priceLabel?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    features?: GigPackageUpdatefeaturesInput | string[]
    active?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BookingSettingsCreateInput = {
    id?: string
    timeZone?: string
    whatsappNumber?: string
    serviceAreaNote?: string
    bufferBeforeMinutes?: number
    bufferAfterMinutes?: number
    minNoticeHours?: number
    maxAdvanceDays?: number
    cancelCutoffDays?: number
    slotIntervalMinutes?: number
    readCalendarIds?: BookingSettingsCreatereadCalendarIdsInput | string[]
    writeCalendarId?: string | null
    googleAccountEmail?: string | null
    googleRefreshToken?: string | null
    updatedAt?: Date | string
  }

  export type BookingSettingsUncheckedCreateInput = {
    id?: string
    timeZone?: string
    whatsappNumber?: string
    serviceAreaNote?: string
    bufferBeforeMinutes?: number
    bufferAfterMinutes?: number
    minNoticeHours?: number
    maxAdvanceDays?: number
    cancelCutoffDays?: number
    slotIntervalMinutes?: number
    readCalendarIds?: BookingSettingsCreatereadCalendarIdsInput | string[]
    writeCalendarId?: string | null
    googleAccountEmail?: string | null
    googleRefreshToken?: string | null
    updatedAt?: Date | string
  }

  export type BookingSettingsUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timeZone?: StringFieldUpdateOperationsInput | string
    whatsappNumber?: StringFieldUpdateOperationsInput | string
    serviceAreaNote?: StringFieldUpdateOperationsInput | string
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    minNoticeHours?: IntFieldUpdateOperationsInput | number
    maxAdvanceDays?: IntFieldUpdateOperationsInput | number
    cancelCutoffDays?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    readCalendarIds?: BookingSettingsUpdatereadCalendarIdsInput | string[]
    writeCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    googleAccountEmail?: NullableStringFieldUpdateOperationsInput | string | null
    googleRefreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BookingSettingsUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timeZone?: StringFieldUpdateOperationsInput | string
    whatsappNumber?: StringFieldUpdateOperationsInput | string
    serviceAreaNote?: StringFieldUpdateOperationsInput | string
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    minNoticeHours?: IntFieldUpdateOperationsInput | number
    maxAdvanceDays?: IntFieldUpdateOperationsInput | number
    cancelCutoffDays?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    readCalendarIds?: BookingSettingsUpdatereadCalendarIdsInput | string[]
    writeCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    googleAccountEmail?: NullableStringFieldUpdateOperationsInput | string | null
    googleRefreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BookingSettingsCreateManyInput = {
    id?: string
    timeZone?: string
    whatsappNumber?: string
    serviceAreaNote?: string
    bufferBeforeMinutes?: number
    bufferAfterMinutes?: number
    minNoticeHours?: number
    maxAdvanceDays?: number
    cancelCutoffDays?: number
    slotIntervalMinutes?: number
    readCalendarIds?: BookingSettingsCreatereadCalendarIdsInput | string[]
    writeCalendarId?: string | null
    googleAccountEmail?: string | null
    googleRefreshToken?: string | null
    updatedAt?: Date | string
  }

  export type BookingSettingsUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timeZone?: StringFieldUpdateOperationsInput | string
    whatsappNumber?: StringFieldUpdateOperationsInput | string
    serviceAreaNote?: StringFieldUpdateOperationsInput | string
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    minNoticeHours?: IntFieldUpdateOperationsInput | number
    maxAdvanceDays?: IntFieldUpdateOperationsInput | number
    cancelCutoffDays?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    readCalendarIds?: BookingSettingsUpdatereadCalendarIdsInput | string[]
    writeCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    googleAccountEmail?: NullableStringFieldUpdateOperationsInput | string | null
    googleRefreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BookingSettingsUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    timeZone?: StringFieldUpdateOperationsInput | string
    whatsappNumber?: StringFieldUpdateOperationsInput | string
    serviceAreaNote?: StringFieldUpdateOperationsInput | string
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    minNoticeHours?: IntFieldUpdateOperationsInput | number
    maxAdvanceDays?: IntFieldUpdateOperationsInput | number
    cancelCutoffDays?: IntFieldUpdateOperationsInput | number
    slotIntervalMinutes?: IntFieldUpdateOperationsInput | number
    readCalendarIds?: BookingSettingsUpdatereadCalendarIdsInput | string[]
    writeCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    googleAccountEmail?: NullableStringFieldUpdateOperationsInput | string | null
    googleRefreshToken?: NullableStringFieldUpdateOperationsInput | string | null
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WeeklyAvailabilityCreateInput = {
    id?: string
    dayOfWeek: number
    enabled?: boolean
    startTime: string
    endTime: string
  }

  export type WeeklyAvailabilityUncheckedCreateInput = {
    id?: string
    dayOfWeek: number
    enabled?: boolean
    startTime: string
    endTime: string
  }

  export type WeeklyAvailabilityUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayOfWeek?: IntFieldUpdateOperationsInput | number
    enabled?: BoolFieldUpdateOperationsInput | boolean
    startTime?: StringFieldUpdateOperationsInput | string
    endTime?: StringFieldUpdateOperationsInput | string
  }

  export type WeeklyAvailabilityUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayOfWeek?: IntFieldUpdateOperationsInput | number
    enabled?: BoolFieldUpdateOperationsInput | boolean
    startTime?: StringFieldUpdateOperationsInput | string
    endTime?: StringFieldUpdateOperationsInput | string
  }

  export type WeeklyAvailabilityCreateManyInput = {
    id?: string
    dayOfWeek: number
    enabled?: boolean
    startTime: string
    endTime: string
  }

  export type WeeklyAvailabilityUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayOfWeek?: IntFieldUpdateOperationsInput | number
    enabled?: BoolFieldUpdateOperationsInput | boolean
    startTime?: StringFieldUpdateOperationsInput | string
    endTime?: StringFieldUpdateOperationsInput | string
  }

  export type WeeklyAvailabilityUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    dayOfWeek?: IntFieldUpdateOperationsInput | number
    enabled?: BoolFieldUpdateOperationsInput | boolean
    startTime?: StringFieldUpdateOperationsInput | string
    endTime?: StringFieldUpdateOperationsInput | string
  }

  export type DateOverrideCreateInput = {
    id?: string
    date: string
    isBlocked?: boolean
    startTime?: string | null
    endTime?: string | null
    note?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DateOverrideUncheckedCreateInput = {
    id?: string
    date: string
    isBlocked?: boolean
    startTime?: string | null
    endTime?: string | null
    note?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DateOverrideUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: StringFieldUpdateOperationsInput | string
    isBlocked?: BoolFieldUpdateOperationsInput | boolean
    startTime?: NullableStringFieldUpdateOperationsInput | string | null
    endTime?: NullableStringFieldUpdateOperationsInput | string | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DateOverrideUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: StringFieldUpdateOperationsInput | string
    isBlocked?: BoolFieldUpdateOperationsInput | boolean
    startTime?: NullableStringFieldUpdateOperationsInput | string | null
    endTime?: NullableStringFieldUpdateOperationsInput | string | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DateOverrideCreateManyInput = {
    id?: string
    date: string
    isBlocked?: boolean
    startTime?: string | null
    endTime?: string | null
    note?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type DateOverrideUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: StringFieldUpdateOperationsInput | string
    isBlocked?: BoolFieldUpdateOperationsInput | boolean
    startTime?: NullableStringFieldUpdateOperationsInput | string | null
    endTime?: NullableStringFieldUpdateOperationsInput | string | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DateOverrideUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: StringFieldUpdateOperationsInput | string
    isBlocked?: BoolFieldUpdateOperationsInput | boolean
    startTime?: NullableStringFieldUpdateOperationsInput | string | null
    endTime?: NullableStringFieldUpdateOperationsInput | string | null
    note?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BookingCreateInput = {
    id?: string
    referenceCode: string
    manageToken: string
    status?: $Enums.BookingStatus
    packageName: string
    packagePrice?: string | null
    durationMinutes: number
    bufferBeforeMinutes?: number
    bufferAfterMinutes?: number
    startAt: Date | string
    endAt: Date | string
    timeZone?: string
    clientName: string
    clientEmail: string
    clientPhone: string
    venueName?: string | null
    venueAddress: string
    eventType: string
    notes?: string | null
    declineReason?: string | null
    googleEventId?: string | null
    googleCalendarId?: string | null
    reminder48SentAt?: Date | string | null
    reminder24SentAt?: Date | string | null
    approvedAt?: Date | string | null
    declinedAt?: Date | string | null
    cancelledAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    package: GigPackageCreateNestedOneWithoutBookingsInput
  }

  export type BookingUncheckedCreateInput = {
    id?: string
    referenceCode: string
    manageToken: string
    status?: $Enums.BookingStatus
    packageId: string
    packageName: string
    packagePrice?: string | null
    durationMinutes: number
    bufferBeforeMinutes?: number
    bufferAfterMinutes?: number
    startAt: Date | string
    endAt: Date | string
    timeZone?: string
    clientName: string
    clientEmail: string
    clientPhone: string
    venueName?: string | null
    venueAddress: string
    eventType: string
    notes?: string | null
    declineReason?: string | null
    googleEventId?: string | null
    googleCalendarId?: string | null
    reminder48SentAt?: Date | string | null
    reminder24SentAt?: Date | string | null
    approvedAt?: Date | string | null
    declinedAt?: Date | string | null
    cancelledAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BookingUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceCode?: StringFieldUpdateOperationsInput | string
    manageToken?: StringFieldUpdateOperationsInput | string
    status?: EnumBookingStatusFieldUpdateOperationsInput | $Enums.BookingStatus
    packageName?: StringFieldUpdateOperationsInput | string
    packagePrice?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    startAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endAt?: DateTimeFieldUpdateOperationsInput | Date | string
    timeZone?: StringFieldUpdateOperationsInput | string
    clientName?: StringFieldUpdateOperationsInput | string
    clientEmail?: StringFieldUpdateOperationsInput | string
    clientPhone?: StringFieldUpdateOperationsInput | string
    venueName?: NullableStringFieldUpdateOperationsInput | string | null
    venueAddress?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    declineReason?: NullableStringFieldUpdateOperationsInput | string | null
    googleEventId?: NullableStringFieldUpdateOperationsInput | string | null
    googleCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    reminder48SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reminder24SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    declinedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    package?: GigPackageUpdateOneRequiredWithoutBookingsNestedInput
  }

  export type BookingUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceCode?: StringFieldUpdateOperationsInput | string
    manageToken?: StringFieldUpdateOperationsInput | string
    status?: EnumBookingStatusFieldUpdateOperationsInput | $Enums.BookingStatus
    packageId?: StringFieldUpdateOperationsInput | string
    packageName?: StringFieldUpdateOperationsInput | string
    packagePrice?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    startAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endAt?: DateTimeFieldUpdateOperationsInput | Date | string
    timeZone?: StringFieldUpdateOperationsInput | string
    clientName?: StringFieldUpdateOperationsInput | string
    clientEmail?: StringFieldUpdateOperationsInput | string
    clientPhone?: StringFieldUpdateOperationsInput | string
    venueName?: NullableStringFieldUpdateOperationsInput | string | null
    venueAddress?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    declineReason?: NullableStringFieldUpdateOperationsInput | string | null
    googleEventId?: NullableStringFieldUpdateOperationsInput | string | null
    googleCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    reminder48SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reminder24SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    declinedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BookingCreateManyInput = {
    id?: string
    referenceCode: string
    manageToken: string
    status?: $Enums.BookingStatus
    packageId: string
    packageName: string
    packagePrice?: string | null
    durationMinutes: number
    bufferBeforeMinutes?: number
    bufferAfterMinutes?: number
    startAt: Date | string
    endAt: Date | string
    timeZone?: string
    clientName: string
    clientEmail: string
    clientPhone: string
    venueName?: string | null
    venueAddress: string
    eventType: string
    notes?: string | null
    declineReason?: string | null
    googleEventId?: string | null
    googleCalendarId?: string | null
    reminder48SentAt?: Date | string | null
    reminder24SentAt?: Date | string | null
    approvedAt?: Date | string | null
    declinedAt?: Date | string | null
    cancelledAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BookingUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceCode?: StringFieldUpdateOperationsInput | string
    manageToken?: StringFieldUpdateOperationsInput | string
    status?: EnumBookingStatusFieldUpdateOperationsInput | $Enums.BookingStatus
    packageName?: StringFieldUpdateOperationsInput | string
    packagePrice?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    startAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endAt?: DateTimeFieldUpdateOperationsInput | Date | string
    timeZone?: StringFieldUpdateOperationsInput | string
    clientName?: StringFieldUpdateOperationsInput | string
    clientEmail?: StringFieldUpdateOperationsInput | string
    clientPhone?: StringFieldUpdateOperationsInput | string
    venueName?: NullableStringFieldUpdateOperationsInput | string | null
    venueAddress?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    declineReason?: NullableStringFieldUpdateOperationsInput | string | null
    googleEventId?: NullableStringFieldUpdateOperationsInput | string | null
    googleCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    reminder48SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reminder24SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    declinedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BookingUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceCode?: StringFieldUpdateOperationsInput | string
    manageToken?: StringFieldUpdateOperationsInput | string
    status?: EnumBookingStatusFieldUpdateOperationsInput | $Enums.BookingStatus
    packageId?: StringFieldUpdateOperationsInput | string
    packageName?: StringFieldUpdateOperationsInput | string
    packagePrice?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    startAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endAt?: DateTimeFieldUpdateOperationsInput | Date | string
    timeZone?: StringFieldUpdateOperationsInput | string
    clientName?: StringFieldUpdateOperationsInput | string
    clientEmail?: StringFieldUpdateOperationsInput | string
    clientPhone?: StringFieldUpdateOperationsInput | string
    venueName?: NullableStringFieldUpdateOperationsInput | string | null
    venueAddress?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    declineReason?: NullableStringFieldUpdateOperationsInput | string | null
    googleEventId?: NullableStringFieldUpdateOperationsInput | string | null
    googleCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    reminder48SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reminder24SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    declinedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type BookingListRelationFilter = {
    every?: BookingWhereInput
    some?: BookingWhereInput
    none?: BookingWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type BookingOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type GigPackageCountOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    priceLabel?: SortOrder
    durationMinutes?: SortOrder
    features?: SortOrder
    active?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type GigPackageAvgOrderByAggregateInput = {
    durationMinutes?: SortOrder
    sortOrder?: SortOrder
  }

  export type GigPackageMaxOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    priceLabel?: SortOrder
    durationMinutes?: SortOrder
    active?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type GigPackageMinOrderByAggregateInput = {
    id?: SortOrder
    slug?: SortOrder
    code?: SortOrder
    name?: SortOrder
    description?: SortOrder
    priceLabel?: SortOrder
    durationMinutes?: SortOrder
    active?: SortOrder
    sortOrder?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type GigPackageSumOrderByAggregateInput = {
    durationMinutes?: SortOrder
    sortOrder?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BookingSettingsCountOrderByAggregateInput = {
    id?: SortOrder
    timeZone?: SortOrder
    whatsappNumber?: SortOrder
    serviceAreaNote?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    minNoticeHours?: SortOrder
    maxAdvanceDays?: SortOrder
    cancelCutoffDays?: SortOrder
    slotIntervalMinutes?: SortOrder
    readCalendarIds?: SortOrder
    writeCalendarId?: SortOrder
    googleAccountEmail?: SortOrder
    googleRefreshToken?: SortOrder
    updatedAt?: SortOrder
  }

  export type BookingSettingsAvgOrderByAggregateInput = {
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    minNoticeHours?: SortOrder
    maxAdvanceDays?: SortOrder
    cancelCutoffDays?: SortOrder
    slotIntervalMinutes?: SortOrder
  }

  export type BookingSettingsMaxOrderByAggregateInput = {
    id?: SortOrder
    timeZone?: SortOrder
    whatsappNumber?: SortOrder
    serviceAreaNote?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    minNoticeHours?: SortOrder
    maxAdvanceDays?: SortOrder
    cancelCutoffDays?: SortOrder
    slotIntervalMinutes?: SortOrder
    writeCalendarId?: SortOrder
    googleAccountEmail?: SortOrder
    googleRefreshToken?: SortOrder
    updatedAt?: SortOrder
  }

  export type BookingSettingsMinOrderByAggregateInput = {
    id?: SortOrder
    timeZone?: SortOrder
    whatsappNumber?: SortOrder
    serviceAreaNote?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    minNoticeHours?: SortOrder
    maxAdvanceDays?: SortOrder
    cancelCutoffDays?: SortOrder
    slotIntervalMinutes?: SortOrder
    writeCalendarId?: SortOrder
    googleAccountEmail?: SortOrder
    googleRefreshToken?: SortOrder
    updatedAt?: SortOrder
  }

  export type BookingSettingsSumOrderByAggregateInput = {
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    minNoticeHours?: SortOrder
    maxAdvanceDays?: SortOrder
    cancelCutoffDays?: SortOrder
    slotIntervalMinutes?: SortOrder
  }

  export type WeeklyAvailabilityCountOrderByAggregateInput = {
    id?: SortOrder
    dayOfWeek?: SortOrder
    enabled?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
  }

  export type WeeklyAvailabilityAvgOrderByAggregateInput = {
    dayOfWeek?: SortOrder
  }

  export type WeeklyAvailabilityMaxOrderByAggregateInput = {
    id?: SortOrder
    dayOfWeek?: SortOrder
    enabled?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
  }

  export type WeeklyAvailabilityMinOrderByAggregateInput = {
    id?: SortOrder
    dayOfWeek?: SortOrder
    enabled?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
  }

  export type WeeklyAvailabilitySumOrderByAggregateInput = {
    dayOfWeek?: SortOrder
  }

  export type DateOverrideCountOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    isBlocked?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DateOverrideMaxOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    isBlocked?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type DateOverrideMinOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    isBlocked?: SortOrder
    startTime?: SortOrder
    endTime?: SortOrder
    note?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumBookingStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.BookingStatus | EnumBookingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BookingStatus[] | ListEnumBookingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BookingStatus[] | ListEnumBookingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBookingStatusFilter<$PrismaModel> | $Enums.BookingStatus
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type GigPackageScalarRelationFilter = {
    is?: GigPackageWhereInput
    isNot?: GigPackageWhereInput
  }

  export type BookingCountOrderByAggregateInput = {
    id?: SortOrder
    referenceCode?: SortOrder
    manageToken?: SortOrder
    status?: SortOrder
    packageId?: SortOrder
    packageName?: SortOrder
    packagePrice?: SortOrder
    durationMinutes?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    startAt?: SortOrder
    endAt?: SortOrder
    timeZone?: SortOrder
    clientName?: SortOrder
    clientEmail?: SortOrder
    clientPhone?: SortOrder
    venueName?: SortOrder
    venueAddress?: SortOrder
    eventType?: SortOrder
    notes?: SortOrder
    declineReason?: SortOrder
    googleEventId?: SortOrder
    googleCalendarId?: SortOrder
    reminder48SentAt?: SortOrder
    reminder24SentAt?: SortOrder
    approvedAt?: SortOrder
    declinedAt?: SortOrder
    cancelledAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BookingAvgOrderByAggregateInput = {
    durationMinutes?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
  }

  export type BookingMaxOrderByAggregateInput = {
    id?: SortOrder
    referenceCode?: SortOrder
    manageToken?: SortOrder
    status?: SortOrder
    packageId?: SortOrder
    packageName?: SortOrder
    packagePrice?: SortOrder
    durationMinutes?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    startAt?: SortOrder
    endAt?: SortOrder
    timeZone?: SortOrder
    clientName?: SortOrder
    clientEmail?: SortOrder
    clientPhone?: SortOrder
    venueName?: SortOrder
    venueAddress?: SortOrder
    eventType?: SortOrder
    notes?: SortOrder
    declineReason?: SortOrder
    googleEventId?: SortOrder
    googleCalendarId?: SortOrder
    reminder48SentAt?: SortOrder
    reminder24SentAt?: SortOrder
    approvedAt?: SortOrder
    declinedAt?: SortOrder
    cancelledAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BookingMinOrderByAggregateInput = {
    id?: SortOrder
    referenceCode?: SortOrder
    manageToken?: SortOrder
    status?: SortOrder
    packageId?: SortOrder
    packageName?: SortOrder
    packagePrice?: SortOrder
    durationMinutes?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
    startAt?: SortOrder
    endAt?: SortOrder
    timeZone?: SortOrder
    clientName?: SortOrder
    clientEmail?: SortOrder
    clientPhone?: SortOrder
    venueName?: SortOrder
    venueAddress?: SortOrder
    eventType?: SortOrder
    notes?: SortOrder
    declineReason?: SortOrder
    googleEventId?: SortOrder
    googleCalendarId?: SortOrder
    reminder48SentAt?: SortOrder
    reminder24SentAt?: SortOrder
    approvedAt?: SortOrder
    declinedAt?: SortOrder
    cancelledAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type BookingSumOrderByAggregateInput = {
    durationMinutes?: SortOrder
    bufferBeforeMinutes?: SortOrder
    bufferAfterMinutes?: SortOrder
  }

  export type EnumBookingStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BookingStatus | EnumBookingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BookingStatus[] | ListEnumBookingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BookingStatus[] | ListEnumBookingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBookingStatusWithAggregatesFilter<$PrismaModel> | $Enums.BookingStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumBookingStatusFilter<$PrismaModel>
    _max?: NestedEnumBookingStatusFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type GigPackageCreatefeaturesInput = {
    set: string[]
  }

  export type BookingCreateNestedManyWithoutPackageInput = {
    create?: XOR<BookingCreateWithoutPackageInput, BookingUncheckedCreateWithoutPackageInput> | BookingCreateWithoutPackageInput[] | BookingUncheckedCreateWithoutPackageInput[]
    connectOrCreate?: BookingCreateOrConnectWithoutPackageInput | BookingCreateOrConnectWithoutPackageInput[]
    createMany?: BookingCreateManyPackageInputEnvelope
    connect?: BookingWhereUniqueInput | BookingWhereUniqueInput[]
  }

  export type BookingUncheckedCreateNestedManyWithoutPackageInput = {
    create?: XOR<BookingCreateWithoutPackageInput, BookingUncheckedCreateWithoutPackageInput> | BookingCreateWithoutPackageInput[] | BookingUncheckedCreateWithoutPackageInput[]
    connectOrCreate?: BookingCreateOrConnectWithoutPackageInput | BookingCreateOrConnectWithoutPackageInput[]
    createMany?: BookingCreateManyPackageInputEnvelope
    connect?: BookingWhereUniqueInput | BookingWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type GigPackageUpdatefeaturesInput = {
    set?: string[]
    push?: string | string[]
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type BookingUpdateManyWithoutPackageNestedInput = {
    create?: XOR<BookingCreateWithoutPackageInput, BookingUncheckedCreateWithoutPackageInput> | BookingCreateWithoutPackageInput[] | BookingUncheckedCreateWithoutPackageInput[]
    connectOrCreate?: BookingCreateOrConnectWithoutPackageInput | BookingCreateOrConnectWithoutPackageInput[]
    upsert?: BookingUpsertWithWhereUniqueWithoutPackageInput | BookingUpsertWithWhereUniqueWithoutPackageInput[]
    createMany?: BookingCreateManyPackageInputEnvelope
    set?: BookingWhereUniqueInput | BookingWhereUniqueInput[]
    disconnect?: BookingWhereUniqueInput | BookingWhereUniqueInput[]
    delete?: BookingWhereUniqueInput | BookingWhereUniqueInput[]
    connect?: BookingWhereUniqueInput | BookingWhereUniqueInput[]
    update?: BookingUpdateWithWhereUniqueWithoutPackageInput | BookingUpdateWithWhereUniqueWithoutPackageInput[]
    updateMany?: BookingUpdateManyWithWhereWithoutPackageInput | BookingUpdateManyWithWhereWithoutPackageInput[]
    deleteMany?: BookingScalarWhereInput | BookingScalarWhereInput[]
  }

  export type BookingUncheckedUpdateManyWithoutPackageNestedInput = {
    create?: XOR<BookingCreateWithoutPackageInput, BookingUncheckedCreateWithoutPackageInput> | BookingCreateWithoutPackageInput[] | BookingUncheckedCreateWithoutPackageInput[]
    connectOrCreate?: BookingCreateOrConnectWithoutPackageInput | BookingCreateOrConnectWithoutPackageInput[]
    upsert?: BookingUpsertWithWhereUniqueWithoutPackageInput | BookingUpsertWithWhereUniqueWithoutPackageInput[]
    createMany?: BookingCreateManyPackageInputEnvelope
    set?: BookingWhereUniqueInput | BookingWhereUniqueInput[]
    disconnect?: BookingWhereUniqueInput | BookingWhereUniqueInput[]
    delete?: BookingWhereUniqueInput | BookingWhereUniqueInput[]
    connect?: BookingWhereUniqueInput | BookingWhereUniqueInput[]
    update?: BookingUpdateWithWhereUniqueWithoutPackageInput | BookingUpdateWithWhereUniqueWithoutPackageInput[]
    updateMany?: BookingUpdateManyWithWhereWithoutPackageInput | BookingUpdateManyWithWhereWithoutPackageInput[]
    deleteMany?: BookingScalarWhereInput | BookingScalarWhereInput[]
  }

  export type BookingSettingsCreatereadCalendarIdsInput = {
    set: string[]
  }

  export type BookingSettingsUpdatereadCalendarIdsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type GigPackageCreateNestedOneWithoutBookingsInput = {
    create?: XOR<GigPackageCreateWithoutBookingsInput, GigPackageUncheckedCreateWithoutBookingsInput>
    connectOrCreate?: GigPackageCreateOrConnectWithoutBookingsInput
    connect?: GigPackageWhereUniqueInput
  }

  export type EnumBookingStatusFieldUpdateOperationsInput = {
    set?: $Enums.BookingStatus
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type GigPackageUpdateOneRequiredWithoutBookingsNestedInput = {
    create?: XOR<GigPackageCreateWithoutBookingsInput, GigPackageUncheckedCreateWithoutBookingsInput>
    connectOrCreate?: GigPackageCreateOrConnectWithoutBookingsInput
    upsert?: GigPackageUpsertWithoutBookingsInput
    connect?: GigPackageWhereUniqueInput
    update?: XOR<XOR<GigPackageUpdateToOneWithWhereWithoutBookingsInput, GigPackageUpdateWithoutBookingsInput>, GigPackageUncheckedUpdateWithoutBookingsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumBookingStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.BookingStatus | EnumBookingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BookingStatus[] | ListEnumBookingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BookingStatus[] | ListEnumBookingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBookingStatusFilter<$PrismaModel> | $Enums.BookingStatus
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumBookingStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.BookingStatus | EnumBookingStatusFieldRefInput<$PrismaModel>
    in?: $Enums.BookingStatus[] | ListEnumBookingStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.BookingStatus[] | ListEnumBookingStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumBookingStatusWithAggregatesFilter<$PrismaModel> | $Enums.BookingStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumBookingStatusFilter<$PrismaModel>
    _max?: NestedEnumBookingStatusFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BookingCreateWithoutPackageInput = {
    id?: string
    referenceCode: string
    manageToken: string
    status?: $Enums.BookingStatus
    packageName: string
    packagePrice?: string | null
    durationMinutes: number
    bufferBeforeMinutes?: number
    bufferAfterMinutes?: number
    startAt: Date | string
    endAt: Date | string
    timeZone?: string
    clientName: string
    clientEmail: string
    clientPhone: string
    venueName?: string | null
    venueAddress: string
    eventType: string
    notes?: string | null
    declineReason?: string | null
    googleEventId?: string | null
    googleCalendarId?: string | null
    reminder48SentAt?: Date | string | null
    reminder24SentAt?: Date | string | null
    approvedAt?: Date | string | null
    declinedAt?: Date | string | null
    cancelledAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BookingUncheckedCreateWithoutPackageInput = {
    id?: string
    referenceCode: string
    manageToken: string
    status?: $Enums.BookingStatus
    packageName: string
    packagePrice?: string | null
    durationMinutes: number
    bufferBeforeMinutes?: number
    bufferAfterMinutes?: number
    startAt: Date | string
    endAt: Date | string
    timeZone?: string
    clientName: string
    clientEmail: string
    clientPhone: string
    venueName?: string | null
    venueAddress: string
    eventType: string
    notes?: string | null
    declineReason?: string | null
    googleEventId?: string | null
    googleCalendarId?: string | null
    reminder48SentAt?: Date | string | null
    reminder24SentAt?: Date | string | null
    approvedAt?: Date | string | null
    declinedAt?: Date | string | null
    cancelledAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BookingCreateOrConnectWithoutPackageInput = {
    where: BookingWhereUniqueInput
    create: XOR<BookingCreateWithoutPackageInput, BookingUncheckedCreateWithoutPackageInput>
  }

  export type BookingCreateManyPackageInputEnvelope = {
    data: BookingCreateManyPackageInput | BookingCreateManyPackageInput[]
    skipDuplicates?: boolean
  }

  export type BookingUpsertWithWhereUniqueWithoutPackageInput = {
    where: BookingWhereUniqueInput
    update: XOR<BookingUpdateWithoutPackageInput, BookingUncheckedUpdateWithoutPackageInput>
    create: XOR<BookingCreateWithoutPackageInput, BookingUncheckedCreateWithoutPackageInput>
  }

  export type BookingUpdateWithWhereUniqueWithoutPackageInput = {
    where: BookingWhereUniqueInput
    data: XOR<BookingUpdateWithoutPackageInput, BookingUncheckedUpdateWithoutPackageInput>
  }

  export type BookingUpdateManyWithWhereWithoutPackageInput = {
    where: BookingScalarWhereInput
    data: XOR<BookingUpdateManyMutationInput, BookingUncheckedUpdateManyWithoutPackageInput>
  }

  export type BookingScalarWhereInput = {
    AND?: BookingScalarWhereInput | BookingScalarWhereInput[]
    OR?: BookingScalarWhereInput[]
    NOT?: BookingScalarWhereInput | BookingScalarWhereInput[]
    id?: StringFilter<"Booking"> | string
    referenceCode?: StringFilter<"Booking"> | string
    manageToken?: StringFilter<"Booking"> | string
    status?: EnumBookingStatusFilter<"Booking"> | $Enums.BookingStatus
    packageId?: StringFilter<"Booking"> | string
    packageName?: StringFilter<"Booking"> | string
    packagePrice?: StringNullableFilter<"Booking"> | string | null
    durationMinutes?: IntFilter<"Booking"> | number
    bufferBeforeMinutes?: IntFilter<"Booking"> | number
    bufferAfterMinutes?: IntFilter<"Booking"> | number
    startAt?: DateTimeFilter<"Booking"> | Date | string
    endAt?: DateTimeFilter<"Booking"> | Date | string
    timeZone?: StringFilter<"Booking"> | string
    clientName?: StringFilter<"Booking"> | string
    clientEmail?: StringFilter<"Booking"> | string
    clientPhone?: StringFilter<"Booking"> | string
    venueName?: StringNullableFilter<"Booking"> | string | null
    venueAddress?: StringFilter<"Booking"> | string
    eventType?: StringFilter<"Booking"> | string
    notes?: StringNullableFilter<"Booking"> | string | null
    declineReason?: StringNullableFilter<"Booking"> | string | null
    googleEventId?: StringNullableFilter<"Booking"> | string | null
    googleCalendarId?: StringNullableFilter<"Booking"> | string | null
    reminder48SentAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    reminder24SentAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    approvedAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    declinedAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    cancelledAt?: DateTimeNullableFilter<"Booking"> | Date | string | null
    createdAt?: DateTimeFilter<"Booking"> | Date | string
    updatedAt?: DateTimeFilter<"Booking"> | Date | string
  }

  export type GigPackageCreateWithoutBookingsInput = {
    id?: string
    slug: string
    code: string
    name: string
    description: string
    priceLabel?: string | null
    durationMinutes: number
    features?: GigPackageCreatefeaturesInput | string[]
    active?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GigPackageUncheckedCreateWithoutBookingsInput = {
    id?: string
    slug: string
    code: string
    name: string
    description: string
    priceLabel?: string | null
    durationMinutes: number
    features?: GigPackageCreatefeaturesInput | string[]
    active?: boolean
    sortOrder?: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type GigPackageCreateOrConnectWithoutBookingsInput = {
    where: GigPackageWhereUniqueInput
    create: XOR<GigPackageCreateWithoutBookingsInput, GigPackageUncheckedCreateWithoutBookingsInput>
  }

  export type GigPackageUpsertWithoutBookingsInput = {
    update: XOR<GigPackageUpdateWithoutBookingsInput, GigPackageUncheckedUpdateWithoutBookingsInput>
    create: XOR<GigPackageCreateWithoutBookingsInput, GigPackageUncheckedCreateWithoutBookingsInput>
    where?: GigPackageWhereInput
  }

  export type GigPackageUpdateToOneWithWhereWithoutBookingsInput = {
    where?: GigPackageWhereInput
    data: XOR<GigPackageUpdateWithoutBookingsInput, GigPackageUncheckedUpdateWithoutBookingsInput>
  }

  export type GigPackageUpdateWithoutBookingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    priceLabel?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    features?: GigPackageUpdatefeaturesInput | string[]
    active?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GigPackageUncheckedUpdateWithoutBookingsInput = {
    id?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    priceLabel?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    features?: GigPackageUpdatefeaturesInput | string[]
    active?: BoolFieldUpdateOperationsInput | boolean
    sortOrder?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BookingCreateManyPackageInput = {
    id?: string
    referenceCode: string
    manageToken: string
    status?: $Enums.BookingStatus
    packageName: string
    packagePrice?: string | null
    durationMinutes: number
    bufferBeforeMinutes?: number
    bufferAfterMinutes?: number
    startAt: Date | string
    endAt: Date | string
    timeZone?: string
    clientName: string
    clientEmail: string
    clientPhone: string
    venueName?: string | null
    venueAddress: string
    eventType: string
    notes?: string | null
    declineReason?: string | null
    googleEventId?: string | null
    googleCalendarId?: string | null
    reminder48SentAt?: Date | string | null
    reminder24SentAt?: Date | string | null
    approvedAt?: Date | string | null
    declinedAt?: Date | string | null
    cancelledAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BookingUpdateWithoutPackageInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceCode?: StringFieldUpdateOperationsInput | string
    manageToken?: StringFieldUpdateOperationsInput | string
    status?: EnumBookingStatusFieldUpdateOperationsInput | $Enums.BookingStatus
    packageName?: StringFieldUpdateOperationsInput | string
    packagePrice?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    startAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endAt?: DateTimeFieldUpdateOperationsInput | Date | string
    timeZone?: StringFieldUpdateOperationsInput | string
    clientName?: StringFieldUpdateOperationsInput | string
    clientEmail?: StringFieldUpdateOperationsInput | string
    clientPhone?: StringFieldUpdateOperationsInput | string
    venueName?: NullableStringFieldUpdateOperationsInput | string | null
    venueAddress?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    declineReason?: NullableStringFieldUpdateOperationsInput | string | null
    googleEventId?: NullableStringFieldUpdateOperationsInput | string | null
    googleCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    reminder48SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reminder24SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    declinedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BookingUncheckedUpdateWithoutPackageInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceCode?: StringFieldUpdateOperationsInput | string
    manageToken?: StringFieldUpdateOperationsInput | string
    status?: EnumBookingStatusFieldUpdateOperationsInput | $Enums.BookingStatus
    packageName?: StringFieldUpdateOperationsInput | string
    packagePrice?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    startAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endAt?: DateTimeFieldUpdateOperationsInput | Date | string
    timeZone?: StringFieldUpdateOperationsInput | string
    clientName?: StringFieldUpdateOperationsInput | string
    clientEmail?: StringFieldUpdateOperationsInput | string
    clientPhone?: StringFieldUpdateOperationsInput | string
    venueName?: NullableStringFieldUpdateOperationsInput | string | null
    venueAddress?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    declineReason?: NullableStringFieldUpdateOperationsInput | string | null
    googleEventId?: NullableStringFieldUpdateOperationsInput | string | null
    googleCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    reminder48SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reminder24SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    declinedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BookingUncheckedUpdateManyWithoutPackageInput = {
    id?: StringFieldUpdateOperationsInput | string
    referenceCode?: StringFieldUpdateOperationsInput | string
    manageToken?: StringFieldUpdateOperationsInput | string
    status?: EnumBookingStatusFieldUpdateOperationsInput | $Enums.BookingStatus
    packageName?: StringFieldUpdateOperationsInput | string
    packagePrice?: NullableStringFieldUpdateOperationsInput | string | null
    durationMinutes?: IntFieldUpdateOperationsInput | number
    bufferBeforeMinutes?: IntFieldUpdateOperationsInput | number
    bufferAfterMinutes?: IntFieldUpdateOperationsInput | number
    startAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endAt?: DateTimeFieldUpdateOperationsInput | Date | string
    timeZone?: StringFieldUpdateOperationsInput | string
    clientName?: StringFieldUpdateOperationsInput | string
    clientEmail?: StringFieldUpdateOperationsInput | string
    clientPhone?: StringFieldUpdateOperationsInput | string
    venueName?: NullableStringFieldUpdateOperationsInput | string | null
    venueAddress?: StringFieldUpdateOperationsInput | string
    eventType?: StringFieldUpdateOperationsInput | string
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    declineReason?: NullableStringFieldUpdateOperationsInput | string | null
    googleEventId?: NullableStringFieldUpdateOperationsInput | string | null
    googleCalendarId?: NullableStringFieldUpdateOperationsInput | string | null
    reminder48SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    reminder24SentAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    approvedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    declinedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    cancelledAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}