import {
  boolean,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  varchar,
  primaryKey,
  unique,
  check,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

/// enums
export const genderEnum = pgEnum("gender", [
  "men",
  "women",
  "unisex",
]);

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "paid",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
]);

export const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "successful",
  "failed",
  "refunded",
]);

export const discountTypeEnum = pgEnum("discount_type", [
  "percentage",
  "fixed",
]);

//// brands table
export const brands = pgTable("brands", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  name: varchar({ length: 255 })
    .notNull()
    .unique(),

  slug: varchar({ length: 255 })
    .notNull()
    .unique(),

  logoUrl: text(),

  createdAt: timestamp()
    .notNull()
    .defaultNow(),

  updatedAt: timestamp()
    .notNull()
    .defaultNow(),
});

/////////// products table
export const products = pgTable("products", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  name: varchar({ length: 255 })
    .notNull(),

  slug: varchar({ length: 255 })
    .notNull()
    .unique(),

  description: text(),

  price: numeric({
    precision: 10,
    scale: 2,
  }).notNull(),

  stock: integer()
    .notNull()
    .default(0),

  material: varchar({ length: 255 }),

  gender: genderEnum(),

  brandId: integer()
    .references(() => brands.id, {
      onDelete: "set null",
    }),

  isArchived: boolean()
    .notNull()
    .default(false),

  createdAt: timestamp()
    .notNull()
    .defaultNow(),

  updatedAt: timestamp()
    .notNull()
    .defaultNow(),
},
(table) => ({
  priceCheck: check(
    "products_price_check",
    sql`"price" >= 0`,
  ),
  stockCheck: check(
    "products_stock_check",
    sql`"stock" >= 0`,
  ),
}),
);

////////// categories table
export const categories = pgTable("categories", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  name: varchar({ length: 255 })
    .notNull()
    .unique(),

  slug: varchar({ length: 255 })
    .notNull()
    .unique(),

  image: text(),

  createdAt: timestamp()
    .notNull()
    .defaultNow(),

  updatedAt: timestamp()
    .notNull()
    .defaultNow(),
});

/////// product categories (junction table)
export const productCategories = pgTable(
  "product_categories",
  {
    productId: integer()
      .notNull()
      .references(() => products.id, {
        onDelete: "cascade",
      }),

    categoryId: integer()
      .notNull()
      .references(() => categories.id, {
        onDelete: "cascade",
      }),
  },
  (table) => ({
    primaryKey: primaryKey({
      columns: [table.productId, table.categoryId],
    }),
  }),
);

/////////////// users table
export const users = pgTable("users", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  name: varchar({ length: 255 })
    .notNull(),

  email: varchar({ length: 255 })
    .notNull()
    .unique(),

  passwordHash: text()
    .notNull(),

  createdAt: timestamp()
    .notNull()
    .defaultNow(),

  updatedAt: timestamp()
    .notNull()
    .defaultNow(),
});

//// sessions table (for auth)
export const sessions = pgTable("sessions", {
  id: varchar({ length: 255 })
    .notNull()
    .primaryKey(),

  userId: integer()
    .notNull()
    .references(() => users.id, {
      onDelete: "cascade",
    }),

  expiresAt: timestamp()
    .notNull(),

  createdAt: timestamp()
    .notNull()
    .defaultNow(),
});

//// address table
export const addresses = pgTable("addresses", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  userId: integer()
    .notNull()
    .references(() => users.id, {
      onDelete: "cascade",
    }),

  name: varchar({ length: 255 })
    .notNull(),

  phone: varchar({ length: 50 })
    .notNull(),

  postalCode: varchar({ length: 20 })
    .notNull(),

  address: text()
    .notNull(),

  building: varchar({ length: 255 }),

  createdAt: timestamp()
    .notNull()
    .defaultNow(),
});

/// image table
export const productImages = pgTable("product_images", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  productId: integer()
    .notNull()
    .references(() => products.id, {
      onDelete: "cascade",
    }),

  url: text()
    .notNull(),

  alt: text(),

  sortOrder: integer()
    .notNull()
    .default(0),
});

/// cart table
export const carts = pgTable("carts", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  userId: integer()
    .notNull()
    .unique()
    .references(() => users.id, {
      onDelete: "cascade",
    }),
});

//// cart items table
export const cartItems = pgTable(
  "cart_items",
  {
    id: integer()
      .generatedAlwaysAsIdentity()
      .primaryKey(),

    cartId: integer()
      .notNull()
      .references(() => carts.id, {
        onDelete: "cascade",
      }),

    productId: integer()
      .notNull()
      .references(() => products.id, {
        onDelete: "restrict",
      }),

    quantity: integer()
      .notNull()
      .default(1),
  },
  (table) => ({
    quantityCheck: check(
      "cart_items_quantity_check",
      sql`"quantity" >= 0`,
    ),

    uniqueCartProduct: unique().on(
      table.cartId,
      table.productId,
    ),
  }),
);

/// coupons table
export const coupons = pgTable("coupons", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  code: varchar({ length: 100 })
    .notNull()
    .unique(),

  discountType: discountTypeEnum()
    .notNull(),

  discountValue: numeric({ precision: 10, scale: 2 })
    .notNull(),

  expiresAt: timestamp(),
},
  (table) => ({
    discountValueCheck: check(
      "coupons_discount_value_check",
      sql`"discountValue" > 0`,
    ),
  }),
);

//// orders table
export const orders = pgTable("orders", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  userId: integer()
    .notNull()
    .references(() => users.id, {
      onDelete: "restrict",
    }),

  couponId: integer()
    .references(() => coupons.id, {
      onDelete: "set null",
    }),

  status: orderStatusEnum()
    .notNull()
    .default("pending"),

  subtotal: numeric({
    precision: 10,
    scale: 2,
  })
    .notNull(),

  discount: numeric({
    precision: 10,
    scale: 2,
  })
    .notNull()
    .default("0"),

  total: numeric({
    precision: 10,
    scale: 2,
  })
    .notNull(),

  // Shipping address snapshot
  shippingName: varchar({ length: 255 })
    .notNull(),

  shippingPhone: varchar({ length: 50 })
    .notNull(),

  shippingPostalCode: varchar({ length: 20 })
    .notNull(),

  shippingAddress: text()
    .notNull(),

  shippingBuilding: varchar({ length: 255 }),

  createdAt: timestamp()
    .notNull()
    .defaultNow(),

  updatedAt: timestamp()
    .notNull()
    .defaultNow(),
});

/// order items table
export const orderItems = pgTable("order_items", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  orderId: integer()
    .notNull()
    .references(() => orders.id, {
      onDelete: "cascade",
    }),

  productId: integer()
    .notNull()
    .references(() => products.id, {
      onDelete: "restrict",
    }),

  quantity: integer()
    .notNull(),

  price: numeric({
    precision: 10,
    scale: 2,
  })
    .notNull(),
});

// payments table
export const payments = pgTable("payments", {
  id: integer()
    .generatedAlwaysAsIdentity()
    .primaryKey(),

  orderId: integer()
    .notNull()
    .unique()
    .references(() => orders.id, {
      onDelete: "cascade",
    }),

  amount: numeric({
    precision: 10,
    scale: 2,
  })
    .notNull(),

  provider: varchar({ length: 50 })
    .notNull(),

  transactionId: varchar({ length: 255 })
    .unique(),

  status: paymentStatusEnum()
    .notNull()
    .default("pending"),

  paidAt: timestamp(),

  createdAt: timestamp()
    .notNull()
    .defaultNow(),
});