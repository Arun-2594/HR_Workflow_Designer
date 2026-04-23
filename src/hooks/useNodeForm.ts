import { useState, useEffect } from 'react';
import type { Automation } from '../types';
import { getAutomations } from '../api';

export function useNodeForm() {
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getAutomations()
      .then(setAutomations)
      .finally(() => setIsLoading(false));
  }, []);

  return { automations, isLoading };
}
