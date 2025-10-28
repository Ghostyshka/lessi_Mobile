import React from 'react';
import {StyleSheet} from 'react-native';
import {Button} from 'react-native-paper';
import {palette} from '@/src/theme/palette';

type Props = {
  label: string;
  onPress: () => void;
  rounded?: boolean;
};

export default function PrimaryButton({
  label,
  onPress,
  rounded = false,
}: Props) {
  return (
    <Button
      mode="contained"
      onPress={onPress}
      style={[
        styles.button,
        {
          borderRadius: rounded ? 24 : 6,
          backgroundColor: palette.primaryAccent,
        },
      ]}
      contentStyle={{height: 48}}
      labelStyle={{
        fontSize: 14,
        fontWeight: '500',
        color: palette.textPrimary,
      }}>
      {label}
    </Button>
  );
}

const styles = StyleSheet.create({
  button: {marginTop: 10},
});
