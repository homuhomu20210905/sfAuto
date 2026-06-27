<template>
  <v-card class="mx-auto" tile>
    <v-list dense subheader three-line class="overflow-y-auto pa-4" style="overflow-y: auto">
      <v-list-subheader>日付の範囲から取得した勤務情報</v-list-subheader>
      <v-list-item
        v-for="(item, index) in viewDaysList"
        :key="item.date.format('YYYY-MM-DD') + index"
      >
        <v-card :color="getColor(item.date)">
          <v-list-item-title>
            <div class="d-flex">
              <div class="flex-container">
                <v-row>
                  <v-col cols="1">
                    <v-tooltip location="top">
                      <template v-slot:activator="{ props }">
                        <div v-bind="props">
                          <input type="checkbox" v-model="updateDaysList[index].visible" />
                        </div>
                      </template>
                      <p>出勤日の場合ONにする</p>
                      <p>休日/祝日の場合OFFにする</p>
                    </v-tooltip>
                  </v-col>

                  <v-col cols="1">
                    <fieldset
                      :disabled="!updateDaysList[index].visible"
                      :class="{ 'disabled-bg': !updateDaysList[index].visible }"
                      style="border: none; padding: 0"
                    >
                      {{ item.date.format('MM/DD(ddd)') }}
                      <template v-if="item.inputFlg">
                        <input
                          type="time"
                          style="width: min-content"
                          class="p-0 m-0"
                          v-model="updateDaysList[index].start"
                        />
                        -
                        <input
                          type="time"
                          style="width: min-content"
                          class="p-0 m-0"
                          v-model="updateDaysList[index].end"
                          step="300"
                        />

                        <input
                          v-model="updateDaysList[index].description"
                          type="text"
                          style="width: auto; border: solid 1px"
                        />
                      </template>
                      <template v-else>
                        {{ item.start.format('HH:mm') }}
                        -
                        {{ item.end.format('HH:mm') }}
                        {{ item.description }}
                      </template>
                    </fieldset>
                  </v-col>
                </v-row>
              </div>
            </div>
          </v-list-item-title>
          <v-list-item-subtitle>
            <fieldset
              :disabled="!updateDaysList[index].visible"
              :class="{ 'disabled-bg': !updateDaysList[index].visible }"
              style="border: none; padding: 0"
            >
              <div class="flex-container">
                <span> 勤務:{{ item.workTime() }}時間 </span>
                <template v-if="updateDaysList[index].inputFlg">
                  <span>休憩:<input type="time" v-model="updateDaysList[index].sleep" /></span>
                </template>
                <template v-else>
                  <span>休憩:{{ item.sleepMinute() / 60 }}時間</span>
                </template>
              </div>
            </fieldset>
          </v-list-item-subtitle>
          <v-divider></v-divider>
        </v-card>
      </v-list-item>
    </v-list>
  </v-card>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import { computeds } from '../service/useAboutWork'

const props = defineProps(['updateDaysList', 'viewDaysList'])
const { updateDaysList } = props
const { getHoliday } = computeds()

/**
 * 日付の背景色を取得する
 * @param date 日付
 */
const getColor = (date: dayjs.Dayjs) => {
  if (date.day() === 6) {
    return 'blue-lighten-4'
  }
  if (date.day() === 0) {
    return 'red-lighten-4'
  }
  const holiday = getHoliday()
  if (holiday && holiday[date.format('YYYY-MM-DD')]) {
    return 'green-lighten-4'
  }
  return ''
}
</script>

<style scoped>
/* フォーム領域全体が薄いグレーになる */
.disabled-bg {
  background-color: rgba(0, 0, 0, 0.05);
  color: rgba(50, 50, 50, 0.3) !important;
  -webkit-text-fill-color: rgba(50, 50, 50, 0.3) !important;
  border-radius: 8px;
  transition:
    background-color 0.3s,
    -webkit-text-fill-color 0.3s,
    color 0.3s;
}
</style>
