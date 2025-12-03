import type { Combo, Product } from '@/graphql/__generated__/graphql';
import { useSuspenseQuery } from '@apollo/client/react';
import { Stack, Typography } from '@mui/material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { toClassFormat } from './utils';
import { StyledLink, OverflowStack } from './styles';
import ComboBox from './components/ComboBox';
import ProductItem from './components/ProductItem';
import PRODUCTS from '@/graphql/queries/products';

type ItemsByCategory = {
  [category: string]: (Combo | Product)[];
};

export default function StoreDetail() {
  const [activeCategory, setActiveCategory] = useState<string>();

  const {
    data: { products },
  } = useSuspenseQuery(PRODUCTS);

  const itemsByCategory = useMemo(
    () =>
      products.edges
        .map(({ node }) => node as Combo | Product)
        .reduce<ItemsByCategory>((categoryMap, node) => {
          const category = node.category?.name;
          if (category) {
            if (!categoryMap[category]) {
              categoryMap[category] = [];
            }

            categoryMap[category].push(node);
          }

          return categoryMap;
        }, {}),
    [products.edges],
  );

  useEffect(() => {
    const options = {
      root: document.querySelector('#container'),
      threshold: 0,
      rootMargin: '0% 0% -90% 0%',
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          history.pushState(null, '', `#${entry.target.id}`);
          setActiveCategory(entry.target.id);
        }
      }
    }, options);

    Object.keys(itemsByCategory).forEach((category) => {
      observer.observe(document.querySelector(`#${toClassFormat(category)}`)!);
    });

    return () => observer.disconnect();
  }, [itemsByCategory]);

  return (
    <Stack direction="row" maxHeight="100vh">
      <Stack maxWidth={100} margin={1}>
        {Object.keys(itemsByCategory).map((category, index) => (
          <CategoryLink
            key={index}
            name={category}
            isActive={activeCategory === toClassFormat(category)}
            onClick={() => setActiveCategory(toClassFormat(category))}
          />
        ))}
      </Stack>
      <OverflowStack gap={4} id="container" margin={1}>
        {Object.entries(itemsByCategory).map(([category, items], index) => (
          <CategoryListItems key={index} category={category} items={items} />
        ))}
      </OverflowStack>
    </Stack>
  );
}

interface CategoryLinkProps {
  name: string;
  isActive: boolean;
  onClick: VoidFunction;
}

function CategoryLink({ name, isActive, onClick }: CategoryLinkProps) {
  const scrollToAnchor = useCallback(
    (category: string) => {
      const target = document.getElementById(`${toClassFormat(category)}`);
      if (target) {
        target.scrollIntoView({
          behavior: 'instant',
        });

        onClick();
      }
    },
    [onClick],
  );

  return (
    <StyledLink
      key={name}
      to={`#${toClassFormat(name)}`}
      onClick={() => scrollToAnchor(name)}
      $isActive={isActive}
    >
      {name}
    </StyledLink>
  );
}

interface CategoryListItemProps {
  category: string;
  items: (Product | Combo)[];
}

function CategoryListItems({ category, items }: CategoryListItemProps) {
  const productItems = items.filter(
    ({ __typename }) => __typename === 'Product',
  ) as Product[];
  const combos = items.filter(
    ({ __typename }) => __typename === 'Combo',
  ) as Combo[];

  return (
    <Stack gap={1} id={`${toClassFormat(category)}`}>
      <Typography fontWeight={600} fontSize={12}>
        {category}
      </Typography>
      <Stack gap={3}>
        {productItems.map((product, index) => (
          <ProductItem key={index} product={product} />
        ))}
        {combos.map((combo, index) => (
          <ComboBox key={index} {...combo} />
        ))}
      </Stack>
    </Stack>
  );
}
