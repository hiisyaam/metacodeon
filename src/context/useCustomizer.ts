import { useContext } from 'react';

import { CustomizerCtx, type CustomizerValue } from './customizerStore';

export function useCustomizer(): CustomizerValue {
  const v = useContext(CustomizerCtx);
  if (!v) throw new Error('useCustomizer must be used inside <CustomizerProvider>');
  return v;
}
