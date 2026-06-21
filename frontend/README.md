# frontend

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Current Component Diagram

### 1) App/Router overview

```mermaid
flowchart TD
  Main[main.ts] --> App[App.vue]
  Main --> Router[router index ts]

  App --> Nav[Navigation Drawer]
  App --> RV[RouterView]

  Router --> Home[HomeView]
  Router --> About1[AboutView]
  Router --> About2[AboutView2]
  Router --> Sample[Sample]

  Home --> TheWelcome[TheWelcome]
  TheWelcome --> WelcomeItem[WelcomeItem]
  TheWelcome --> IconDoc[IconDocumentation]
  TheWelcome --> IconTool[IconTooling]
  TheWelcome --> IconEco[IconEcosystem]
  TheWelcome --> IconCom[IconCommunity]
  TheWelcome --> IconSup[IconSupport]

  About1 --> CopyTip1[CopyToolTipButton]
  About1 --> Flex1[Flex]

  About2 --> CopyButtons[CopyButtons]
  About2 --> TimeWorkList[TimeWorkList]
  About2 --> Flex2[Flex]
  About2 --> UseAboutWork[useAboutWork calc and computeds]

  CopyButtons --> CopyTip2[CopyToolTipButton]
```

### 2) About2 component dependency detail

```mermaid
flowchart LR
  About2[AboutView2] -->|calls| Calc[calc]
  About2 -->|calls| Computeds[computeds]
  About2 -->|props| CopyButtons[CopyButtons]
  About2 -->|props| TimeWorkList[TimeWorkList]
  About2 --> Flex[Flex]

  CopyButtons --> CopyTip[CopyToolTipButton]

  TimeWorkList -->|props in| UDL[updateDaysList]
  TimeWorkList -->|props in| VDL[viewDaysList]
  TimeWorkList -->|internal call| Computeds2[computeds]
```

### 3) About2 data flow detail

```mermaid
flowchart TB
  AppInit[App init] --> HolidayAPI[Holiday API fetch]
  HolidayAPI --> SessionHoliday[(sessionStorage holiday)]

  DatePick[datePick start end description] --> Original[originalDaysList]
  Original --> Sync[syncOriginalDaysToUpdate watch immediate]
  Sync --> UDL[updateDaysList]

  UDL --> View[viewDaysList]
  UDL --> Out[outputDaysList]
  View --> Total[totalWorkTime]

  Out --> WIL[workInputList]
  Out --> WL[workList]
  Out --> NL[noteList]
  WIL --> AL[allList]
  WL --> AL
  NL --> AL
  WIL --> TL[timeList]
  WL --> TL

  Original --> DaysStore[(sessionStorage days)]
```
