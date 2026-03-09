export async function saisirTexte(locator, texte) {
    await locator.fill(texte)
  }
  
  export async function appuyerEnter(locator) {
    await locator.press("Enter")
  }
  
  export async function cliquer(locator) {
    await locator.click()
  }
  
  export async function doubleCliquer(locator) {
    await locator.dblclick()
  }