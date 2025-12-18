import axios from 'axios';
import { XMLParser } from 'fast-xml-parser';
import { config } from '../config/config';
import { logger } from '../logger';

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  parseTagValue: true,
  parseAttributeValue: true
});

export interface RawMake {
  Make_ID: number;
  Make_Name: string;
}

export interface RawVehicleType {
  VehicleTypeId: number;
  VehicleTypeName: string;
}

export class NhtsaClient {
  private baseUrl: string;

  constructor(baseUrl = config.nhtsaBaseUrl) {
    this.baseUrl = baseUrl;
  }

    async getAllMakes(): Promise<RawMake[]> {
    const url = `${this.baseUrl}/getallmakes?format=XML`;
    logger.info({ url }, 'Fetching all makes from NHTSA');

    try {
      const res = await axios.get(url, { responseType: 'text', timeout: 30000 });
      const json = parser.parse(res.data);

      const resultsNode =
        json.Response?.Results?.AllVehicleMakes ??
        json.Response?.Results?.Make ??
        json.Response?.Results ??
        [];

      const arr = Array.isArray(resultsNode) ? resultsNode : [resultsNode];

      const mapped: RawMake[] = arr
        .map((m: any) => ({
          Make_ID: Number(
            m.Make_ID ?? m.MakeId ?? m.Make_ID ?? m.MakeId ?? m.ID
          ),
          Make_Name: String(
            m.Make_Name ?? m.MakeName ?? m.Name ?? m.make_name ?? 'UNKNOWN'
          )
        }))
        // Filtramos entradas sin ID válido
        .filter(m => !Number.isNaN(m.Make_ID));

      logger.info(
        { count: mapped.length },
        'Parsed makes from NHTSA XML'
      );

      return mapped;
    } catch (err: any) {
      logger.error({ err: err?.message }, 'Failed to fetch all makes');
      throw err;
    }
  }

  async getVehicleTypesForMakeId(makeId: number): Promise<RawVehicleType[]> {
    const url = `${this.baseUrl}/GetVehicleTypesForMakeId/${makeId}?format=xml`;
    logger.debug({ url }, 'Fetching vehicle types for make');
    try {
      const res = await axios.get(url, { responseType: 'text', timeout: 30000 });
      const json = parser.parse(res.data);
      const results =
        json.Response?.Results?.VehicleTypesForMakeIds ??
        json.Response?.Results?.VehicleTypesForMakeId ??
        json.Response?.Results ??
        [];
      const arr = Array.isArray(results) ? results : [results];

      return arr
        .filter((vt: any) => vt)
        .map((vt: any) => ({
          VehicleTypeId: Number(vt.VehicleTypeId ?? vt.Vehicle_Type_ID ?? vt.VehicleType_ID),
          VehicleTypeName: String(
            vt.VehicleTypeName ?? vt.Vehicle_Type_Name ?? vt.VehicleType_Name
          )
        }))
        .filter(vt => !Number.isNaN(vt.VehicleTypeId));
    } catch (err: any) {
      logger.error({ err: err?.message, makeId }, 'Failed to fetch vehicle types for make');
      throw err;
    }
  }
}
