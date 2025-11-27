import React from 'react';
import propTypes from 'prop-types';
import {
    StyleSheet,
    TouchableOpacity,
    Text,
    View, useWindowDimensions,
} from 'react-native';
import { Colors, Typography, containerWidth } from '../styles';

const useStyle = () => {
    const { width, height } = useWindowDimensions();
    const styles = StyleSheet.create({
        containerDefault: {
            flexDirection: 'row',
            ...containerWidth,
            height: height < 600 || width < 400 ? 50 : 64,
            borderRadius: 4,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 16,
        },
        textDefault: {
            ...Typography.interRegular,
            fontSize: height < 600 || width < 400 ? 16 : 20,
            lineHeight: 25,
            textAlign: 'center',
        },
        containerPrimary: {
            backgroundColor: Colors.mainGreen,
        },
        containerGray: {
            backgroundColor: Colors.lightGray,
            borderColor: Colors.lightGray,
        },
        textPrimary: {
            color: Colors.primary,
        },
        containerSecondary: {
            backgroundColor: Colors.black,
            borderColor: Colors.black,
        },
        textSecondary: {
            color: Colors.white,
        },
        textGray: {
            color: Colors.white,
        },
        containerDanger: {
            backgroundColor: Colors.red,
            borderColor: Colors.red,
        },
        textDanger: {
            color: Colors.white,
        },
        containerOutline: {
            backgroundColor: 'transparent',
            borderColor: Colors.primaryAccent,
            borderWidth: 2,
            borderStyle: 'solid',
        },
        textOutline: {
            color: Colors.primaryAccent,
        },
        containerSmall: {
            height: 45,
            marginBottom: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        },
        textSmall: {
            color: Colors.white,
            fontSize: 16,
        },
        smallTextBtn: {
            color: Colors.white,
            fontSize: 14,
        },
        containerDisabled: {
            opacity: 0.65,
        },
        icon: {
            position: 'absolute',
            top: 16,
            right: 16,
        },
    });

    return { styles };
}

const getStyles = ({
                       theme,
                       outline,
                       disabled,
                       small,
                       textSmall,
                   }: {
    theme: string;
    outline: boolean;
    disabled: boolean;
    small: boolean;
    textSmall: boolean;
}) => {
    const { styles } = useStyle();
    const containerStyles: Array<object> = [styles.containerDefault];
    const textStyles: Array<object> = [styles.textDefault];

    if (theme === 'secondary') {
        containerStyles.push(styles.containerSecondary);
        textStyles.push(styles.textSecondary);
    }
    if (theme === 'danger') {
        containerStyles.push(styles.containerDanger);
        textStyles.push(styles.textDanger);
    }
    if (theme === 'primary') {
        containerStyles.push(styles.containerPrimary);
        textStyles.push(styles.textPrimary);
    }
    if (theme === 'default') {
        containerStyles.push(styles.containerGray);
        textStyles.push(styles.textGray);
    }

    if (small) {
        containerStyles.push(styles.containerSmall);
        textStyles.push(styles.textSmall);
    }

    if (textSmall) {
        containerStyles.push(styles.containerSmall);
        textStyles.push(styles.smallTextBtn);
    }

    if (outline || theme === 'outline') {
        containerStyles.push(styles.containerOutline);
        textStyles.push(styles.textOutline);
    }

    if (disabled) {
        containerStyles.push(styles.containerDisabled);
    }

    return { containerStyles, textStyles };
};

const Button = ({
                    text,
                    icon,
                    onPress,
                    outline,
                    disabled,
                    small,
                    textSmall,
                    theme,
                    style,
                }) => {
    const { containerStyles, textStyles } = getStyles({
        theme,
        outline,
        disabled,
        small,
        textSmall,
    });
    const { styles } = useStyle();
    return (
        <TouchableOpacity
            style={[containerStyles, style]}
            onPress={onPress}
            disabled={disabled}
        >
            <Text style={textStyles}>{text}</Text>
            {icon !== null && <View style={styles.icon}>{icon()}</View>}
        </TouchableOpacity>
    );
};

Button.propTypes = {
    text: propTypes.string.isRequired,
    icon: propTypes.func,
    onPress: propTypes.func.isRequired,
    outline: propTypes.bool,
    theme: propTypes.oneOf(['primary', 'secondary', 'danger', 'default']),
    disabled: propTypes.bool,
    small: propTypes.bool,
    textSmall: propTypes.bool,
    style: propTypes.object,
};

Button.defaultProps = {
    icon: null,
    theme: 'primary',
    outline: false,
    disabled: false,
    small: false,
    style: {},
};

export default Button;
