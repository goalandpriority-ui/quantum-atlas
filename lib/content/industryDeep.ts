import type { DeepProfile } from "./deepTypes";
import { aerospaceDefense } from "./deepIndustry/aerospace-defense";
import { agriculture } from "./deepIndustry/agriculture";
import { artificialIntelligenceDataCenters } from "./deepIndustry/artificial-intelligence-data-centers";
import { automotive } from "./deepIndustry/automotive";
import { aviationAirlines } from "./deepIndustry/aviation-airlines";
import { biotechnologyGenomics } from "./deepIndustry/biotechnology-genomics";
import { chemicals } from "./deepIndustry/chemicals";
import { climateEnvironment } from "./deepIndustry/climate-environment";
import { cybersecurity } from "./deepIndustry/cybersecurity";
import { energy } from "./deepIndustry/energy";
import { finance } from "./deepIndustry/finance";
import { governmentPublicSector } from "./deepIndustry/government-public-sector";
import { healthcare } from "./deepIndustry/healthcare";
import { insurance } from "./deepIndustry/insurance";
import { logistics } from "./deepIndustry/logistics";
import { manufacturing } from "./deepIndustry/manufacturing";
import { materialsScience } from "./deepIndustry/materials-science";
import { oilGasMining } from "./deepIndustry/oil-gas-mining";
import { pharmaceuticals } from "./deepIndustry/pharmaceuticals";
import { retailConsumerGoods } from "./deepIndustry/retail-consumer-goods";
import { semiconductorsElectronics } from "./deepIndustry/semiconductors-electronics";
import { spaceDefense } from "./deepIndustry/space-defense";
import { telecommunications } from "./deepIndustry/telecommunications";
import { transportation } from "./deepIndustry/transportation";

// Deep-dive profiles for industry pages, keyed by industry slug.
export const industryDeep: Record<string, DeepProfile> = {
  "aerospace-defense": aerospaceDefense,
  "agriculture": agriculture,
  "artificial-intelligence-data-centers": artificialIntelligenceDataCenters,
  "automotive": automotive,
  "aviation-airlines": aviationAirlines,
  "biotechnology-genomics": biotechnologyGenomics,
  "chemicals": chemicals,
  "climate-environment": climateEnvironment,
  "cybersecurity": cybersecurity,
  "energy": energy,
  "finance": finance,
  "government-public-sector": governmentPublicSector,
  "healthcare": healthcare,
  "insurance": insurance,
  "logistics": logistics,
  "manufacturing": manufacturing,
  "materials-science": materialsScience,
  "oil-gas-mining": oilGasMining,
  "pharmaceuticals": pharmaceuticals,
  "retail-consumer-goods": retailConsumerGoods,
  "semiconductors-electronics": semiconductorsElectronics,
  "space-defense": spaceDefense,
  "telecommunications": telecommunications,
  "transportation": transportation,
};
