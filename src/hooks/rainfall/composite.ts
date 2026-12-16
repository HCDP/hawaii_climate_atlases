import { useRainfallStations } from "./stations";
import { useRainfallIsohyets } from "./isohyets";
import { useRainfallGrids } from "./grids";
import { Units, Period, Month, Hour } from "@/lib";

/**
 * Composite hook that fetches all rainfall-related data:
 * - RF Atlas stations
 * - Other stations
 * - Isohyets
 * - Grid data for selected period
 */
export function useRainfallComposite(
  selectedUnits: Units,
  selectedPeriod: Period,
  _month?: Month,
  _hour?: Hour,
  enabled = true,
  includeIsohyets = true
) {
  const {
    stations: rfStations,
    isLoading: rfStationsLoading,
  } = useRainfallStations(undefined, enabled);
  
  const {
    stations: otherStations,
    isLoading: otherStationsLoading,
  } = useRainfallStations("other", enabled);
  
  const {
    featureCollections,
    isLoading: isohyetsLoading,
  } = useRainfallIsohyets(selectedUnits, enabled && includeIsohyets);
  
  const {
    asciiGrid,
    isLoading: gridsLoading,
  } = useRainfallGrids(selectedUnits, Period[selectedPeriod], enabled);
  
  const allDataLoaded = enabled &&
    !!rfStations &&
    !!otherStations &&
    (!includeIsohyets || !!featureCollections) &&
    !!asciiGrid;
    
  const isLoading = enabled && (
    rfStationsLoading ||
    otherStationsLoading ||
    isohyetsLoading ||
    gridsLoading
  );
    
  return {
    rfStations,
    otherStations,
    featureCollections,
    asciiGrid,
    allDataLoaded,
    isLoading,
  };
}
