/**
 * TEMPORARY STUB (PR3): the original brandMark module was never committed to git.
 * This rebuilds the mark source from the committed data URI so the web build and
 * screenshots work. Replace with the original file when it is restored on main.
 */
import type { ImageSourcePropType } from 'react-native';
import { BRAND_MARK_DATA_URI } from './brandMarkData';

export const BRAND_MARK_SOURCE: ImageSourcePropType = { uri: BRAND_MARK_DATA_URI };
