import React from 'react';

const UsersContext = React.createContext({
  users: [],
  names: []
});

export default UsersContext;