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
    "\n  query ProductGeneralInfo($id: ID!) {\n    product(id: $id) {\n      ... on Combo {\n        id\n        name\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n      ... on Product {\n        id\n        name\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n    }\n  }\n": typeof types.ProductGeneralInfoDocument,
    "\n  query Product($id: ID!) {\n    product(id: $id) {\n      ... on Combo {\n        id\n        name\n        image\n        items {\n          comboId\n          index\n          options {\n            attributes {\n              id\n              name\n              values {\n                attributeId\n                label\n                offers {\n                  currency\n                  id\n                  price\n                }\n                value\n              }\n            }\n            id\n            name\n            image\n          }\n        }\n        offers {\n          currency\n          id\n          price\n        }\n      }\n      ... on Product {\n        id\n        name\n        attributes {\n          id\n          name\n          values {\n            attributeId\n            label\n            offers {\n              currency\n              id\n              price\n            }\n            value\n          }\n        }\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n    }\n  }\n": typeof types.ProductDocument,
    "\n  query Products {\n    products {\n      edges {\n        node {\n          ... on Combo {\n            id\n            name\n            category {\n              name\n              id\n            }\n            image\n            items {\n              comboId\n              options {\n                id\n                image\n                name\n              }\n            }\n            offers {\n              currency\n              id\n              price\n            }\n          }\n          ... on Product {\n            id\n            name\n            category {\n              name\n              id\n            }\n            image\n            offers {\n              currency\n              price\n              id\n            }\n          }\n        }\n      }\n    }\n  }\n": typeof types.ProductsDocument,
};
const documents: Documents = {
    "\n  query ProductGeneralInfo($id: ID!) {\n    product(id: $id) {\n      ... on Combo {\n        id\n        name\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n      ... on Product {\n        id\n        name\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n    }\n  }\n": types.ProductGeneralInfoDocument,
    "\n  query Product($id: ID!) {\n    product(id: $id) {\n      ... on Combo {\n        id\n        name\n        image\n        items {\n          comboId\n          index\n          options {\n            attributes {\n              id\n              name\n              values {\n                attributeId\n                label\n                offers {\n                  currency\n                  id\n                  price\n                }\n                value\n              }\n            }\n            id\n            name\n            image\n          }\n        }\n        offers {\n          currency\n          id\n          price\n        }\n      }\n      ... on Product {\n        id\n        name\n        attributes {\n          id\n          name\n          values {\n            attributeId\n            label\n            offers {\n              currency\n              id\n              price\n            }\n            value\n          }\n        }\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n    }\n  }\n": types.ProductDocument,
    "\n  query Products {\n    products {\n      edges {\n        node {\n          ... on Combo {\n            id\n            name\n            category {\n              name\n              id\n            }\n            image\n            items {\n              comboId\n              options {\n                id\n                image\n                name\n              }\n            }\n            offers {\n              currency\n              id\n              price\n            }\n          }\n          ... on Product {\n            id\n            name\n            category {\n              name\n              id\n            }\n            image\n            offers {\n              currency\n              price\n              id\n            }\n          }\n        }\n      }\n    }\n  }\n": types.ProductsDocument,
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
export function graphql(source: "\n  query ProductGeneralInfo($id: ID!) {\n    product(id: $id) {\n      ... on Combo {\n        id\n        name\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n      ... on Product {\n        id\n        name\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query ProductGeneralInfo($id: ID!) {\n    product(id: $id) {\n      ... on Combo {\n        id\n        name\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n      ... on Product {\n        id\n        name\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Product($id: ID!) {\n    product(id: $id) {\n      ... on Combo {\n        id\n        name\n        image\n        items {\n          comboId\n          index\n          options {\n            attributes {\n              id\n              name\n              values {\n                attributeId\n                label\n                offers {\n                  currency\n                  id\n                  price\n                }\n                value\n              }\n            }\n            id\n            name\n            image\n          }\n        }\n        offers {\n          currency\n          id\n          price\n        }\n      }\n      ... on Product {\n        id\n        name\n        attributes {\n          id\n          name\n          values {\n            attributeId\n            label\n            offers {\n              currency\n              id\n              price\n            }\n            value\n          }\n        }\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query Product($id: ID!) {\n    product(id: $id) {\n      ... on Combo {\n        id\n        name\n        image\n        items {\n          comboId\n          index\n          options {\n            attributes {\n              id\n              name\n              values {\n                attributeId\n                label\n                offers {\n                  currency\n                  id\n                  price\n                }\n                value\n              }\n            }\n            id\n            name\n            image\n          }\n        }\n        offers {\n          currency\n          id\n          price\n        }\n      }\n      ... on Product {\n        id\n        name\n        attributes {\n          id\n          name\n          values {\n            attributeId\n            label\n            offers {\n              currency\n              id\n              price\n            }\n            value\n          }\n        }\n        image\n        offers {\n          currency\n          id\n          price\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Products {\n    products {\n      edges {\n        node {\n          ... on Combo {\n            id\n            name\n            category {\n              name\n              id\n            }\n            image\n            items {\n              comboId\n              options {\n                id\n                image\n                name\n              }\n            }\n            offers {\n              currency\n              id\n              price\n            }\n          }\n          ... on Product {\n            id\n            name\n            category {\n              name\n              id\n            }\n            image\n            offers {\n              currency\n              price\n              id\n            }\n          }\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query Products {\n    products {\n      edges {\n        node {\n          ... on Combo {\n            id\n            name\n            category {\n              name\n              id\n            }\n            image\n            items {\n              comboId\n              options {\n                id\n                image\n                name\n              }\n            }\n            offers {\n              currency\n              id\n              price\n            }\n          }\n          ... on Product {\n            id\n            name\n            category {\n              name\n              id\n            }\n            image\n            offers {\n              currency\n              price\n              id\n            }\n          }\n        }\n      }\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;