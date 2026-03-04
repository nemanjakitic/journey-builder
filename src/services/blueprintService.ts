import axios from 'axios';
import { Routes } from '../routes/route.constants';
import type { GetBlueprintType } from '../types/blueprintType';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
})

export const getBlueprint = ({ tenantId, blueprintId }: GetBlueprintType) => {

  const response = api.get(`${Routes.BLUEPRINT_ENDPOINT(tenantId, blueprintId)}`)

  return response;
}
