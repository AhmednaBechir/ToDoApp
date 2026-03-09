export function comparerModeles(m1, m2) {

    if (m1.filtreCourant !== m2.filtreCourant) return false
    if (m1.nbItemActifs !== m2.nbItemActifs) return false
    if (m1.items.length !== m2.items.length) return false
  
    for (let i = 0; i < m1.items.length; i++) {
  
      if (m1.items[i].label !== m2.items[i].label)
        return false
  
      if (m1.items[i].completed !== m2.items[i].completed)
        return false
    }
  
    return true
  }