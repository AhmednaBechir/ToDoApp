import { test } from "@playwright/test"

import {
  ajouterTache,
  marquerTacheCommeFaite
} from "../actions/taskActions.js"

import { pageConforme } from "../verifications/pageConforme.js"

import { ToDoList, ToDoItem } from "../models/todoModel.js"

import { supprimerTachesCompletees } from "../actions/taskActions.js"


test.beforeEach(async ({ page }) => {
  await page.goto("https://todomvc.com/examples/angular/dist/browser/#/all")
})



test("Ajouter une tâche", async ({ page }) => {

  await ajouterTache(page, "Acheter du lait")

  const expected = new ToDoList(
    [new ToDoItem("Acheter du lait", false)],
    "All",
    1
  )

  await pageConforme(page, expected)
})


test("compléter une tâche", async ({ page }) => {

  await ajouterTache(page, "Lire un livre")
  await marquerTacheCommeFaite(page, "Lire un livre")

  const expected = new ToDoList(
    [new ToDoItem("Lire un livre", true)],
    "All",
    0
  )

  await pageConforme(page, expected)

})

test("modifier le nom d'une tâche", async ({ page }) => {

  await ajouterTache(page, "Ancien nom")
  await renommerTache(page, "Ancien nom", "Nouveau nom")

  const expected = new ToDoList(
    [new ToDoItem("Nouveau nom", false)],
    "All",
    1
  )

  await pageConforme(page, expected)

})

test("supprimer une tâche", async ({ page }) => {

  await ajouterTache(page, "Temp")
  await supprimerTache(page, "Temp")

  const expected = new ToDoList([], "All", 0)

  await pageConforme(page, expected)

})

test("filtrer tâches actives", async ({ page }) => {

  await ajouterTache(page, "T1")
  await ajouterTache(page, "T2")

  await marquerTacheCommeFaite(page, "T1")

  await filtrerActive(page)

  const expected = new ToDoList(
    [new ToDoItem("T2", false)],
    "Active",
    1
  )

  await pageConforme(page, expected)

})

test("filtrer tâches complétées", async ({ page }) => {

  await ajouterTache(page, "T1")
  await marquerTacheCommeFaite(page, "T1")

  await filtrerCompleted(page)

  const expected = new ToDoList(
    [new ToDoItem("T1", true)],
    "Completed",
    0
  )

  await pageConforme(page, expected)

})

test("plusieurs tâches avec différents statuts", async ({ page }) => {

  await ajouterTache(page, "A")
  await ajouterTache(page, "B")

  await marquerTacheCommeFaite(page, "A")

  const expected = new ToDoList(
    [
      new ToDoItem("A", true),
      new ToDoItem("B", false)
    ],
    "All",
    1
  )

  await pageConforme(page, expected)

})

test("supprimer les tâches complétées", async ({ page }) => {

  await ajouterTache(page, "T1")
  await ajouterTache(page, "T2")

  await marquerTacheCommeFaite(page, "T1")

  await supprimerTachesCompletees(page)

  const expected = new ToDoList(
    [new ToDoItem("T2", false)],
    "All",
    1
  )

  await pageConforme(page, expected)

})