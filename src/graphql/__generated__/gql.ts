/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query Categories {\n    categories {\n      id\n      name\n    }\n  }\n": typeof types.CategoriesDocument,
    "\n  query Menu($after: Cursor, $before: Cursor, $first: Int, $last: Int) {\n    menu(after: $after, before: $before, first: $first, last: $last) {\n      edges {\n        cursor\n        node {\n          id\n          ... on Combo {\n            id\n            name\n            category {\n              id\n              name\n            }\n          }\n          ... on Product {\n            id\n            name\n            attributes {\n              id\n              name\n              values {\n                attributeId\n                label\n                offers {\n                  currency\n                  id\n                  price\n                }\n                value\n              }\n            }\n            category {\n              id\n              name\n            }\n            image\n            offers {\n              currency\n              id\n              price\n            }\n          }\n        }\n      }\n      pageInfo {\n        endCursor\n        hasNextPage\n        hasPreviousPage\n        startCursor\n      }\n    }\n  }\n": typeof types.MenuDocument,
    "\n  query Products($after: Cursor, $before: Cursor, $first: Int, $last: Int) {\n    products(after: $after, before: $before, first: $first, last: $last) {\n      edges {\n        node {\n          id\n          ... on Product {\n            id\n            name\n            attributes {\n              id\n              name\n              values {\n                label\n                attributeId\n                value\n              }\n            }\n            category {\n              name\n              id\n            }\n          }\n        }\n        cursor\n      }\n      pageInfo {\n        endCursor\n        hasNextPage\n        hasPreviousPage\n        startCursor\n      }\n      __typename\n    }\n  }\n": typeof types.ProductsDocument,
};
const documents: Documents = {
    "\n  query Categories {\n    categories {\n      id\n      name\n    }\n  }\n": types.CategoriesDocument,
    "\n  query Menu($after: Cursor, $before: Cursor, $first: Int, $last: Int) {\n    menu(after: $after, before: $before, first: $first, last: $last) {\n      edges {\n        cursor\n        node {\n          id\n          ... on Combo {\n            id\n            name\n            category {\n              id\n              name\n            }\n          }\n          ... on Product {\n            id\n            name\n            attributes {\n              id\n              name\n              values {\n                attributeId\n                label\n                offers {\n                  currency\n                  id\n                  price\n                }\n                value\n              }\n            }\n            category {\n              id\n              name\n            }\n            image\n            offers {\n              currency\n              id\n              price\n            }\n          }\n        }\n      }\n      pageInfo {\n        endCursor\n        hasNextPage\n        hasPreviousPage\n        startCursor\n      }\n    }\n  }\n": types.MenuDocument,
    "\n  query Products($after: Cursor, $before: Cursor, $first: Int, $last: Int) {\n    products(after: $after, before: $before, first: $first, last: $last) {\n      edges {\n        node {\n          id\n          ... on Product {\n            id\n            name\n            attributes {\n              id\n              name\n              values {\n                label\n                attributeId\n                value\n              }\n            }\n            category {\n              name\n              id\n            }\n          }\n        }\n        cursor\n      }\n      pageInfo {\n        endCursor\n        hasNextPage\n        hasPreviousPage\n        startCursor\n      }\n      __typename\n    }\n  }\n": types.ProductsDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Categories {\n    categories {\n      id\n      name\n    }\n  }\n"): (typeof documents)["\n  query Categories {\n    categories {\n      id\n      name\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Menu($after: Cursor, $before: Cursor, $first: Int, $last: Int) {\n    menu(after: $after, before: $before, first: $first, last: $last) {\n      edges {\n        cursor\n        node {\n          id\n          ... on Combo {\n            id\n            name\n            category {\n              id\n              name\n            }\n          }\n          ... on Product {\n            id\n            name\n            attributes {\n              id\n              name\n              values {\n                attributeId\n                label\n                offers {\n                  currency\n                  id\n                  price\n                }\n                value\n              }\n            }\n            category {\n              id\n              name\n            }\n            image\n            offers {\n              currency\n              id\n              price\n            }\n          }\n        }\n      }\n      pageInfo {\n        endCursor\n        hasNextPage\n        hasPreviousPage\n        startCursor\n      }\n    }\n  }\n"): (typeof documents)["\n  query Menu($after: Cursor, $before: Cursor, $first: Int, $last: Int) {\n    menu(after: $after, before: $before, first: $first, last: $last) {\n      edges {\n        cursor\n        node {\n          id\n          ... on Combo {\n            id\n            name\n            category {\n              id\n              name\n            }\n          }\n          ... on Product {\n            id\n            name\n            attributes {\n              id\n              name\n              values {\n                attributeId\n                label\n                offers {\n                  currency\n                  id\n                  price\n                }\n                value\n              }\n            }\n            category {\n              id\n              name\n            }\n            image\n            offers {\n              currency\n              id\n              price\n            }\n          }\n        }\n      }\n      pageInfo {\n        endCursor\n        hasNextPage\n        hasPreviousPage\n        startCursor\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Products($after: Cursor, $before: Cursor, $first: Int, $last: Int) {\n    products(after: $after, before: $before, first: $first, last: $last) {\n      edges {\n        node {\n          id\n          ... on Product {\n            id\n            name\n            attributes {\n              id\n              name\n              values {\n                label\n                attributeId\n                value\n              }\n            }\n            category {\n              name\n              id\n            }\n          }\n        }\n        cursor\n      }\n      pageInfo {\n        endCursor\n        hasNextPage\n        hasPreviousPage\n        startCursor\n      }\n      __typename\n    }\n  }\n"): (typeof documents)["\n  query Products($after: Cursor, $before: Cursor, $first: Int, $last: Int) {\n    products(after: $after, before: $before, first: $first, last: $last) {\n      edges {\n        node {\n          id\n          ... on Product {\n            id\n            name\n            attributes {\n              id\n              name\n              values {\n                label\n                attributeId\n                value\n              }\n            }\n            category {\n              name\n              id\n            }\n          }\n        }\n        cursor\n      }\n      pageInfo {\n        endCursor\n        hasNextPage\n        hasPreviousPage\n        startCursor\n      }\n      __typename\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;