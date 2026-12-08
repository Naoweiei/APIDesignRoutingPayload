
import type {
  EquipmentType,
  EquipmentStatus,
} from '../equipments.data.js';

export class UpdateEquipmentDto {
  name?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  pricePerDay?: number;
  year?: number;
}
