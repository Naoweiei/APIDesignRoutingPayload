
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { Menu, menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 5;

  private readonly categories = [
    'rice',
    'noodle',
    'drink',
    'dessert',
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

    if (!partial || data.shop !== undefined) {
      if (
        typeof data.shop !== 'string' ||
        data.shop.trim().length < 1 ||
        data.shop.length > 60
      ) {
        throw new BadRequestException('shop ต้องมีความยาว 1-60 อักขระ');
      }
    }

    if (!partial || data.category !== undefined) {
      if (!this.categories.includes(data.category)) {
        throw new BadRequestException('category ไม่ถูกต้อง');
      }
    }

    if (!partial || data.price !== undefined) {
      if (
        !Number.isInteger(data.price) ||
        data.price < 10 ||
        data.price > 500
      ) {
        throw new BadRequestException('price ต้องเป็นจำนวนเต็ม 10-500');
      }
    }

    if (!partial || data.spicyLevel !== undefined) {
      if (
        !Number.isInteger(data.spicyLevel) ||
        data.spicyLevel < 0 ||
        data.spicyLevel > 5
      ) {
        throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็ม 0-5');
      }
    }
  }

  findAll(shop?: string, maxPrice?: string) {
    let price: number | undefined;

    if (maxPrice !== undefined) {
      price = Number(maxPrice);

      if (
        maxPrice.trim() === '' ||
        !Number.isInteger(price) ||
        price < 0
      ) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
    }

    return this.items.filter((item) => {
      return (
        (!shop || item.shop === shop) &&
        (price === undefined || item.price <= price)
      );
    });
  }

  search(q: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('กรุณาระบุ q');
    }

    const keyword = q.toLowerCase();

    return this.items.filter((item) => {
      return (
        item.name.toLowerCase().includes(keyword) ||
        item.shop.toLowerCase().includes(keyword)
      );
    });
  }

  findOne(id: number) {
    const item = this.items.find((m) => m.id === id);

    if (!item) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }

    return item;
  }

  create(data: any) {
    this.validate(data);

    const item: Menu = {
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
