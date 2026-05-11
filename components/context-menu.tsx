import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';

interface ContextMenuAction {
  label: string;
  icon?: string;
  onPress: () => void;
  destructive?: boolean;
}

interface ContextMenuProps {
  visible: boolean;
  position: { x: number; y: number };
  onClose: () => void;
  actions: ContextMenuAction[];
}

export function ContextMenu({ visible, position, onClose, actions }: ContextMenuProps) {
  if (!visible) return null;

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={onClose}>
      <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onClose}>
        <View
          style={[
            styles.container,
            {
              top: Math.min(position.y, 400),
              left: Math.min(position.x, 200),
            },
          ]}
        >
          {actions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.actionItem,
                action.destructive && styles.destructiveItem,
                index < actions.length - 1 && styles.actionBorder,
              ]}
              onPress={() => {
                onClose();
                action.onPress();
              }}
            >
              {action.icon && (
                <Text style={styles.actionIcon}>{action.icon}</Text>
              )}
              <Text
                style={[
                  styles.actionLabel,
                  action.destructive && styles.destructiveLabel,
                ]}
              >
                {action.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  container: {
    position: 'absolute',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 4,
    minWidth: 180,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  actionBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  actionIcon: {
    fontSize: 18,
    marginRight: 14,
  },
  actionLabel: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  destructiveItem: {},
  destructiveLabel: {
    color: '#e74c3c',
  },
});
