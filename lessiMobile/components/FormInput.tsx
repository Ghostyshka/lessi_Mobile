import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {TextInput} from 'react-native-paper';
import {EyeIcon, EyeOffIcon} from 'lucide-react-native';
import {palette} from '@/src/theme/palette';

type Props = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  secure?: boolean;
};

export default function FormInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  secure,
}: Props) {
  const [visible, setVisible] = React.useState(false);

  return (
    <View style={{marginBottom: 12}}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        mode="outlined"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secure && !visible}
        style={styles.textInput}
        theme={{
          colors: {
            outline: error ? palette.error : palette.border,
            primary: palette.secondaryAccent,
            onSurface: palette.textPrimary,
            onSurfaceVariant: palette.borderMuted,
            surface: palette.secondaryBackground,
          },
        }}
        right={
          secure ? (
            <TextInput.Icon
              icon={() =>
                visible ? (
                  <EyeOffIcon size={20} color={palette.textPrimary} />
                ) : (
                  <EyeIcon size={20} color={palette.textPrimary} />
                )
              }
              onPress={() => setVisible(!visible)}
            />
          ) : undefined
        }
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  inputLabel: {
    color: palette.textSecondary,
    fontSize: 14,
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: palette.secondaryBackground,
    color: palette.textPrimary,
  },
  errorText: {
    color: palette.error,
    fontSize: 12,
    marginTop: 4,
  },
});
