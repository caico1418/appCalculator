import {  Text, TextProps } from 'react-native'
import React from 'react'
import { globalStyles } from '@/styles/global-styles';

interface Props extends TextProps {
  variant?: 'h1' | 'h2';
}

const ThemeText = ({ children, variant = 'h1', ...rest }: Props) => { // ..rest indica para que pueda usar todas las properties de TextProps
  return (
    
      <Text style={[
        { color: 'white' },
        variant === 'h1' && globalStyles.mainResult,
        variant === 'h2' && globalStyles.subResult,
      ]}
      numberOfLines={1}
      adjustsFontSizeToFit
      {...rest} // para esparsir todas las properties
      >{children}</Text>
    
  )
}

export default ThemeText