import React from 'react';
import PropTypes from 'prop-types';

export class HotKey extends React.Component {
    constructor(props) {
        super(props);
        this.onKeyDown = this.onKeyDown.bind(this);
    }

    componentDidMount() {
        document.addEventListener('keydown', this.onKeyDown);
    }

    componentWillUnmount() {
        document.removeEventListener('keydown', this.onKeyDown);
    }

    onKeyDown(event) {
        if (event.key && event.key.toLowerCase() === this.props.keyName)
            this.props.onPress();
    }

    render() {
        return null;
    }
}

HotKey.propTypes = {
    keyName: PropTypes.string.isRequired,
    onPress: PropTypes.func.isRequired
};
