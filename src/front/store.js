export const initialStore = () => {
  return {
    token: null,
    user: null,
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "LOGIN":
      return {
        ...store,
        token: action.payload.token,
        user: action.payload.user,
      };
    case "LOGOUT":
      return {
        ...store,
        token: null,
        user: null,
      };
    default:
      return store;
  }
}