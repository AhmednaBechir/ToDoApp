import { saisirTexte, cliquer, doubleCliquer, appuyerEnter } from "./articulatoryActions.js"

export async function ajouterTache(page, nom) {
  const input = page.locator(".new-todo")
  await saisirTexte(input, nom)
  await appuyerEnter(input)
}

export async function marquerTacheCommeFaite(page, nom) {
  const todo = page.locator(".todo-list li", { hasText: nom })
  await cliquer(todo.locator(".toggle"))
}

export async function supprimerTache(page, nom) {
  const todo = page.locator(".todo-list li", { hasText: nom })
  await todo.hover()
  await cliquer(todo.locator(".destroy"))
}

export async function renommerTache(page, ancienNom, nouveauNom) {
  const todo = page.locator(".todo-list li", { hasText: ancienNom })

  await doubleCliquer(todo.locator("label"))

  const input = todo.locator(".edit")
  await saisirTexte(input, nouveauNom)
  await appuyerEnter(input)
}

export async function filtrerAll(page) {
  await cliquer(page.locator('a[href="#/all"]'))
}

export async function filtrerActive(page) {
  await cliquer(page.locator('a[href="#/active"]'))
}

export async function filtrerCompleted(page) {
  await cliquer(page.locator('a[href="#/completed"]'))
}

export async function supprimerTachesCompletees(page) {
  const bouton = page.locator(".clear-completed")
  if (await bouton.isVisible()) {
    await bouton.click()
  }
}