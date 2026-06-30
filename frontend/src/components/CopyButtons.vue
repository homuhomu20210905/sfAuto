<template>
  <v-row class="copy-action-row">
    <v-col cols="12" md="6">
      <template v-if="workInputList?.length">
        <CopyToolTipButton
          buttonName="1. 時間入力をコピー"
          :list="workInputList"
          prepend-icon="mdi-clock-time-nine-outline"
          color="lime-lighten-4"
        />
      </template>
    </v-col>
    <v-col cols="12" md="6">
      <template v-if="workList?.length">
        <template v-if="sltWorkRate">
          <CopyToolTipButton
            :buttonName="'2. ' + sltWorkRate + 'でコピー'"
            :list="workList"
            color="light-blue-lighten-4"
            prepend-icon="mdi-chart-pie"
          />
        </template>
      </template>
    </v-col>
    <v-col cols="12" md="6">
      <template v-if="noteList?.length">
        <CopyToolTipButton
          buttonName="3. 備考をコピー"
          :list="noteList"
          color="cyan-lighten-4"
          prepend-icon="mdi-note-text-outline"
        />
      </template>
    </v-col>
    <v-col cols="12" md="6">
      <template v-if="allList?.length && sltWorkRate">
        <CopyToolTipButton
          color="red-lighten-4"
          prepend-icon="mdi-select-all"
          buttonName="4. 全部をコピー (1+2+3)"
          :list="allList"
        />
      </template>
    </v-col>
    <v-col cols="12" md="6">
      <template v-if="timeList?.length && sltWorkRate">
        <CopyToolTipButton
          color="amber-lighten-4"
          prepend-icon="mdi-select-all"
          buttonName="5. 備考以外をコピー (1+2)"
          :list="timeList"
        />
      </template>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import CopyToolTipButton from '../components/CopyToolTipButton.vue'

const { workInputList, workList, allList, noteList, sltWorkRate, timeList } = defineProps([
  'workInputList',
  'workList',
  'allList',
  'noteList',
  'sltWorkRate',
  'timeList'
])
</script>

<style scoped>
.copy-action-row {
  row-gap: 8px;
}
</style>
