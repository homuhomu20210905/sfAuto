<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import Flex from '../components/Design/Flex.vue'
import { calc, computeds } from '../service/useAboutWork'

import TimeWorkList from '@/components/TimeWorkList.vue'
import CopyButtons from '../components/CopyButtons.vue'

let previousOverflow = ''

onMounted(() => {
  // このページ（時間入力）に来たときはブラウザのスクロールを禁止
  previousOverflow = document.documentElement.style.overflow
  document.documentElement.style.overflow = 'hidden'
})

onUnmounted(() => {
  // 別のページ（Homeなど）に移動するときはスクロールを元に戻す
  document.documentElement.style.overflow = previousOverflow
})

const { workRateNameList } = calc()
const {
  datePick,
  descriptionText,
  datePickFormat,
  updateDaysList,
  viewDaysList,
  outputDaysList,
  totalTime,
  workInputList,
  workList,
  allList,
  noteList,
  sltWorkRate,
  selectedWorkRateLabel,
  startTime,
  endTime,
  timeList,
  changeDatePick
} = computeds()
</script>
<template>
  <v-row>
    <v-col cols="12" class="howto-list">
      <p>１．日付で範囲選択する。</p>
      <p>２．明細が下部に表示されるので適時変更する</p>
      <p>３．各種クリップボードボタンを押下すると関数がコピーされる。</p>
      <p>４．devtoolのプルダウンのtopを「vfFrameId～(AtkWorkTimeView)」変える。</p>
      <p>５．関数をSalesForceの管理コンソールに貼り付けると自動入力が開始。終わるまで放置。</p>
    </v-col>
  </v-row>
  <hr />
  <Flex>
    <v-card class="summary-card" title="選択範囲期間" :text="datePickFormat"> </v-card>
    <v-card class="summary-card" title="営業日" :text="outputDaysList.length + '日'"> </v-card>
    <v-card class="summary-card" title="勤務時間" :text="totalTime.work + '時間'"> </v-card>
    <v-card class="summary-card" title="休憩時間" :text="totalTime.sleep + '時間'"> </v-card>
  </Flex>
  <div class="mt-4">
    <v-row>
      <v-col cols="6">
        <v-row>
          <v-col cols="12">
            <v-card class="control-panel" rounded="lg" variant="flat" color="white">
              <h2>
                期間入力
                <v-btn
                  @click="changeDatePick(-1)"
                  icon="mdi-chevron-left"
                  variant="plain"
                  size="small"
                ></v-btn>
                <v-btn
                  @click="changeDatePick(1)"
                  icon="mdi-chevron-right"
                  variant="plain"
                  size="small"
                ></v-btn>
              </h2>
              <v-row>
                <v-col cols="12"> </v-col>
                <v-col cols="12">
                  <v-row>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="datePick[0]"
                        type="date"
                        label="期間１"
                        variant="outlined"
                        density="compact"
                        hide-details
                      />
                    </v-col>
                    <v-col cols="12" md="6">
                      <v-text-field
                        v-model="datePick[1]"
                        type="date"
                        label="期間２"
                        variant="outlined"
                        density="compact"
                        hide-details
                      />
                    </v-col>
                  </v-row>
                </v-col>
              </v-row>
              <h2>勤怠種別・共通項目入力</h2>
              <v-row>
                <v-col>
                  <v-dialog max-width="700">
                    <template v-slot:activator="{ props: activatorProps }">
                      <v-row class="align-end">
                        <v-col cols="12" md="4">
                          <v-select
                            label="時間割合"
                            v-model="sltWorkRate"
                            :items="workRateNameList"
                            item-title="title"
                            item-value="value"
                            variant="outlined"
                            density="compact"
                            hide-details
                          ></v-select>
                        </v-col>
                        <v-col cols="12" md="3">
                          <v-btn
                            v-bind="activatorProps"
                            color="teal-darken-1"
                            text="一括設定を開く"
                            variant="flat"
                            block
                          ></v-btn>
                        </v-col>
                      </v-row>
                    </template>

                    <template v-slot:default="{ isActive }">
                      <v-card title="共通項目入力" full-width>
                        <v-card-text>
                          <v-row>
                            <h2>開始・終了時間と備考を一括で入力します。</h2>
                            <v-col cols="6">
                              始業時間(一括)：<input type="time" v-model="startTime" />
                            </v-col>
                            <v-col cols="6">
                              終了時間(一括)：<input type="time" v-model="endTime" />
                            </v-col>

                            <v-col cols="12">
                              <v-text-field
                                hint="変更すると勤怠明細の備考に反映されます。"
                                label="備考(一括)："
                                variant="outlined"
                                v-model="descriptionText"
                              ></v-text-field>
                            </v-col>
                          </v-row>
                        </v-card-text>

                        <v-card-actions>
                          <v-spacer></v-spacer>

                          <v-btn text="Close Dialog" @click="isActive.value = false"></v-btn>
                        </v-card-actions>
                      </v-card>
                    </template>
                  </v-dialog>
                </v-col>
              </v-row>

              <v-divider class="my-3" />
            </v-card>
          </v-col>
          <v-col cols="12">
            <h2 class="ps-3 mb-2">コピーボタン</h2>
            <div class="ps-3 mb-2">
              <CopyButtons
                :workInputList="workInputList"
                :workList="workList"
                :allList="allList"
                :noteList="noteList"
                :sltWorkRate="selectedWorkRateLabel"
                :timeList="timeList"
              />
            </div>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="6">
        <h2 class="ps-3 mb-2">勤怠明細</h2>
        <v-card
          class="control-panel w-100 m-0"
          rounded="lg"
          variant="flat"
          color="white"
          style="height: calc(100vh - 300px); overflow: auto"
        >
          <TimeWorkList :updateDaysList="updateDaysList" :viewDaysList="viewDaysList" />
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<style>
/* @media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
} */

.flex-container {
  display: -webkit-flex;
  display: flex;
  -webkit-align-items: center;
  align-items: center;
  column-gap: 20px;
}

.howto-list p {
  margin-bottom: 4px;
}

.summary-card {
  min-width: 220px;
}

.control-panel {
  padding: 16px;
  border: 1px solid rgb(var(--v-theme-outline-variant));
}
</style>
