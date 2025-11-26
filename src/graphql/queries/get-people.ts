import { gql } from '@apollo/client';

const GET_PEOPLE = gql`
  query GetPeople {
    people {
      id
      name
    }
  }
`;

export default GET_PEOPLE;
