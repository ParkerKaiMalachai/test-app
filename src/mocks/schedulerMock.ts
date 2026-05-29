import type { SchedulerResponse } from '@/types/scheduler'

export const TZ = '+10:00'
export const RESTAURANT_TZ = 'Asia/Vladivostok'
export const DAY_COUNT = 5

function at(day: string, time: string): string {
  if (time.includes('.')) {
    return `${day}T${time}000${TZ}`
  }
  return `${day}T${time}.000${TZ}`
}

function formatDay(date: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: RESTAURANT_TZ }).format(date)
}

function addDays(base: Date, n: number): Date {
  const d = new Date(base)
  d.setDate(d.getDate() + n)
  return d
}

export function createSchedulerMock(): SchedulerResponse {
  const today = new Date()
  const available_days = Array.from({ length: DAY_COUNT }, (_, i) => formatDay(addDays(today, i)))
  const [d0, d1, d2, d3, d4] = available_days as [string, string, string, string, string]

  return {
    available_days,
    current_day: d0,
    restaurant: {
      id: 11100,
      timezone: RESTAURANT_TZ,
      restaurant_name: 'Супра',
      opening_time: '11:00',
      closing_time: '23:40',
    },
    tables: [
      {
        id: '9a4971b5-5598-4a00-8b09-a0e2573d03aa',
        capacity: 4,
        number: '51',
        zone: '1 этаж',
        orders: [
          {
            id: '8ed4dfd6-ed9b-4230-9399-e271d2ba00d0',
            status: 'New',
            start_time: at(d0, '12:32:47.885'),
            end_time: at(d0, '13:01:41.598'),
          },
          {
            id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
            status: 'Bill',
            start_time: at(d0, '18:15:00'),
            end_time: at(d0, '19:45:30'),
          },
          {
            id: 'o-51-d1-1',
            status: 'Closed',
            start_time: at(d1, '12:00:00'),
            end_time: at(d1, '13:30:00'),
          },
          {
            id: 'o-51-d2-1',
            status: 'New',
            start_time: at(d2, '14:00:00'),
            end_time: at(d2, '15:30:00'),
          },
          {
            id: 'o-51-d3-1',
            status: 'Bill',
            start_time: at(d3, '18:02:00'),
            end_time: at(d3, '18:30:00'),
          },
          {
            id: 'o-51-d4-1',
            status: 'Banquet',
            start_time: at(d4, '19:00:00'),
            end_time: at(d4, '22:00:00'),
          },
        ],
        reservations: [
          {
            id: 1789,
            name_for_reservation: 'Алина',
            num_people: 4,
            phone_number: '+79991234567',
            status: 'Новая',
            seating_time: at(d0, '14:00:00'),
            end_time: at(d0, '15:30:00'),
          },
          {
            id: 1790,
            name_for_reservation: 'Дмитрий',
            num_people: 2,
            phone_number: '+79997654321',
            status: 'Открыт',
            seating_time: at(d0, '20:00:00'),
            end_time: at(d0, '21:30:00'),
          },
          {
            id: 1791,
            name_for_reservation: 'Петр',
            num_people: 3,
            phone_number: '+79991111111',
            status: 'Новая',
            seating_time: at(d1, '13:00:00'),
            end_time: at(d1, '14:30:00'),
          },
          {
            id: 1792,
            name_for_reservation: 'София',
            num_people: 2,
            phone_number: '+79992222222',
            status: 'Заявка',
            seating_time: at(d3, '17:31:00'),
            end_time: at(d3, '19:30:00'),
          },
        ],
      },
      {
        id: 'b2c8d9e0-1234-5678-90ab-cdef12345678',
        capacity: 2,
        number: '12',
        zone: '1 этаж',
        orders: [
          {
            id: 'order-12-d0-closed',
            status: 'Closed',
            start_time: at(d0, '11:20:00'),
            end_time: at(d0, '12:05:00'),
          },
          {
            id: 'order-12-d1-new',
            status: 'New',
            start_time: at(d1, '12:30:00'),
            end_time: at(d1, '13:15:00'),
          },
          {
            id: 'order-12-d3-bill',
            status: 'Bill',
            start_time: at(d3, '19:00:00'),
            end_time: at(d3, '20:00:00'),
          },
        ],
        reservations: [
          {
            id: 1801,
            name_for_reservation: 'Павел',
            num_people: 2,
            phone_number: '+79001112233',
            status: 'Живая очередь',
            seating_time: at(d0, '13:10:00'),
            end_time: at(d0, '15:35:00'),
          },
          {
            id: 1802,
            name_for_reservation: 'Наталья',
            num_people: 2,
            phone_number: '+79001112234',
            status: 'Живая очередь',
            seating_time: at(d2, '12:00:00'),
            end_time: at(d2, '12:25:00'),
          },
          {
            id: 1803,
            name_for_reservation: 'Николай',
            num_people: 2,
            phone_number: '+79001112235',
            status: 'Новая',
            seating_time: at(d4, '21:00:00'),
            end_time: at(d4, '22:00:00'),
          },
        ],
      },
      {
        id: 'c3d9e0f1-2345-6789-01bc-def234567890',
        capacity: 6,
        number: '33',
        zone: '1 этаж',
        orders: [
          {
            id: 'o-33-d1-1',
            status: 'New',
            start_time: at(d1, '11:30:00'),
            end_time: at(d1, '12:45:00'),
          },
          {
            id: 'o-33-d4-1',
            status: 'Closed',
            start_time: at(d4, '15:00:00'),
            end_time: at(d4, '16:30:00'),
          },
        ],
        reservations: [
          {
            id: 1810,
            name_for_reservation: 'Андрей',
            num_people: 6,
            phone_number: '+79161234567',
            status: 'Заявка',
            seating_time: at(d0, '19:00:00'),
            end_time: at(d0, '21:00:00'),
          },
          {
            id: 1811,
            name_for_reservation: 'Мария',
            num_people: 5,
            phone_number: '+79261234567',
            status: 'Закрыт',
            seating_time: at(d0, '12:00:00'),
            end_time: at(d0, '13:45:00'),
          },
          {
            id: 1812,
            name_for_reservation: 'Виктор',
            num_people: 6,
            phone_number: '+79261234568',
            status: 'Открыт',
            seating_time: at(d2, '17:00:00'),
            end_time: at(d2, '19:00:00'),
          },
          {
            id: 1813,
            name_for_reservation: 'Татьяна',
            num_people: 4,
            phone_number: '+79261234569',
            status: 'Новая',
            seating_time: at(d4, '12:30:00'),
            end_time: at(d4, '14:00:00'),
          },
        ],
      },
      {
        id: 'd4e0f1a2-3456-7890-12cd-ef3456789012',
        capacity: 4,
        number: '44',
        zone: '1 этаж',
        orders: [
          {
            id: 'order-44-d0-new-long',
            status: 'New',
            start_time: at(d0, '15:00:00'),
            end_time: at(d0, '17:20:00'),
          },
          {
            id: 'order-44-d2-1',
            status: 'Bill',
            start_time: at(d2, '13:00:00'),
            end_time: at(d2, '14:30:00'),
          },
          {
            id: 'order-44-d4-1',
            status: 'New',
            start_time: at(d4, '20:00:00'),
            end_time: at(d4, '21:30:00'),
          },
        ],
        reservations: [
          {
            id: 1820,
            name_for_reservation: 'Кирилл',
            num_people: 4,
            phone_number: '+79993334455',
            status: 'Заявка',
            seating_time: at(d1, '16:00:00'),
            end_time: at(d1, '17:30:00'),
          },
        ],
      },
      {
        id: 'e5f1a2b3-4567-8901-23de-f45678901234',
        capacity: 8,
        number: '201',
        zone: '2 этаж',
        orders: [
          {
            id: 'order-201-d0-banquet',
            status: 'Banquet',
            start_time: at(d0, '17:00:00'),
            end_time: at(d0, '23:00:00'),
          },
          {
            id: 'order-201-d2-1',
            status: 'New',
            start_time: at(d2, '12:00:00'),
            end_time: at(d2, '14:00:00'),
          },
          {
            id: 'order-201-d4-1',
            status: 'Banquet',
            start_time: at(d4, '18:00:00'),
            end_time: at(d4, '23:00:00'),
          },
        ],
        reservations: [
          {
            id: 1900,
            name_for_reservation: 'Екатерина',
            num_people: 8,
            phone_number: '+79998887766',
            status: 'Открыт',
            seating_time: at(d0, '17:00:00'),
            end_time: at(d0, '23:00:00'),
          },
          {
            id: 1901,
            name_for_reservation: 'Борис',
            num_people: 7,
            phone_number: '+79998887767',
            status: 'Новая',
            seating_time: at(d2, '18:30:00'),
            end_time: at(d2, '22:00:00'),
          },
        ],
      },
      {
        id: 'f6a2b3c4-5678-9012-34ef-567890123456',
        capacity: 4,
        number: '205',
        zone: '2 этаж',
        orders: [
          {
            id: 'order-205-d0-bill',
            status: 'Bill',
            start_time: at(d0, '12:45:00'),
            end_time: at(d0, '14:30:00'),
          },
          {
            id: 'order-205-d0-new-evening',
            status: 'New',
            start_time: at(d0, '21:00:00'),
            end_time: at(d0, '22:15:00'),
          },
          {
            id: 'order-205-d1-1',
            status: 'Closed',
            start_time: at(d1, '11:00:00'),
            end_time: at(d1, '12:00:00'),
          },
          {
            id: 'order-205-d3-1',
            status: 'New',
            start_time: at(d3, '15:30:00'),
            end_time: at(d3, '17:00:00'),
          },
        ],
        reservations: [
          {
            id: 1910,
            name_for_reservation: 'Игорь',
            num_people: 3,
            phone_number: '+79887776655',
            status: 'Новая',
            seating_time: at(d0, '15:30:00'),
            end_time: at(d0, '17:00:00'),
          },
          {
            id: 1911,
            name_for_reservation: 'Людмила',
            num_people: 4,
            phone_number: '+79887776656',
            status: 'Открыт',
            seating_time: at(d3, '19:30:00'),
            end_time: at(d3, '21:00:00'),
          },
        ],
      },
      {
        id: 'a7b3c4d5-6789-0123-45f6-789012345678',
        capacity: 2,
        number: '208',
        zone: '2 этаж',
        orders: [
          {
            id: 'o-208-d1-1',
            status: 'New',
            start_time: at(d1, '14:30:00'),
            end_time: at(d1, '15:45:00'),
          },
          {
            id: 'o-208-d3-1',
            status: 'Bill',
            start_time: at(d3, '12:00:00'),
            end_time: at(d3, '13:00:00'),
          },
        ],
        reservations: [
          {
            id: 1920,
            name_for_reservation: 'Оксана',
            num_people: 2,
            phone_number: '+79003334455',
            status: 'Живая очередь',
            seating_time: at(d0, '11:45:00'),
            end_time: at(d0, '12:10:00'),
          },
          {
            id: 1921,
            name_for_reservation: 'Елена',
            num_people: 2,
            phone_number: '+79004445566',
            status: 'Заявка',
            seating_time: at(d0, '22:30:00'),
            end_time: at(d0, '23:30:00'),
          },
          {
            id: 1922,
            name_for_reservation: 'Артём',
            num_people: 2,
            phone_number: '+79004445567',
            status: 'Новая',
            seating_time: at(d2, '20:00:00'),
            end_time: at(d2, '21:00:00'),
          },
          {
            id: 1923,
            name_for_reservation: 'Сергей',
            num_people: 2,
            phone_number: '+79004445568',
            status: 'Живая очередь',
            seating_time: at(d4, '13:00:00'),
            end_time: at(d4, '13:20:00'),
          },
        ],
      },
      {
        id: 'b8c4d5e6-7890-1234-56a7-890123456789',
        capacity: 20,
        number: 'Б1',
        zone: 'Банкетный зал',
        orders: [
          {
            id: 'banquet-hall-d0-main',
            status: 'Banquet',
            start_time: at(d0, '12:00:00'),
            end_time: at(d0, '14:00:00'),
          },
          {
            id: 'banquet-hall-d0-evening',
            status: 'Banquet',
            start_time: at(d0, '18:30:00'),
            end_time: at(d0, '23:40:00'),
          },
          {
            id: 'banquet-hall-d2-1',
            status: 'Banquet',
            start_time: at(d2, '12:00:00'),
            end_time: at(d2, '16:00:00'),
          },
          {
            id: 'banquet-hall-d4-1',
            status: 'Banquet',
            start_time: at(d4, '18:30:00'),
            end_time: at(d4, '23:40:00'),
          },
        ],
        reservations: [
          {
            id: 2000,
            name_for_reservation: 'Галина',
            num_people: 18,
            phone_number: '+79151112233',
            status: 'Открыт',
            seating_time: at(d0, '12:00:00'),
            end_time: at(d0, '16:00:00'),
          },
          {
            id: 2001,
            name_for_reservation: 'Роман',
            num_people: 20,
            phone_number: '+79162223344',
            status: 'Новая',
            seating_time: at(d0, '18:30:00'),
            end_time: at(d0, '23:40:00'),
          },
          {
            id: 2002,
            name_for_reservation: 'Зоя',
            num_people: 15,
            phone_number: '+79162223345',
            status: 'Заявка',
            seating_time: at(d1, '13:00:00'),
            end_time: at(d1, '16:00:00'),
          },
          {
            id: 2003,
            name_for_reservation: 'Ксения',
            num_people: 20,
            phone_number: '+79162223346',
            status: 'Новая',
            seating_time: at(d3, '18:00:00'),
            end_time: at(d3, '23:00:00'),
          },
        ],
      },
      {
        id: 'c9d5e6f7-8901-2345-67b8-901234567890',
        capacity: 12,
        number: 'Б2',
        zone: 'Банкетный зал',
        orders: [
          {
            id: 'banquet-b2-d0-closed',
            status: 'Closed',
            start_time: at(d0, '11:00:00'),
            end_time: at(d0, '11:50:00'),
          },
          {
            id: 'banquet-b2-d1-1',
            status: 'New',
            start_time: at(d1, '17:00:00'),
            end_time: at(d1, '20:00:00'),
          },
          {
            id: 'banquet-b2-d3-1',
            status: 'Banquet',
            start_time: at(d3, '12:00:00'),
            end_time: at(d3, '15:00:00'),
          },
        ],
        reservations: [
          {
            id: 2010,
            name_for_reservation: 'Фёдор',
            num_people: 10,
            phone_number: '+79163334455',
            status: 'Открыт',
            seating_time: at(d2, '19:00:00'),
            end_time: at(d2, '22:00:00'),
          },
        ],
      },
      {
        id: 'd0e6f7a8-9012-3456-78c9-012345678901',
        capacity: 4,
        number: '52',
        zone: '1 этаж',
        orders: [
          {
            id: 'o-52-d1-1',
            status: 'New',
            start_time: at(d1, '18:00:00'),
            end_time: at(d1, '19:30:00'),
          },
          {
            id: 'o-52-d3-1',
            status: 'Bill',
            start_time: at(d3, '14:00:00'),
            end_time: at(d3, '15:00:00'),
          },
        ],
        reservations: [
          {
            id: 1830,
            name_for_reservation: 'Олег',
            num_people: 3,
            phone_number: '+79995556677',
            status: 'Новая',
            seating_time: at(d0, '16:00:00'),
            end_time: at(d0, '17:30:00'),
          },
          {
            id: 1831,
            name_for_reservation: 'Жанна',
            num_people: 4,
            phone_number: '+79995556678',
            status: 'Закрыт',
            seating_time: at(d4, '17:00:00'),
            end_time: at(d4, '18:30:00'),
          },
        ],
      },
      {
        id: 'e1f7a8b9-0123-4567-89d0-123456789012',
        capacity: 6,
        number: '34',
        zone: '1 этаж',
        orders: [
          {
            id: 'order-34-d0-back-to-back-1',
            status: 'Closed',
            start_time: at(d0, '13:00:00'),
            end_time: at(d0, '14:00:00'),
          },
          {
            id: 'order-34-d0-back-to-back-2',
            status: 'New',
            start_time: at(d0, '14:00:00'),
            end_time: at(d0, '15:30:00'),
          },
          {
            id: 'order-34-d2-1',
            status: 'Bill',
            start_time: at(d2, '11:30:00'),
            end_time: at(d2, '12:45:00'),
          },
          {
            id: 'order-34-d4-1',
            status: 'Closed',
            start_time: at(d4, '13:30:00'),
            end_time: at(d4, '14:30:00'),
          },
        ],
        reservations: [
          {
            id: 1840,
            name_for_reservation: 'Руслан',
            num_people: 5,
            phone_number: '+79996667788',
            status: 'Заявка',
            seating_time: at(d1, '15:00:00'),
            end_time: at(d1, '17:00:00'),
          },
        ],
      },
      {
        id: 'f2a8b9c0-1234-5678-90e1-234567890123',
        capacity: 4,
        number: '210',
        zone: '2 этаж',
        orders: [
          {
            id: 'o-210-d2-1',
            status: 'New',
            start_time: at(d2, '16:00:00'),
            end_time: at(d2, '17:30:00'),
          },
          {
            id: 'o-210-d4-1',
            status: 'Bill',
            start_time: at(d4, '12:00:00'),
            end_time: at(d4, '13:30:00'),
          },
        ],
        reservations: [
          {
            id: 1930,
            name_for_reservation: 'Анна',
            num_people: 4,
            phone_number: '+79990001122',
            status: 'Закрыт',
            seating_time: at(d0, '16:30:00'),
            end_time: at(d0, '18:00:00'),
          },
          {
            id: 1931,
            name_for_reservation: 'Максим',
            num_people: 3,
            phone_number: '+79990001123',
            status: 'Открыт',
            seating_time: at(d2, '19:00:00'),
            end_time: at(d2, '20:30:00'),
          },
          {
            id: 1932,
            name_for_reservation: 'Вера',
            num_people: 4,
            phone_number: '+79990001124',
            status: 'Новая',
            seating_time: at(d4, '20:30:00'),
            end_time: at(d4, '22:00:00'),
          },
        ],
      },
    ],
  }
}

export const schedulerMock = createSchedulerMock()

export function eventDay(iso: string): string {
  return iso.slice(0, 10)
}
