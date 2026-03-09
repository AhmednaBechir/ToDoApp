import { expect } from "@playwright/test"
import { extraireModele } from "./extractModel.js"
import { comparerModeles } from "./compareModel.js"

export async function pageConforme(page, todoData) {

  const modelePage = await extraireModele(page)

  const conforme = comparerModeles(modelePage, todoData)

  expect(conforme).toBe(true)
}