import { ShoppingAgentState } from '../state/ShoppingAgentState';
import { erpService } from '../../services/erp/ERPService';
import { Product } from '../../types/product';

export async function validateERPAvailabilityNode(
  state: ShoppingAgentState
): Promise<Partial<ShoppingAgentState>> {
  const startedAt = Date.now();

  try {
    const candidatesToValidate: Product[] =
      state.personalizedProducts && state.personalizedProducts.length > 0
        ? state.personalizedProducts.map(p => p.product)
        : state.rankedProducts && state.rankedProducts.length > 0
        ? state.rankedProducts.map(p => p.product)
        : state.candidateProducts;

    if (!candidatesToValidate || candidatesToValidate.length === 0) {
      return {
        validInventoryProducts: [],
        executionTrace: [
          ...state.executionTrace,
          {
            node: 'validateERPAvailability',
            startedAt,
            completedAt: Date.now(),
            durationMs: 0,
            details: { candidatesValidated: 0, validCount: 0 }
          }
        ]
      };
    }

    // Extract location constraint if present in query / intent
    const location = extractLocation(state.query);
    const validProducts: Product[] = [];
    const maxPriceLimit = state.intent?.maxPrice;

    for (const product of candidatesToValidate) {
      const pId = product.productId || product.id!;
      const erpAvailability = await erpService.getAvailability(pId, location);

      // 1. Operational Stock Verification (Total Available > 0)
      if (!erpAvailability.isAvailable || erpAvailability.totalQuantityAvailable <= 0) {
        continue; // Exclude out-of-stock items
      }

      // 2. Authoritative Price Check (ERP price overrides local price)
      if (maxPriceLimit !== null && maxPriceLimit !== undefined) {
        if (erpAvailability.effectivePrice > maxPriceLimit) {
          console.warn(
            `[validateERPAvailabilityNode] Product ${pId} excluded: ERP price ₹${erpAvailability.effectivePrice} exceeds budget limit ₹${maxPriceLimit}`
          );
          continue; // ERP operational price overrides local catalog price!
        }
      }

      // 3. Size Variant Check
      if (state.intent?.size && state.intent.size.length > 0) {
        const reqSizes = state.intent.size.map(s => s.toLowerCase().trim());
        const hasSize = erpAvailability.availableSizes.some(as =>
          reqSizes.some(rs => as.toLowerCase().trim() === rs || as.toLowerCase().includes(rs))
        );
        if (!hasSize) {
          continue; // Requested size not available in ERP
        }
      }

      // 4. Color Variant Check with Color Palette Synonym Matching
      if (state.intent?.color && state.intent.color.length > 0) {
        const reqColors = state.intent.color.map(c => c.toLowerCase().trim());
        const hasColor = erpAvailability.availableColors.some(ac => {
          const acNorm = ac.toLowerCase();
          return reqColors.some(rc => matchesColorSynonym(rc, acNorm));
        });
        if (!hasColor) {
          continue; // Requested color not available in ERP
        }
      }

      // 5. Regional Fulfillment / Serviceability Check
      if (location && !erpAvailability.serviceableToLocation) {
        continue; // Not serviceable to requested location
      }

      // Grounded ERP Fulfillment Reasons
      const erpMatchReasons = [...(product.matchReasons || [])];

      if (erpAvailability.availableWarehouses.length > 0) {
        const topWh = erpAvailability.availableWarehouses[0];
        erpMatchReasons.push(`Fulfillment via ${topWh.warehouseName} (${topWh.quantityAvailable} units available)`);
      }

      if (location) {
        erpMatchReasons.push(`Verified express fulfillment to ${location}`);
      }

      // Attach authoritative ERP data to product domain model
      const validatedProduct: Product = {
        ...product,
        price: erpAvailability.effectivePrice,
        stockStatus: erpAvailability.status === 'AVAILABLE' ? 'IN_STOCK' : (erpAvailability.status === 'LOW_STOCK' ? 'LOW_STOCK' : 'OUT_OF_STOCK'),
        inventoryCount: erpAvailability.totalQuantityAvailable,
        availableSizes: erpAvailability.availableSizes,
        matchReasons: erpMatchReasons.slice(0, 4),
        attributes: {
          ...product.attributes,
          erpQuantityAvailable: String(erpAvailability.totalQuantityAvailable),
          erpWarehouses: erpAvailability.availableWarehouses.map(w => w.warehouseId),
          fulfillmentEstimate: erpAvailability.fulfillmentEstimate,
          erpValidatedAt: new Date().toISOString()
        }
      };

      validProducts.push(validatedProduct);
    }

    const completedAt = Date.now();
    return {
      validInventoryProducts: validProducts,
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'validateERPAvailability',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: {
            candidatesChecked: candidatesToValidate.length,
            validCount: validProducts.length,
            locationFiltered: Boolean(location)
          }
        }
      ]
    };
  } catch (err: any) {
    const completedAt = Date.now();
    return {
      errors: [...state.errors, `validateERPAvailability error: ${err?.message || err}`],
      executionTrace: [
        ...state.executionTrace,
        {
          node: 'validateERPAvailability',
          startedAt,
          completedAt,
          durationMs: completedAt - startedAt,
          details: { error: String(err) }
        }
      ]
    };
  }
}

function matchesColorSynonym(reqColor: string, actualColor: string): boolean {
  if (actualColor.includes(reqColor) || reqColor.includes(actualColor)) {
    return true;
  }
  if (reqColor === 'black') {
    return actualColor.includes('onyx') || actualColor.includes('charcoal') || actualColor.includes('midnight') || actualColor.includes('shadow') || actualColor.includes('phantom') || actualColor.includes('gunmetal');
  }
  if (reqColor === 'blue') {
    return actualColor.includes('navy') || actualColor.includes('azure') || actualColor.includes('sapphire') || actualColor.includes('sky') || actualColor.includes('ocean') || actualColor.includes('slate');
  }
  if (reqColor === 'white') {
    return actualColor.includes('ivory') || actualColor.includes('chalk') || actualColor.includes('cream');
  }
  if (reqColor === 'brown') {
    return actualColor.includes('tan') || actualColor.includes('cognac') || actualColor.includes('espresso') || actualColor.includes('mahogany');
  }
  return false;
}

function extractLocation(query: string): string | undefined {
  const q = query.toLowerCase();
  const cities = ['hyderabad', 'bengaluru', 'bangalore', 'mumbai', 'delhi', 'chennai', 'pune', 'kolkata'];
  for (const city of cities) {
    if (q.includes(`in ${city}`) || q.includes(`to ${city}`) || q.includes(`at ${city}`) || q.includes(city)) {
      return city.charAt(0).toUpperCase() + city.slice(1);
    }
  }
  return undefined;
}
