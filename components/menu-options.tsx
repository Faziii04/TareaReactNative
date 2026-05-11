import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface MenuOption {
  label: string;
  icon?: string;
  onPress: () => void;
  destructive?: boolean;
  disabled?: boolean;
}

interface MenuOptionsProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  options: MenuOption[];
}

export function MenuOptions({ visible, onClose, title, options }: MenuOptionsProps) {
  const [slideAnim] = useState(new Animated.Value(SCREEN_HEIGHT));

  React.useEffect(() => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: SCREEN_HEIGHT,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <Animated.View
          style={[
            styles.container,
            { transform: [{ translateY: slideAnim }] },
          ]}
        >
          <TouchableOpacity activeOpacity={1}>
            {title && (
              <View style={styles.titleContainer}>
                <Text style={styles.titleText}>{title}</Text>
                <View style={styles.titleDivider} />
              </View>
            )}
            {options.map((option, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionItem,
                  option.destructive && styles.destructiveOption,
                  option.disabled && styles.disabledOption,
                  index < options.length - 1 && styles.optionBorder,
                ]}
                onPress={() => {
                  if (!option.disabled) {
                    onClose();
                    option.onPress();
                  }
                }}
                disabled={option.disabled}
              >
                {option.icon && (
                  <Text style={styles.optionIcon}>{option.icon}</Text>
                )}
                <Text
                  style={[
                    styles.optionLabel,
                    option.destructive && styles.destructiveLabel,
                    option.disabled && styles.disabledLabel,
                  ]}
                >
                  {option.label}
                </Text>
              </TouchableOpacity>
            ))}
            <View style={styles.cancelDivider} />
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>CANCELAR</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </Animated.View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  container: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 34,
    maxHeight: SCREEN_HEIGHT * 0.7,
  },
  titleContainer: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 8,
  },
  titleText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1a5276',
    letterSpacing: 0.5,
  },
  titleDivider: {
    width: 40,
    height: 3,
    backgroundColor: '#2e86c1',
    borderRadius: 2,
    marginTop: 8,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  optionBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  optionIcon: {
    fontSize: 22,
    marginRight: 16,
  },
  optionLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  destructiveOption: {},
  destructiveLabel: {
    color: '#e74c3c',
  },
  disabledOption: {
    opacity: 0.4,
  },
  disabledLabel: {
    color: '#aaa',
  },
  cancelDivider: {
    height: 8,
    backgroundColor: '#f5f5f5',
    marginHorizontal: 0,
  },
  cancelButton: {
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  cancelText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2e86c1',
    letterSpacing: 1,
  },
});
