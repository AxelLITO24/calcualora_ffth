/**
 * Constants for Fiber Optic Link Budget Calculation
 */
export const FIBER_CONSTANTS = {
  FIBER_ATTENUATION_DB_KM: 0.35,
  SPLICE_LOSS_DB: 0.10,
  CONNECTOR_LOSS_DB: 0.50,
  TRANSMITTER_POWER_DBM: 0.0,
  RECEIVER_SENSITIVITY_DBM: -28.0,
};

export interface CalculationInputs {
  distanceKm: number;
  splicesCount: number;
  connectorsCount: number;
}

export interface CalculationResults {
  fiberLoss: number;
  splicesLoss: number;
  connectorsLoss: number;
  totalLoss: number;
  arrivalPower: number;
  margin: number;
  isViable: boolean;
}

export function calculateLinkBudget(inputs: CalculationInputs): CalculationResults {
  const { distanceKm, splicesCount, connectorsCount } = inputs;
  
  const fiberLoss = distanceKm * FIBER_CONSTANTS.FIBER_ATTENUATION_DB_KM;
  const splicesLoss = splicesCount * FIBER_CONSTANTS.SPLICE_LOSS_DB;
  const connectorsLoss = connectorsCount * FIBER_CONSTANTS.CONNECTOR_LOSS_DB;
  
  const totalLoss = fiberLoss + splicesLoss + connectorsLoss;
  const arrivalPower = FIBER_CONSTANTS.TRANSMITTER_POWER_DBM - totalLoss;
  const margin = arrivalPower - FIBER_CONSTANTS.RECEIVER_SENSITIVITY_DBM;
  
  return {
    fiberLoss,
    splicesLoss,
    connectorsLoss,
    totalLoss,
    arrivalPower,
    margin,
    isViable: margin >= 0,
  };
}
