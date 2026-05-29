<template>
    <div class="order-badge-text p-1 rounded-sm" :style="badgeStyle">{{ badgeStatus }}</div>
</template>

<script setup lang="ts">
import type { OrderStatus, ReservationStatus } from '@/types/scheduler';
import { computed } from 'vue';

const props = defineProps<{
    status: OrderStatus | ReservationStatus
}>()

type BadgeTypes = 'first' | 'second' | 'third' | 'fourth' | 'default'

const orderTypes: Record<OrderStatus | ReservationStatus, BadgeTypes> = {
    New: 'first',
    Closed: 'first',
    'Живая очередь': 'first',
    Закрыт: 'first',
    Bill: 'second',
    Открыт: 'second',
    Новая: 'third',
    Заявка: 'fourth',
    Banquet: 'default',
}

const orderTitleMap: Record<OrderStatus | ReservationStatus, string> = {
    New: 'Новый',
    Closed: 'Закрытый',
    Bill: 'Пречек',
    Banquet: 'Банкет',
    'Живая очередь': 'Живая очередь',
    Новая: 'Ожидает подтверждения',
    Заявка: 'Ожидаем',
    Открыт: 'В зале',
    Закрыт: 'Отменён'
}

const styleMap: Record<BadgeTypes, Record<string, string>> = {
    first: {
        backgroundColor: '#FFFFFF1F',
    },
    second: {
        backgroundColor: '#4AC99B52',
    },
    third: {
        backgroundColor: '#007AFF',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
    },
    fourth: {
        color: '#0097FD',
        backgroundColor: '#0097FD1A',
    },
    default: {},
}

const badgeStyle = computed(() => {
    const variant = orderTypes[props.status] ?? 'default'
    return styleMap[variant]
})

const badgeStatus = computed(() => {
    return orderTitleMap[props.status]
})

</script>