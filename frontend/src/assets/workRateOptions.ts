export type WorkRateOption = {
  label: string
  value: string
  inputIndex: number
}

export const WORK_RATE_OPTIONS: WorkRateOption[] = [
  { label: '現場対応／リモート', value: 'FIELD_REMOTE', inputIndex: 0 },
  { label: '現場対応／出社', value: 'FIELD_OFFICE', inputIndex: 1 },
  { label: '【承認済】ICT対応／出社', value: 'ICT_OFFICE', inputIndex: 2 },
  { label: 'リモート', value: 'REMOTE', inputIndex: 3 }
]

export const WORK_RATE_SELECT_ITEMS = WORK_RATE_OPTIONS.map((item) => ({
  title: item.label,
  value: item.value
}))

export const DEFAULT_WORK_RATE = WORK_RATE_OPTIONS[0].value

export const getWorkRateInputIndex = (value: string) => {
  return WORK_RATE_OPTIONS.find((item) => item.value === value)?.inputIndex ?? 0
}

export const getWorkRateLabel = (value: string) => {
  return WORK_RATE_OPTIONS.find((item) => item.value === value)?.label ?? ''
}
