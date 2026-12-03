import React, { createContext, useContext } from 'react';
import { Image, ImageSourcePropType, ScrollView, View, ViewStyle, useWindowDimensions } from 'react-native';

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
