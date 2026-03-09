export class ToDoItem {
    constructor(label, completed) {
      this.label = label
      this.completed = completed
    }
  }
  
  export class ToDoList {
    constructor(items, filtreCourant, nbItemActifs) {
      this.items = items
      this.filtreCourant = filtreCourant
      this.nbItemActifs = nbItemActifs
    }
  }