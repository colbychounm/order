import { useSuspenseQuery } from '@apollo/client/react';
import './App.css';
import PRODUCTS from './graphql/queries/products';

const App = () => {
  const { data, fetchMore } = useSuspenseQuery(PRODUCTS, {
    variables: {
      first: 5,
    },
  });

  if (data) {
    return (
      <div className="content">
        {data.products.edges.map(({ node }) => node?.name)}
        <button
          onClick={() => {
            fetchMore({
              variables: {
                after: data.products.pageInfo.endCursor,
              },
            });
          }}
        >
          Fetch more
        </button>
      </div>
    );
  }
};

export default App;
