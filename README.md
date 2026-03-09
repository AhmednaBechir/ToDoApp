# ToDoApp
Nom : Ahmedna El Bechir

# Playwright Tests – TodoMVC Angular

## Approach
Three abstraction levels are used.

### Articulatory actions
Low-level UI interactions:
- click
- type text
- press Enter
- double click

### Task-level actions
High-level actions corresponding to user goals:
- ajouter une tâche
- modifier une tâche
- supprimer une tâche
- changer statut
- filtrer les tâches

### Data model verification

A data model represents the expected interface state:

ToDoList
- items
- filtreCourant
- nbItemActifs

ToDoItem
- label
- completed

Tests verify the interface by:
1. Extracting the UI state
2. Building a model of the page
3. Comparing it with the expected model

### Test scenarios

Scenarios are written using high-level task actions and model verification.

