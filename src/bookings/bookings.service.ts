
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { Booking, bookings } from './bookings.data.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 5;

  private readonly rooms = [
    'R301',
    'R302',
    'R401',
    'R402',
  ];

  private validate(data: any, partial = false) {
    if (!partial || data.room !== undefined) {
      if (!this.rooms.includes(data.room)) {
        throw new BadRequestException('room ไม่ถูกต้อง');
      }
    }

    if (!partial || data.bookedBy !== undefined) {
      if (
        typeof data.bookedBy !== 'string' ||
        data.bookedBy.trim().length < 1 ||
        data.bookedBy.length > 80
      ) {
        throw new BadRequestException('bookedBy ต้องมีความยาว 1-80 อักขระ');
      }
    }

    if (!partial || data.date !== undefined) {
      if (
        typeof data.date !== 'string' ||
        !/^\d{4}-\d{2}-\d{2}$/.test(data.date)
      ) {
        throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
      }

      const [year, month, day] = data.date.split('-').map(Number);
      const date = new Date(Date.UTC(year, month - 1, day));

      if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
      ) {
        throw new BadRequestException('date ไม่ใช่วันที่ที่ถูกต้อง');
      }
    }

    if (!partial || data.startHour !== undefined) {
      if (
        !Number.isInteger(data.startHour) ||
        data.startHour < 8 ||
        data.startHour > 18
      ) {
        throw new BadRequestException('startHour ต้องเป็นจำนวนเต็ม 8-18');
      }
    }

    if (!partial || data.hours !== undefined) {
      if (
        !Number.isInteger(data.hours) ||
        data.hours < 1 ||
        data.hours > 4
      ) {
        throw new BadRequestException('hours ต้องเป็นจำนวนเต็ม 1-4');
      }
    }
  }

  findAll(room?: string, date?: string) {
    if (room && !this.rooms.includes(room)) {
      throw new BadRequestException('room ไม่ถูกต้อง');
    }

    if (date !== undefined) {
      this.validate({ date }, true);
    }

    return this.items.filter((item) => {
      return (
        (!room || item.room === room) &&
        (!date || item.date === date)
      );
    });
  }

  search(q: string) {
    if (!q || !q.trim()) {
      throw new BadRequestException('กรุณาระบุ q');
    }

    const keyword = q.toLowerCase();

    return this.items.filter((item) =>
      item.bookedBy.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number) {
    const item = this.items.find((b) => b.id === id);

    if (!item) {
      throw new NotFoundException(`ไม่พบการจองรหัส ${id}`);
    }

    return item;
  }

  create(data: any) {
    this.validate(data);

    const item: Booking = {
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
