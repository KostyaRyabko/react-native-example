import React from 'react';
import { connect } from 'react-redux';

import IconWithBadge from './IconWithBadge';

function mapStateToProps(state) {
  return {
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
  };
};

const OrderIconWithBadge = (props) => {
  return <IconWithBadge {...props} badgeCount={0} />;
}

export default connect(mapStateToProps, mapDispatchToProps)(OrderIconWithBadge);
