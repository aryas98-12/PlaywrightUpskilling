import { test as base } from '@playwright/test'

export const test = base.extend({

  storageState: async ({}, use, workerInfo) => {

    const statePath =
      `playwright/.auth/user${workerInfo.workerIndex}.json`

    await use(statePath)
  }

})

export { expect } from '@playwright/test'