
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import {
  Equipment,
  equipments,
} from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 5;

  private readonly types = [
    'camera',
    'laptop',
    'sensor',
    'projector',
  ];

  private readonly statuses = [
    'available',
    'borrowed',
    'repair',
  ];

  private validate(data: any, partial = false) {
    if (!partial || data.name !== undefined) {
      if (
        typeof data.name !== 'string' ||
        data.name.trim().length < 1 ||
        data.name.length > 120
      ) {
        throw new BadRequestException('name ต้องมีความยาว 1-120 อักขระ');
      }
    }

    if (!partial || data.type !== undefined) {
      if (!this.types.includes(data.type)) {
        throw new BadRequestException('type ไม่ถูกต้อง');
      }
    }

    if (!partial || data.status !== undefined) {
      if (!this.statuses.includes(data.status)) {
        throw new BadRequestException('status ไม่ถูกต้อง');
      }
    }

    if (!partial || data.pricePerDay !== undefined) {
      if (
        !Number.isInteger(data.pricePerDay) ||
        data.pricePerDay < 0 ||
        data.pricePerDay > 5000
      ) {
        throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็ม 0-5000');
      }
    }

    if (!partial || data.year !== undefined) {
      if (
        !Number.isInteger(data.year) ||
        data.year < 2550 ||
        data.year > 2569
      ) {
        throw new BadRequestException('year ต้องอยู่ระหว่าง 2550-2569');
      }
    }
  }

  findAll(type?: string, status?: string) {
    if (type && !this.types.includes(type)) {
      throw new BadRequestException('type ไม่ถูกต้อง');
    }

    if (status && !this.statuses.includes(status)) {
      throw new BadRequestException('status ไม่ถูกต้อง');
    }

    return this.items.filter((item) => {
      return (
        (!type || item.type === type) &&
        (!status || item.status === status)
      );
    });
  }

  search(q: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('กรุณาระบุ q');
    }

    const keyword = q.toLowerCase();

    return this.items.filter((item) =>
      item.name.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number) {
    const item = this.items.find((e) => e.id === id);

    if (!item) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }

    return item;
  }

  create(data: any) {
    this.validate(data);

    const item: Equipment = {
      id: this.nextId++,
      ...data,
    };

    this.items.push(item);
    return item;
  }

  update(id: number, data: any) {
    const item = this.findOne(id);
    this.validate(data, true);

    Object.assign(item, data);
    return item;
  }

  remove(id: number) {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}
