# Level Design & Architecture Documentation
## Overview
The Arrow Game uses a modular `LevelGenerator` system (v2.1) that decouples static level data from runtime density. This ensures all 30 levels are consistently dense and performant.

## Architecture

### 1. Static Layouts (`rawLevels`)
Levels are defined as ASCII grids to maintain readability and ease of design.
- `^, v, <, >`: Standard Arrows
- `.`: Empty space (candidate for procedural filling)

### 2. Procedural Enhancement (`LevelGenerator`)
Instead of manually placing every entity, the engine enhances levels at runtime:

#### A. Internal Void Filling (`fillInternalVoids`)
- **Algorithm**: Flood-fill from the border to identify "external" vs "internal" empty space.
- **Logic**: Any internal empty space (voids inside the silhouette) is filled with arrows (95% fill rate).
- **Direction Logic**: "Radial Explosion" - Filled arrows point away from the shape's center towards the nearest border, ensuring solvability.

#### B. Concavity Filling (`fillConcavities`)
- **Logic**: Iterates through empty cells. If a cell has 3 or more neighbors, it is filled (60% chance).
- **Purpose**: Smooths out jagged edges and creates a denser, more solid shape.

### 3. Entity Types
| Type | Symbol | Behavior |
|------|--------|----------|
| **Arrow** | `↑ ↓ ← →` | Static. Flies off when clicked if not blocked. |
| **Wall** | `#` | Static. Indestructible. Blocks arrows permanently. |

## Extending the Game
To add a new level:
1. Add an entry to `rawLevels` in `script.js`.
2. Define the silhouette using ASCII.
3. The `LevelGenerator` will automatically handle density.
