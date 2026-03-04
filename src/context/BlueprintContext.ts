import { createContext } from 'react';
import type { BlueprintContextType } from '../types/blueprintType';

export const BlueprintContext = createContext<BlueprintContextType | undefined>(undefined);