import { useState, useCallback } from 'react';
import type { SimulationResult, ValidationError, WorkflowNode, WorkflowEdge } from '../types';
import { validateWorkflow } from '../utils';
import { simulateWorkflow } from '../api';

export function useSimulate() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);

  const runSimulation = useCallback(
    async (nodes: WorkflowNode[], edges: WorkflowEdge[]) => {
      const errors = validateWorkflow(nodes, edges);
      setValidationErrors(errors);

      if (errors.length > 0) {
        setResult(null);
        return;
      }

      setIsSimulating(true);
      try {
        const res = await simulateWorkflow(nodes, edges);
        setResult(res);
      } catch {
        setResult({ success: false, steps: [], errors: ['Simulation failed unexpectedly'] });
      } finally {
        setIsSimulating(false);
      }
    },
    []
  );

  const reset = useCallback(() => {
    setResult(null);
    setValidationErrors([]);
  }, []);

  return { isSimulating, result, validationErrors, runSimulation, reset };
}
