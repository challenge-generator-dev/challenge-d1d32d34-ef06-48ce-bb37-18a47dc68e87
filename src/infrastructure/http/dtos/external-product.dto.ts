import { z } from 'zod';

/**
 * Forma mínima que debe publicar el proveedor para un producto.
 *
 * El payload se valida antes de mapear al dominio: un producto incompleto,
 * con precio negativo o con stock fraccionario se rechaza en el borde y no
 * contamina los casos de uso.
 */
export const externalProductSchema = z.object({
  id: z
    .string({ invalid_type_error: 'El id del producto debe ser un texto.' })
    .trim()
    .min(1, 'El id del producto no puede estar vacío.'),
  name: z
    .string({ invalid_type_error: 'El nombre del producto debe ser un texto.' })
    .trim()
    .min(1, 'El nombre del producto no puede estar vacío.'),
  price: z
    .number({ invalid_type_error: 'El precio del producto debe ser numérico.' })
    .finite('El precio del producto debe ser un número finito.')
    .nonnegative('El precio del producto no puede ser negativo.'),
  stock: z
    .number({ invalid_type_error: 'El stock del producto debe ser numérico.' })
    .int('El stock del producto debe ser un número entero.')
    .nonnegative('El stock del producto no puede ser negativo.'),
});

/**
 * Envoltura paginada del proveedor.
 *
 * Se exige la colección y los metadatos de paginación para que el mapeo
 * posterior pueda construir una ProductPage sin inventar totales.
 */
export const externalProductPageSchema = z.object({
  items: z.array(externalProductSchema, {
    invalid_type_error: 'La respuesta paginada debe incluir una lista de productos.',
  }),
  page: z
    .number({ invalid_type_error: 'La página debe ser numérica.' })
    .int('La página debe ser un número entero.')
    .min(1, 'La página debe ser mayor o igual a 1.'),
  pageSize: z
    .number({ invalid_type_error: 'El tamaño de página debe ser numérico.' })
    .int('El tamaño de página debe ser un número entero.')
    .min(1, 'El tamaño de página debe ser mayor o igual a 1.'),
  total: z
    .number({ invalid_type_error: 'El total de productos debe ser numérico.' })
    .int('El total de productos debe ser un número entero.')
    .nonnegative('El total de productos no puede ser negativo.'),
});

export const externalProductCollectionSchema = z.array(externalProductSchema);

export type ExternalProductDto = z.infer<typeof externalProductSchema>;
export type ExternalProductPageDto = z.infer<typeof externalProductPageSchema>;
export type ExternalProductCollectionDto = z.infer<typeof externalProductCollectionSchema>;

// Alias explícitos para que los adaptadores nombren los esquemas según su uso.
export const externalProductDtoSchema = externalProductSchema;
export const externalProductPageDtoSchema = externalProductPageSchema;
export const productSchema = externalProductSchema;
export const productPageSchema = externalProductPageSchema;