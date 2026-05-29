<template>
    <div class="relative flex flex-col" @pointerdown="onPointerDown" @pointermove="onPointerMove"
        @pointerup="onPointerUp" @pointercancel="onPointerUp">
        <div v-for="row in rows" :key="row" class="flex">
            <SchedulerCell v-for="col in cols" :key="`${row}-${col}`" :row="row" :col="col" />
        </div>

        <div v-if="draft" class="absolute z-20 border-2 border-blue-500 bg-blue-200/30 p-2 overflow-hidden"
            :class="{ 'pointer-events-none': draft.isMoving || showActions }" :style="overlayStyle">
            <p class="text-2xs">{{ truncateText('Новое бронирование', 14) }}</p>
            <span>{{ timeRange }}</span>
            <p>Стол: #{{ tableNumber }}</p>
            <div v-if="showActions"
                class="absolute bottom-0 left-1/2 -translate-x-1/2  flex flex-col gap-0.5 p-0.5 pointer-events-auto"
                @pointerdown.stop @click.stop>
                <Button :action="createAction" @click.stop="onCreate" />
                <Button :action="cancelAction" @click.stop="onCancel" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import SchedulerCell from './SchedulerCell.vue'
import Button from '../ui/Button.vue'
import { formatTime, truncateText } from '@/utils/formatting.ts';
import { type Table } from '@/types/scheduler.ts';

const props = defineProps<{
    cols: number
    rows: number
    tables: Table[]
}>()

type DraftZone = {
    x: number
    y: number
    width: number
    height: number
}

type Draft = {
    row: number
    col: number
    zone: DraftZone
    isMoving: boolean
}

const draft = ref<Draft | null>(null)
const captureCell = ref<HTMLElement | null>(null)

const createAction = {
    id: 'create-order',
    capture: 'Создать',
}

const cancelAction = {
    id: 'cancel-order',
    capture: 'Отменить',
}

const showActions = computed(() => draft.value != null && !draft.value.isMoving)

const overlayStyle = computed(() => {
    if (!draft.value) return {}
    const { row, col, zone } = draft.value
    return {
        left: `${(col - 1) * 80 + zone.x}px`,
        top: `${(row - 1) * 40 + zone.y}px`,
        width: `${zone.width}px`,
        height: `${zone.height}px`,
    }
})

const timeRange = computed(() => {
    if (!draft.value) return {}

    const startTime = ((draft.value.row - 1) * 40 + draft.value.zone.y) * 0.75
    const endTime = Math.floor((draft.value.zone.height + ((draft.value.row - 1) * 40 + draft.value.zone.y)) * 0.75)

    return `${formatTime(11 * 60 + startTime)}-${formatTime(11 * 60 + endTime)}`.trim()
})

const currentTable = computed(() => {
    if (!draft.value) return null
    return props.tables[draft.value.col - 1] ?? null
})

const tableNumber = computed(() => currentTable.value?.number.trim() ?? '')

function cellFromEvent(e: PointerEvent) {
    const cell = (e.target as HTMLElement).closest('[data-row]') as HTMLElement | null
    if (!cell?.dataset.row || !cell.dataset.col) return null
    return {
        el: cell,
        row: Number(cell.dataset.row),
        col: Number(cell.dataset.col),
    }
}

function localPoint(cell: HTMLElement, e: PointerEvent) {
    const rect = cell.getBoundingClientRect()
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
    }
}

function onPointerDown(e: PointerEvent) {
    if (draft.value && !draft.value.isMoving) return

    const hit = cellFromEvent(e)
    if (!hit) return

    captureCell.value = hit.el
    draft.value = {
        row: hit.row,
        col: hit.col,
        zone: { x: 0, y: 0, width: 0, height: 0 },
        isMoving: true,
    }
    hit.el.setPointerCapture(e.pointerId)
}

function onPointerMove(e: PointerEvent) {
    if (!draft.value?.isMoving || !captureCell.value) return

    const { x, y } = localPoint(captureCell.value, e)
    draft.value.zone = {
        x: 0,
        y: 0,
        width: Math.max(0, x),
        height: Math.max(0, y),
    }
}

function onPointerUp(e: PointerEvent) {
    if (!draft.value?.isMoving) return

    const cell = captureCell.value

    if (draft.value.zone.height === 0) {
        clearDraft()
    } else {
        draft.value.isMoving = false
        draft.value.zone.width = 80
        captureCell.value = null
    }

    cell?.releasePointerCapture(e.pointerId)
}

function onCreate() {
    clearDraft()
}

function onCancel() {
    clearDraft()
}

function clearDraft() {
    draft.value = null
    captureCell.value = null
}
</script>
