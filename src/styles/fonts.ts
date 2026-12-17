export const FONTS = {
  light: 'OpenSans-Light',
  lightItalic: 'OpenSans-LightItalic',
  regular: 'OpenSans-Regular',
  italic: 'OpenSans-Italic',
  medium: 'OpenSans-Medium',
  mediumItalic: 'OpenSans-MediumItalic',
  semiBold: 'OpenSans-SemiBold',
  semiBoldItalic: 'OpenSans-SemiBoldItalic',
  bold: 'OpenSans-Bold',
  boldItalic: 'OpenSans-BoldItalic',
  extraBold: 'OpenSans-ExtraBold',
  extraBoldItalic: 'OpenSans-ExtraBoldItalic',
  condensedLight: 'OpenSans_Condensed-Light',
  condensedBold: 'OpenSans_Condensed-Bold',
  semiCondensedLight: 'OpenSans_SemiCondensed-Light',
  semiCondensedLightItalic: 'OpenSans_SemiCondensed-LightItalic',
  semiCondensedBoldItalic: 'OpenSans_SemiCondensed-BoldItalic',
} as const;

export type FontFamily = (typeof FONTS)[keyof typeof FONTS];
