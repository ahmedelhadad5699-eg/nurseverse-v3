import React, { createContext, useContext } from 'react';
import { Image, ImageSourcePropType, ScrollView, Text, TextInput, TouchableOpacity, View, ViewStyle, useWindowDimensions } from 'react-native';

/**
 * Pixel-faithful layout helper. Screens are laid out in the coordinate
 * space of the owner's design image (designW x designH) and scaled to the
 * phone width, so positions, sizes and spacing match the design 1:1.
 * The background is the owner's own artwork with the live UI erased.
 */
interface Ctx {
  k: number;
  u: (n: number) => number;
}
const DesignCtx = createContext<Ctx>({ k: 1, u: (n) => n });
export const useDesign = () => useContext(DesignCtx);

interface CanvasProps {
  bg: ImageSourcePropType;
  designW: number;
  designH: number;
  children: React.ReactNode;
  /** Extra background color behind the image (matches its edges). */
  backgroundColor?: string;
  /** Multiplier for UI coordinates measured on a down-scaled view of the design. */
  coordScale?: number;
}

export default function DesignCanvas({ bg, designW, designH, children, backgroundColor, coordScale = 1 }: CanvasProps) {
  const { width } = useWindowDimensions();
  const W = Math.min(width, 480);
  const k = W / designW;
  const u = (n: number) => n * k * coordScale;
  return (
    <DesignCtx.Provider value={{ k: k * coordScale, u }}>
      <ScrollView
        style={{ flex: 1, backgroundColor: backgroundColor ?? '#03101e' }}
        contentContainerStyle={{ alignItems: 'center' }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ width: W, height: designH * k }}>
          <Image
            source={bg}
            style={{ position: 'absolute', left: 0, top: 0, width: W, height: designH * k }}
            resizeMode="stretch"
            accessibilityIgnoresInvertColors
          />
          {children}
        </View>
      </ScrollView>
    </DesignCtx.Provider>
  );
}

interface BoxProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  style?: ViewStyle | ViewStyle[];
  children?: React.ReactNode;
}

/** Absolutely positioned box in design pixels. */
export function Box({ x, y, w, h, style, children }: BoxProps) {
  const { u } = useDesign();
  return (
    <View
      style={[
        {
          position: 'absolute',
          left: u(x),
          top: u(y),
          width: w === undefined ? undefined : u(w),
          height: h === undefined ? undefined : u(h),
        },
        style as ViewStyle,
      ]}
    >
      {children}
    </View>
  );
}

interface DTextProps {
  x: number;
  y: number;
  w?: number;
  size: number;
  color?: string;
  weight?: '400' | '500' | '600' | '700' | '800';
  align?: 'left' | 'center' | 'right';
  lh?: number;
  ls?: number;
  children: React.ReactNode;
}

/** Text placed at design coordinates; size, line height and spacing are design px. */
export function DText({ x, y, w, size, color = '#FFFFFF', weight = '400', align = 'left', lh, ls, children }: DTextProps) {
  const { u } = useDesign();
  return (
    <Box x={x} y={y} w={w}>
      <Text
        style={{
          color,
          fontSize: u(size),
          fontWeight: weight,
          textAlign: align,
          lineHeight: lh ? u(lh) : undefined,
          letterSpacing: ls ? u(ls) : undefined,
        }}
      >
        {children}
      </Text>
    </Box>
  );
}

interface DInputProps {
  x: number;
  y: number;
  w: number;
  h: number;
  size: number;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  secure?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric';
  autoCapitalize?: 'none' | 'words' | 'sentences';
  onSubmitEditing?: () => void;
  placeholderColor?: string;
}

/** Transparent text field over the artwork. */
export function DInput({ x, y, w, h, size, value, onChangeText, placeholder, secure, keyboardType, autoCapitalize = 'none', onSubmitEditing, placeholderColor = '#A9C3E0' }: DInputProps) {
  const { u } = useDesign();
  return (
    <Box x={x} y={y} w={w} h={h}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={placeholderColor}
        secureTextEntry={secure}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        onSubmitEditing={onSubmitEditing}
        accessibilityLabel={placeholder}
        style={
          {
            flex: 1,
            color: '#F2F8FF',
            fontSize: u(size),
            paddingVertical: 0,
            paddingHorizontal: 0,
            outlineStyle: 'none',
          } as never
        }
      />
    </Box>
  );
}

interface HitProps {
  x: number;
  y: number;
  w: number;
  h: number;
  onPress: () => void;
  label: string;
}

/** Invisible touch target over artwork. */
export function Hit({ x, y, w, h, onPress, label }: HitProps) {
  return (
    <Box x={x} y={y} w={w} h={h}>
      <TouchableOpacity style={{ flex: 1 }} onPress={onPress} accessibilityRole="button" accessibilityLabel={label} />
    </Box>
  );
}
