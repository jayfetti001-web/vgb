export const CHECKOUT_CREATE_MUTATION = /* GraphQL */ `
  mutation CheckoutCreate($input: CheckoutCreateInput!) {
    checkoutCreate(input: $input) {
      checkout { id webUrl }
      checkoutUserErrors { code field message }
    }
  }
`;
