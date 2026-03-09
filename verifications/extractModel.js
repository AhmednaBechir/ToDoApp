import { ToDoItem, ToDoList } from "../models/todoModel.js"

export async function extraireModele(page) {

  const items = []

  const todos = page.locator(".todo-list li")
  const count = await todos.count()

  for (let i = 0; i < count; i++) {

    const todo = todos.nth(i)

    const label = await todo.locator("label").textContent()

    const completed = await todo.evaluate(el =>
      el.classList.contains("completed")
    )

    items.push(new ToDoItem(label.trim(), completed))
  }

  const filtreCourant = await page.locator(".filters .selected").textContent()

  const nbItemActifsText = await page.locator(".todo-count strong").textContent()

  const nbItemActifs = parseInt(nbItemActifsText)

  return new ToDoList(
    items,
    filtreCourant.trim(),
    nbItemActifs
  )
}