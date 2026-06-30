import axios from 'axios'
import dayjs from 'dayjs'
import { computed, reactive, ref, watch } from 'vue'
import type { OutputData, ViewData } from '../types/userAboutType'
import SessionKey from '../assets/Constants'
import {
  DEFAULT_WORK_RATE,
  WORK_RATE_SELECT_ITEMS,
  getWorkRateInputIndex,
  getWorkRateLabel
} from '../assets/workRateOptions'
// 算出プロパティの参照
const createDayjs = (day: string, time: string) => {
  return dayjs(day + ' ' + time)
}

/**
 * chromeのデベロッパーツールに出力するフォーマットを用意する
 */
export function calc() {
  /**
   * 備考情報を入力するコマンドを作成
   * @param yyyymmdd
   * @param description
   */
  function createDescCommand(yyyymmdd: string, description: string) {
    const list = []
    list.push(`$("#dailyNoteIcon${yyyymmdd}").click();`)
    list.push(`$("#dialogNoteText2").value=$("#dialogNoteText2").value + "  ${description}";`)
    list.push(`$("#dialogNoteOk").click();`)
    list.push(`await Sleep();`)
    return list.join('\n')
  }

  /**
   * 時間割合を入力するコマンドを作成
   * @param yyyymmdd
   */
  function createTimeRateCommand(yyyymmdd: string, sltWorkRate: string) {
    const index = getWorkRateInputIndex(sltWorkRate)
    const list = []
    list.push(`$("#dailyWorkCell${yyyymmdd}").click();`)
    list.push(
      `$("#empInputTime${index}").value = $("#empWorkRealTime").innerHTML.replace("実労働時間：","");`
    )
    list.push(`$("#empWorkOk").click();`)
    list.push(`await Sleep();`)
    return list.join('\n')
  }

  /**
   * 時間割合を入力するコマンドを作成
   * @param yyyymmdd
   * @param startTime
   * @param endTime
   * @param breakStart
   * @param breakEnd
   */
  function createTimeInputCommand(
    yyyymmdd: string,
    startTime: string,
    endTime: string,
    breakStart: string = '12:00',
    breakEnd: string = '13:00'
  ) {
    const code = `$("#ttvTimeSt${yyyymmdd}").click();
                $("#startTime").value = "${startTime}";
                $("#endTime").value = "${endTime}";
                $("#startRest1").value = "${breakStart}";
                $("#endRest1").value = "${breakEnd}";
                $("#dlgInpTimeOk").click();
                await Sleep();`
    return code
  }

  return {
    createDescCommand,
    createTimeInputCommand,
    createTimeRateCommand,
    workRateNameList: WORK_RATE_SELECT_ITEMS,
    createDayjs
  }
}

export const computeds = () => {
  const { createDescCommand, createTimeInputCommand, createTimeRateCommand, createDayjs } = calc()
  const start = dayjs().startOf('month').format('YYYY-MM-DD')
  const end = dayjs().endOf('month').format('YYYY-MM-DD')
  const datePick = ref([start, end])
  const descriptionText = ref('')
  const startTime = ref('09:30')
  const endTime = ref('18:30')
  //時間割合のリスト
  const sltWorkRate = ref(DEFAULT_WORK_RATE)
  const selectedWorkRateLabel = computed(() => getWorkRateLabel(sltWorkRate.value))

  /**
   * 数値の配列を受け取り、全ての要素の合計を返す関数です。
   *
   * @param {number[]} numbers - 合計する数値の配列。
   * @returns {number} 配列内の全ての数値の合計。
   */
  const dateRanges = computed(() => {
    const date1 = datePick.value[0]
    const date2 = datePick.value[datePick.value.length - 1]
    if (dayjs(date1).isAfter(dayjs(date2))) {
      return {
        startDate: date2,
        endDate: date1
      }
    }
    return {
      startDate: date1,
      endDate: date2
    }
  })
  /**
   * 日付を特定の形式で表示する
   * @returns {string} フォーマットされた日付文字列
   */
  const datePickFormat = computed(() => {
    const date1 = dateRanges.value.startDate
    const date2 = dateRanges.value.endDate
    return dayjs(date1).format('YYYY/MM/DD') + ' - ' + dayjs(date2).format('YYYY/MM/DD')
  })

  /**
   * 選択された日付範囲内の日々の情報を計算し、
   * リストとして返すための算出プロパティ
   */
  const originalDaysList = computed(() => {
    const { startDate, endDate } = dateRanges.value
    const length = dayjs(endDate).diff(dayjs(startDate), 'day')
    const calcList = []
    const sTime = createDayjs(startDate, startTime.value).format('HH:mm')
    const eTime = createDayjs(startDate, endTime.value).format('HH:mm')
    console.log(sTime)
    for (let i = 0; i <= length; i++) {
      const date = dayjs(startDate).add(i, 'day').format('YYYY/MM/DD')
      const start = createDayjs(date, sTime).format('HH:mm')
      const end = createDayjs(date, eTime).format('HH:mm')
      const sleep = createDayjs(date, '01:00').format('HH:mm')
      const day = dayjs(date).day()
      const isHoliday = day === 0 || day === 6
      const obj: OutputData = {
        date,
        start,
        end,
        sleep,
        description: descriptionText.value,
        size: 5,
        inputFlg: true,
        visible: !isHoliday
      }
      calcList.push(obj)
    }

    //キー情報の保存
    if (calcList.length !== 0) {
      sessionStorage.setItem(SessionKey.DAYS, JSON.stringify(calcList))
    } else {
      sessionStorage.removeItem(SessionKey.DAYS)
    }

    return calcList
  })

  // 元情報から値を変更するためのリアクティブオブジェクト
  const updateDaysList = reactive<OutputData[]>([])

  // 画面表示用のリスト
  const viewDaysList = computed(() => {
    return updateDaysList.map((item) => {
      const obj: ViewData = {
        date: dayjs(item.date),
        start: createDayjs(item.date, item.start),
        end: createDayjs(item.date, item.end),
        sleep: item.sleep,
        description: item.description,
        size: item.size,
        workTime: function () {
          const calcMinute = this.sleepMinute()
          return this.end.diff(this.start.add(calcMinute, 'm'), 'minutes') / 60
        },
        sleepMinute: function () {
          const [hour, minute] = this.sleep.split(':')
          return parseInt(hour) * 60 + parseInt(minute)
        },
        inputFlg: item.inputFlg,
        visible: item.visible
      }
      return obj
    })
  })

  /**
   * 勤務情報を出力する際の共通処理
   * @param callBack : 出力する情報を整形する関数
   */
  const convertOutputList = (callBack: (item: OutputData) => string) => {
    const list = outputDaysList.value
    if (list.length == 0) {
      return null
    }
    const codeList = list.map(callBack)
    return codeList
  }

  // 3.ノート用
  const noteList = computed(() => {
    return convertOutputList((item) => {
      const yyyymmdd = dayjs(item.date).format('YYYY-MM-DD')
      const code = createDescCommand(yyyymmdd, item.description)
      return code
    })
  })

  // 2.時間割合用
  const workList = computed(() => {
    return convertOutputList((item) => {
      const yyyymmdd = dayjs(item.date).format('YYYY-MM-DD')
      const code = createTimeRateCommand(yyyymmdd, sltWorkRate.value)
      return code
    })
  })

  // 休憩時間計算処理
  const makeBreakTime = (item: OutputData) => {
    const [breakHours, breakMinutes] = item.sleep.split(':').map(Number) // 休憩時間を分解
    const breakStart = createDayjs(item.date, '12:00') // 休憩開始時間を固定（例: 12:00）
    const breakEnd = breakStart.add(breakHours, 'hour').add(breakMinutes, 'minute').format('HH:mm')
    const startTime = breakStart.format('HH:mm')
    if (startTime == breakEnd) {
      return { breakStart: '', breakEnd: '' }
    }
    return { breakStart: startTime, breakEnd }
  }
  //1.時間入力
  const workInputList = computed(() => {
    return convertOutputList((item) => {
      const yyyymmdd = dayjs(item.date).format('YYYY-MM-DD')
      const { breakStart, breakEnd } = makeBreakTime(item)
      const code = createTimeInputCommand(yyyymmdd, item.start, item.end, breakStart, breakEnd)
      return code
    })
  })

  const allList = computed(() => {
    const list: string[] = []
    if (workInputList.value) {
      list.push(...workInputList.value)
    }
    if (workList.value) {
      list.push(...workList.value)
    }
    if (noteList.value) {
      list.push(...noteList.value)
    }
    return list
  })
  const timeList = computed(() => {
    const list: string[] = []
    if (workInputList.value) {
      list.push(...workInputList.value)
    }
    if (workList.value) {
      list.push(...workList.value)
    }
    return list
  })
  const outputDaysList = computed(() => {
    return updateDaysList.filter((item) => item.visible)
  })
  // 勤務時間を算出する
  const totalTime = computed(() => {
    const aliveList = viewDaysList.value.filter((item) => item.visible)
    const work = aliveList.reduce((acc, item) => {
      return acc + item.workTime()
    }, 0)
    const sleep = aliveList.reduce((acc, item) => {
      return acc + item.sleepMinute() / 60
    }, 0)
    return { work, sleep }
  })

  // originalDaysListが変更になった場合、updateDaysListを洗替を行う
  const syncOriginalDaysToUpdate = () => {
    updateDaysList.length = 0
    const holiday = getHoliday()
    originalDaysList.value.forEach((item) => {
      const date = dayjs(item.date)
      const day = date.day()
      const description = (holiday && holiday[date.format('YYYY-MM-DD')]) || ''
      const isHoliday = day === 0 || day === 6 || description
      updateDaysList.push({
        date: item.date,
        start: item.start,
        end: item.end,
        sleep: item.sleep,
        description: item.description + description,
        size: item.size,
        inputFlg: item.inputFlg,
        visible: !isHoliday
      })
    })
  }

  syncOriginalDaysToUpdate()
  watch(originalDaysList, syncOriginalDaysToUpdate)

  // ボタンによって日付ピッカーの値を変更する関数
  const changeDatePick = (index: number) => {
    const day1 = dayjs(datePick.value[0])
    const day2 = dayjs(datePick.value[1])
    datePick.value[0] = day1.startOf('month').add(index, 'month').format('YYYY-MM-DD')
    datePick.value[1] = day2.endOf('month').add(index, 'month').format('YYYY-MM-DD')
  }

  return {
    changeDatePick,
    getHoliday,
    datePick,
    descriptionText,
    datePickFormat,
    originalDaysList,
    updateDaysList,
    viewDaysList,
    outputDaysList,
    totalTime,
    workInputList,
    workList,
    noteList,
    allList,
    sltWorkRate,
    selectedWorkRateLabel,
    startTime,
    endTime,
    timeList
  }
}

export const holiday_session_storage = 'holiday'
export const getHoliday = (): { [key: string]: string } | null => {
  const holiday = sessionStorage.getItem(holiday_session_storage)
  if (holiday) {
    return JSON.parse(holiday)
  }
  return null
}
export const setHoliday = () => {
  axios.get('https://holidays-jp.github.io/api/v1/date.json').then((response) => {
    console.log(response.data)
    sessionStorage.setItem(holiday_session_storage, JSON.stringify(response.data))
  })
}
