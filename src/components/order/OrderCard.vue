<template>
    <div class="flex absolute gap-1 overflow-hidden transition-colors" :style="rootStyle" @mouseenter="isHovered = true"
        @mouseleave="isHovered = false">
        <template v-if="'start_time' in order && order.status !== 'Banquet'">
            <div class=" order bg-order-bg">
                <div class="order-border bg-order-border-bg"></div>
                <div class="p-0.5">
                    <p>Заказ</p>
                    <OrderBadge :status="order.status" />
                    <p class="font-normal">{{ timeRange }}</p>
                </div>
            </div>
        </template>
        <template v-if="'start_time' in order && order.status === 'Banquet'">
            <div class="order bg-order-banquet-bg">
                <div class="order-border bg-order-banquet-border-bg"></div>
                <div class="p-0.5">
                    <p>Банкет</p>
                    <p class="font-normal">{{ timeRange }}</p>
                </div>
            </div>
        </template>
        <template v-if="'name_for_reservation' in order && order.status === 'Живая очередь'">
            <div class="order bg-reservation-queue-bg">
                <div class="order-border bg-reservation-queue-border-bg"></div>
                <div class="p-0.5">
                    <p v-if="reservationNumber">№{{ reservationNumber }}</p>
                    <p class="font-semibold">{{ order.name_for_reservation }}; {{ order.num_people }}
                        <span class="text-text-primary">чел</span>
                    </p>
                    <OrderBadge :status="order.status" />
                    <div class="flex items-center">
                        <img :src="PhoneIcon" alt="phone icon">
                        <p>9999</p>
                    </div>
                    <p class="font-normal">{{ timeRange }}</p>
                </div>
            </div>
        </template>
        <template v-if="'name_for_reservation' in order && order.status !== 'Живая очередь'">
            <div class="order bg-reservation-bg">
                <div class="order-border bg-reservation-border-bg"></div>
                <div class="p-0.5" :style="reducedContentStyle">
                    <p v-if="reservationNumber">№{{ reservationNumber }}</p>
                    <p class="font-semibold">{{ order.name_for_reservation }}; {{ order.num_people }}<span
                            class="text-text-primary text-[8px]">чел</span>
                    </p>
                    <OrderBadge :status="order.status" />
                    <div class="flex items-center">
                        <img :src="PhoneIcon" alt="phone icon">
                        <p>9999</p>
                    </div>
                    <p class="font-normal">{{ timeRange }}</p>
                </div>
                <p v-if="shouldReduce" class="px-0.5 leading-none text-text-secondary">...</p>
            </div>
        </template>
    </div>

</template>

<script setup lang="ts">
import type { Order, Reservation } from '@/types/scheduler';
import OrderBadge from './OrderBadge.vue';
import { computed, ref, useAttrs, type CSSProperties } from 'vue';
import { formatTimeRange } from '@/utils/date';
import PhoneIcon from '../../assets/icons/phone.svg'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
    order: Order | Reservation,
    reservationNumber?: number | null;
    isCollapsed?: boolean;
    reservationVisible: number | null;
}>()

const attrs = useAttrs()
const isHovered = ref(false)

const isReservation = computed(() => 'name_for_reservation' in props.order)

const shouldReduce = computed(() =>
    isReservation.value &&
    props.reservationVisible != null
)

const reducedContentStyle = computed(() => {
    if (!shouldReduce.value) return {}
    return {
        maxHeight: `${(props.reservationVisible ?? 1) / 2 * 100}%`,
        overflow: 'hidden',
    }
})

const timeRange = computed(() => {
    if ('start_time' in props.order) {
        return formatTimeRange(props.order.start_time, props.order.end_time)
    }

    if ('seating_time' in props.order) {
        return formatTimeRange(props.order.seating_time, props.order.end_time)
    }

    return ''
})

const rootStyle = computed(() => {
    const base = (attrs.style ?? {}) as CSSProperties
    if (isHovered.value && props.isCollapsed) {
        return {
            ...base,
            width: 'var(--cell-width)',
            left: '0px',
            zIndex: 1000,
            backdropFilter: 'blur(8px)'
        }
    }
    return base
})
</script>