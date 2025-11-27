import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import AppNavigation from './AppNavigation';
import AuthNavigation from './AuthNavigation';

const mapStateToProps = (state: any) => {
  return {
    user: state.auth.user,
  };
};

const mapDispatchToProps = () => {
  return {};
};

const AuthNavigator = ({ user }: { user: any }) => {
  return user ? <AppNavigation /> : <AuthNavigation />;
};

export default connect(mapStateToProps, mapDispatchToProps)(AuthNavigator);
