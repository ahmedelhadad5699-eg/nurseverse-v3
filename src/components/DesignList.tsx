import React from 'react';
import { ScrollView, View } from 'react-native';
import { Box, useDesign } from './DesignCanvas';
import { COLORS } from '../theme';

/** A clipped, scrollable region placed at design coords; rows are absolute-positioned children (design px). */
export function DesignList({
  x,
  y,
  w,
  h,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  children: React.ReactNode;
}) {
  return (
    <Box x={x} y={y} w={w} h={h} style={{ overflow: 'hidden' }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled
        keyboardShouldPersistTaps="handled"
        style={{ flex: 1, maxWidth: '100%' }}
        contentContainerStyle={{ maxWidth: '100%' }}
      >
        {children}
      </ScrollView>
    </Box>
  );
}

export function DesignRow({
  w,
  h,
  gap,
  children,
}: {
  w: number;
  h: number;
  gap: number;
  children: React.ReactNode;
}) {
  const { u } = useDesign();
  return (
    <View
      style={{
        width: u(w),
        maxWidth: '100%',
        minHeight: u(h),
        marginBottom: u(gap),
        borderRadius: u(16),
        borderWidth: Math.max(1, u(1.5)),
        borderColor: COLORS.borderArtwork,
        backgroundColor: COLORS.surfaceArtwork,
        overflow: 'hidden',
      }}
    >
      {children}
    </View>
  );
}
